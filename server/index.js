/**
 * EXITO CREATORS — Optional Express.js Backend API Server
 * Handles server-side enquiry validation, rate limiting, sanitization,
 * and optional Supabase / SMTP forwarding without exposing secrets to the frontend.
 */

import express from 'express';

const app = express();
const PORT = process.env.PORT || 4000;

app.use(express.json({ limit: '50kb' }));

// Simple in-memory rate limiter (per IP, 10 requests / 15 min)
const rateMap = new Map();
function rateLimit(req, res, next) {
  const ip = req.ip || 'unknown';
  const now = Date.now();
  const windowMs = 15 * 60 * 1000;
  const entry = rateMap.get(ip) || { count: 0, start: now };
  if (now - entry.start > windowMs) {
    entry.count = 1;
    entry.start = now;
  } else {
    entry.count += 1;
  }
  rateMap.set(ip, entry);
  if (entry.count > 10) {
    return res.status(429).json({ error: 'Too many requests. Please try again later.' });
  }
  next();
}

function sanitize(str) {
  return String(str || '')
    .replace(/[<>]/g, '')
    .trim();
}

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'exito-creators-api' });
});

app.post('/api/enquiries', rateLimit, async (req, res) => {
  const { full_name, email, phone, organization, service_required, budget, description, website } =
    req.body || {};

  // Honeypot spam trap
  if (website) {
    return res.status(200).json({ ok: true, message: 'Received.' });
  }

  const cleanName = sanitize(full_name);
  const cleanEmail = sanitize(email);
  const cleanPhone = sanitize(phone);
  const cleanService = sanitize(service_required);
  const cleanDesc = sanitize(description);

  if (!cleanName || cleanName.length < 2) {
    return res.status(400).json({ error: 'Valid full name is required.' });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
    return res.status(400).json({ error: 'Valid email address is required.' });
  }
  if (cleanPhone.replace(/\D/g, '').length < 8) {
    return res.status(400).json({ error: 'Valid phone number is required.' });
  }
  if (!cleanService) {
    return res.status(400).json({ error: 'Service required must be specified.' });
  }
  if (!cleanDesc || cleanDesc.length < 10) {
    return res.status(400).json({ error: 'Project description must be at least 10 characters.' });
  }

  const record = {
    full_name: cleanName,
    email: cleanEmail,
    phone: cleanPhone,
    organization: sanitize(organization),
    service_required: cleanService,
    budget: sanitize(budget),
    description: cleanDesc,
    status: 'New',
    created_at: new Date().toISOString(),
  };

  // Optional Supabase REST insert if server environment variables are configured
  if (process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY) {
    try {
      const sbRes = await fetch(`${process.env.SUPABASE_URL}/rest/v1/enquiries`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          apikey: process.env.SUPABASE_SERVICE_ROLE_KEY,
          Authorization: `Bearer ${process.env.SUPABASE_SERVICE_ROLE_KEY}`,
        },
        body: JSON.stringify(record),
      });
      if (!sbRes.ok) {
        return res.status(502).json({ error: 'Failed to store enquiry in database.' });
      }
    } catch {
      return res.status(502).json({ error: 'Database connection error.' });
    }
  }

  return res.status(201).json({
    ok: true,
    message: 'Enquiry validated and recorded.',
    enquiry: record,
  });
});

app.listen(PORT, () => {
  console.log(`EXITO CREATORS API running on http://localhost:${PORT}`);
});

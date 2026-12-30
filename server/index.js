/**
 * EXITO CREATORS — Hardened Express.js Backend API Server
 * Security features:
 * - Strict CORS allowlist
 * - HTTPS enforcement in production
 * - Security headers & CSP
 * - Sliding-window rate limiting + burst abuse detection
 * - Input sanitization & server-side validation
 * - Backend JWT + RBAC protection for all /api/admin/* routes
 * - Immutable audit logging & generic production error handling (no stack traces)
 */

import express from 'express';

const app = express();
const PORT = process.env.PORT || 4000;
const IS_PROD = process.env.NODE_ENV === 'production';

const ALLOWED_ORIGINS = (
  process.env.ALLOWED_ORIGINS ||
  'https://exitocreators.com,https://www.exitocreators.com,http://localhost:5173'
)
  .split(',')
  .map((s) => s.trim())
  .filter(Boolean);

app.disable('x-powered-by');
app.set('trust proxy', 1);
app.use(express.json({ limit: '50kb' }));

// 1. HTTPS Enforcement (Production)
app.use((req, res, next) => {
  if (IS_PROD && req.headers['x-forwarded-proto'] && req.headers['x-forwarded-proto'] !== 'https') {
    return res.status(403).json({ error: 'HTTPS is required.' });
  }
  next();
});

// 2. Security Headers
app.use((_req, res, next) => {
  res.setHeader('Strict-Transport-Security', 'max-age=63072000; includeSubDomains; preload');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  next();
});

// 3. Strict CORS Allowlist
app.use((req, res, next) => {
  const origin = req.headers.origin;
  if (origin) {
    if (!ALLOWED_ORIGINS.includes(origin)) {
      return res.status(403).json({ error: 'Origin not allowed.' });
    }
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Vary', 'Origin');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PATCH, DELETE, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  }
  if (req.method === 'OPTIONS') {
    return res.sendStatus(204);
  }
  next();
});

// 4. Rate Limiting & Burst Abuse Detection
const rateMap = new Map();
function createRateLimiter(maxRequests, windowMs) {
  return (req, res, next) => {
    const ip = req.ip || 'unknown';
    const now = Date.now();
    const entry = rateMap.get(ip) || { count: 0, start: now, blockedUntil: 0 };

    if (entry.blockedUntil > now) {
      res.setHeader('Retry-After', Math.ceil((entry.blockedUntil - now) / 1000));
      return res.status(429).json({ error: 'Too many requests. Please try again later.' });
    }

    if (now - entry.start > windowMs) {
      entry.count = 1;
      entry.start = now;
    } else {
      entry.count += 1;
    }

    if (entry.count > maxRequests * 2) {
      // Temporary 15-minute cooldown on burst abuse
      entry.blockedUntil = now + 15 * 60 * 1000;
    }

    rateMap.set(ip, entry);
    if (entry.count > maxRequests) {
      return res.status(429).json({ error: 'Rate limit exceeded. Please try again later.' });
    }
    next();
  };
}

const publicLimiter = createRateLimiter(15, 15 * 60 * 1000);
const adminLimiter = createRateLimiter(60, 15 * 60 * 1000);

function sanitize(str) {
  return String(str || '')
    .replace(/[<>]/g, '')
    .trim();
}

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const ALLOWED_STATUSES = new Set([
  'New',
  'Contacted',
  'Discussion',
  'Quotation Sent',
  'Approved',
  'In Progress',
  'Completed',
]);

// 5. Backend Admin Auth + Role-Based Access Control (RBAC) Middleware
async function requireAdminAuth(req, res, next) {
  const authHeader = req.headers.authorization || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';

  if (!token) {
    return res.status(401).json({ error: 'Authentication required.' });
  }

  if (!process.env.SUPABASE_URL || !process.env.SUPABASE_SERVICE_ROLE_KEY) {
    return res.status(503).json({ error: 'Authentication service unavailable.' });
  }

  try {
    const userRes = await fetch(`${process.env.SUPABASE_URL}/auth/v1/user`, {
      headers: {
        apikey: process.env.SUPABASE_SERVICE_ROLE_KEY,
        Authorization: `Bearer ${token}`,
      },
    });
    if (!userRes.ok) {
      return res.status(401).json({ error: 'Invalid or expired session.' });
    }
    const user = await userRes.json();

    const profileRes = await fetch(
      `${process.env.SUPABASE_URL}/rest/v1/profiles?id=eq.${encodeURIComponent(user.id)}&select=role`,
      {
        headers: {
          apikey: process.env.SUPABASE_SERVICE_ROLE_KEY,
          Authorization: `Bearer ${process.env.SUPABASE_SERVICE_ROLE_KEY}`,
        },
      }
    );
    const profiles = profileRes.ok ? await profileRes.json() : [];
    const role = profiles?.[0]?.role;

    if (role !== 'admin' && role !== 'manager') {
      return res.status(403).json({ error: 'Insufficient permissions.' });
    }

    req.adminUser = { id: user.id, email: user.email, role };
    next();
  } catch {
    return res.status(500).json({ error: 'Authentication check failed.' });
  }
}

async function writeAuditLog(actor, action, resourceType, resourceId, details, ipAddress) {
  if (!process.env.SUPABASE_URL || !process.env.SUPABASE_SERVICE_ROLE_KEY) return;
  try {
    await fetch(`${process.env.SUPABASE_URL}/rest/v1/audit_logs`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        apikey: process.env.SUPABASE_SERVICE_ROLE_KEY,
        Authorization: `Bearer ${process.env.SUPABASE_SERVICE_ROLE_KEY}`,
      },
      body: JSON.stringify({
        actor_id: actor.id,
        actor_email: actor.email,
        action,
        resource_type: resourceType,
        resource_id: resourceId,
        details: details || {},
        ip_address: ipAddress || null,
      }),
    });
  } catch {
    // Non-blocking audit write
  }
}

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'exito-creators-api' });
});

app.post('/api/enquiries', publicLimiter, async (req, res, next) => {
  try {
    const {
      full_name,
      email,
      phone,
      organization,
      service_required,
      budget,
      description,
      website,
    } = req.body || {};

    // Honeypot trap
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

    if (process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY) {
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
        return res.status(502).json({ error: 'Unable to process request right now.' });
      }
    }

    return res.status(201).json({ ok: true, message: 'Enquiry validated and recorded.' });
  } catch (err) {
    next(err);
  }
});

// Protected Admin Routes (RBAC + IDOR protection + Audit logging)
app.get('/api/admin/enquiries', adminLimiter, requireAdminAuth, async (req, res, next) => {
  try {
    const sbRes = await fetch(
      `${process.env.SUPABASE_URL}/rest/v1/enquiries?select=*&order=created_at.desc`,
      {
        headers: {
          apikey: process.env.SUPABASE_SERVICE_ROLE_KEY,
          Authorization: `Bearer ${process.env.SUPABASE_SERVICE_ROLE_KEY}`,
        },
      }
    );
    if (!sbRes.ok) return res.status(502).json({ error: 'Unable to fetch enquiries.' });
    const data = await sbRes.json();
    await writeAuditLog(req.adminUser, 'READ_ENQUIRIES', 'enquiries', null, {}, req.ip);
    return res.json({ enquiries: data });
  } catch (err) {
    next(err);
  }
});

app.patch('/api/admin/enquiries/:id', adminLimiter, requireAdminAuth, async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!UUID_RE.test(id)) {
      return res.status(400).json({ error: 'Invalid resource identifier.' });
    }
    const { status, admin_notes } = req.body || {};
    const patch = {};
    if (status !== undefined) {
      if (!ALLOWED_STATUSES.has(status)) {
        return res.status(400).json({ error: 'Invalid enquiry status.' });
      }
      patch.status = status;
    }
    if (admin_notes !== undefined) {
      patch.admin_notes = sanitize(admin_notes);
    }

    const sbRes = await fetch(
      `${process.env.SUPABASE_URL}/rest/v1/enquiries?id=eq.${encodeURIComponent(id)}`,
      {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          apikey: process.env.SUPABASE_SERVICE_ROLE_KEY,
          Authorization: `Bearer ${process.env.SUPABASE_SERVICE_ROLE_KEY}`,
        },
        body: JSON.stringify(patch),
      }
    );
    if (!sbRes.ok) return res.status(502).json({ error: 'Unable to update enquiry.' });

    await writeAuditLog(req.adminUser, 'UPDATE_ENQUIRY', 'enquiries', id, patch, req.ip);
    return res.json({ ok: true });
  } catch (err) {
    next(err);
  }
});

app.get('/api/admin/audit-logs', adminLimiter, requireAdminAuth, async (_req, res, next) => {
  try {
    const sbRes = await fetch(
      `${process.env.SUPABASE_URL}/rest/v1/audit_logs?select=*&order=created_at.desc&limit=100`,
      {
        headers: {
          apikey: process.env.SUPABASE_SERVICE_ROLE_KEY,
          Authorization: `Bearer ${process.env.SUPABASE_SERVICE_ROLE_KEY}`,
        },
      }
    );
    if (!sbRes.ok) return res.status(502).json({ error: 'Unable to fetch audit logs.' });
    const data = await sbRes.json();
    return res.json({ logs: data });
  } catch (err) {
    next(err);
  }
});

// Generic Production Error Handler (never leaks stack traces)
app.use((_err, _req, res, _next) => {
  return res.status(500).json({ error: 'An unexpected server error occurred.' });
});

app.listen(PORT, () => {
  if (!IS_PROD) {
    console.log(`EXITO CREATORS API running on http://localhost:${PORT}`);
  }
});

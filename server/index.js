/**
 * EXITO CREATORS — Hardened Express.js Backend API & AI Bot Inspection Guard
 * Security features:
 * - Multi-signal AI crawler, headless browser, & enumeration detection
 * - Configurable bot allowlist/blocklist, IP blocklist, sensitivity & rate limits
 * - Risk-based response: Allow (human/approved bots), Challenge (uncertain), 403 Block (unauthorized AI/abuse)
 * - Strict CORS allowlist, HTTPS enforcement, security headers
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

// ============================================================================
// SECURITY STATE (In-memory store synced with optional Supabase persistence)
// ============================================================================
const securityState = {
  totalRequests: 0,
  automatedRequests: 0,
  blockedRequests: 0,
  challengedRequests: 0,
  sensitivity: 'medium', // 'low' | 'medium' | 'high'
  rateLimitMax: 30, // requests per 15 min window for public APIs
  blockedIps: new Set(),
  tempBlockedIps: new Map(), // ip -> expiresAtMs
  botAllowlist: new Set(['Googlebot', 'Bingbot']),
  botBlocklist: new Set([
    'GPTBot',
    'ChatGPT-User',
    'OAI-SearchBot',
    'CCBot',
    'Google-Extended',
    'anthropic-ai',
    'ClaudeBot',
    'Claude-Web',
    'Bytespider',
    'PerplexityBot',
    'Amazonbot',
    'Diffbot',
    'Omgilibot',
    'cohere-ai',
    'YouBot',
    'Applebot-Extended',
  ]),
  logs: [], // capped at 250 entries for privacy retention
};

const HEADLESS_OR_SCRAPER_SIGNATURES = [
  'HeadlessChrome',
  'Playwright',
  'Puppeteer',
  'Selenium',
  'PhantomJS',
  'Scrapy',
  'python-requests',
  'aiohttp',
  'httpx',
  'Go-http-client',
  'curl/',
  'wget/',
];

const ipBehaviorMap = new Map(); // ip -> { count, windowStart, paths: Set<string>, strikes }

function recordSecurityEvent({ ip, botIdentity, userAgent, url, eventType, actionTaken, riskScore }) {
  const entry = {
    id: `sec-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    ipAddress: ip,
    botIdentity,
    userAgent: String(userAgent || '').slice(0, 180),
    requestedUrl: url,
    eventType,
    actionTaken,
    riskScore,
    createdAt: new Date().toISOString(),
  };

  securityState.logs.unshift(entry);
  if (securityState.logs.length > 250) {
    securityState.logs.length = 250;
  }

  if (process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY) {
    fetch(`${process.env.SUPABASE_URL}/rest/v1/security_events`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        apikey: process.env.SUPABASE_SERVICE_ROLE_KEY,
        Authorization: `Bearer ${process.env.SUPABASE_SERVICE_ROLE_KEY}`,
      },
      body: JSON.stringify({
        ip_address: ip,
        bot_identity: botIdentity,
        user_agent: entry.userAgent,
        requested_url: url,
        event_type: eventType,
        action_taken: actionTaken,
        risk_score: riskScore,
      }),
    }).catch(() => {});
  }
}

// ============================================================================
// 1. HTTPS ENFORCEMENT & SECURITY HEADERS
// ============================================================================
app.use((req, res, next) => {
  if (IS_PROD && req.headers['x-forwarded-proto'] && req.headers['x-forwarded-proto'] !== 'https') {
    return res.status(403).json({ error: 'HTTPS is required.' });
  }
  next();
});

app.use((_req, res, next) => {
  res.setHeader('Strict-Transport-Security', 'max-age=63072000; includeSubDomains; preload');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  next();
});

// ============================================================================
// 2. STRICT CORS ALLOWLIST
// ============================================================================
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

// ============================================================================
// 3. AI BOT & AUTOMATED INSPECTION GUARD (BEHAVIOR + IDENTITY)
// ============================================================================
function botInspectionGuard(req, res, next) {
  // Always let authenticated admin API requests pass to requireAdminAuth
  if (req.path.startsWith('/api/admin')) {
    return next();
  }

  securityState.totalRequests += 1;
  const ip = req.ip || 'unknown';
  const ua = String(req.headers['user-agent'] || '');
  const now = Date.now();

  // Check manual or temporary IP blocklist
  const tempUntil = securityState.tempBlockedIps.get(ip) || 0;
  if (securityState.blockedIps.has(ip) || tempUntil > now) {
    securityState.automatedRequests += 1;
    securityState.blockedRequests += 1;
    recordSecurityEvent({
      ip,
      botIdentity: 'Blocked IP',
      userAgent: ua,
      url: req.originalUrl,
      eventType: 'IP_BLOCKED',
      actionTaken: 'blocked',
      riskScore: 100,
    });
    return res.status(403).json({ error: 'Access restricted by security policy.' });
  }

  // Check explicitly approved search crawlers
  for (const allowedBot of securityState.botAllowlist) {
    if (ua.toLowerCase().includes(allowedBot.toLowerCase())) {
      return next();
    }
  }

  // Behavioral tracking (60s window)
  const behavior = ipBehaviorMap.get(ip) || {
    count: 0,
    windowStart: now,
    paths: new Set(),
    strikes: 0,
  };
  if (now - behavior.windowStart > 60_000) {
    behavior.count = 1;
    behavior.windowStart = now;
    behavior.paths = new Set([req.path]);
  } else {
    behavior.count += 1;
    behavior.paths.add(req.path);
  }
  ipBehaviorMap.set(ip, behavior);

  let riskScore = 0;
  let botIdentity = 'Human / Standard Client';
  let eventType = 'NORMAL_TRAFFIC';

  // Signal 1: Known unauthorized AI crawler / scraper
  for (const blockedBot of securityState.botBlocklist) {
    if (ua.toLowerCase().includes(blockedBot.toLowerCase())) {
      riskScore += 90;
      botIdentity = blockedBot;
      eventType = 'AI_CRAWLER_DETECTED';
      break;
    }
  }

  // Signal 2: Headless browser / automated inspection tool
  if (riskScore === 0) {
    for (const sig of HEADLESS_OR_SCRAPER_SIGNATURES) {
      if (ua.toLowerCase().includes(sig.toLowerCase())) {
        riskScore += 65;
        botIdentity = sig.replace('/', '');
        eventType = 'AUTOMATED_INSPECTION_TOOL';
        break;
      }
    }
  }

  // Signal 3: Missing standard browser headers (Accept-Language / User-Agent)
  if (!ua || !req.headers['accept-language']) {
    riskScore += 30;
    if (eventType === 'NORMAL_TRAFFIC') {
      eventType = 'SUSPICIOUS_HEADER_PROFILE';
      botIdentity = ua ? 'Unverified Client' : 'Missing User-Agent';
    }
  }

  // Signal 4: High-frequency crawling or route/API enumeration
  if (behavior.count > 25 || behavior.paths.size > 10) {
    riskScore += 45;
    eventType = 'HIGH_FREQUENCY_ENUMERATION';
  }

  const blockThreshold =
    securityState.sensitivity === 'high'
      ? 60
      : securityState.sensitivity === 'low'
        ? 95
        : 80;
  const challengeThreshold =
    securityState.sensitivity === 'high'
      ? 35
      : securityState.sensitivity === 'low'
        ? 70
        : 50;

  if (riskScore >= blockThreshold) {
    securityState.automatedRequests += 1;
    securityState.blockedRequests += 1;
    behavior.strikes += 1;
    if (behavior.strikes >= 3) {
      securityState.tempBlockedIps.set(ip, now + 15 * 60 * 1000);
    }
    recordSecurityEvent({
      ip,
      botIdentity,
      userAgent: ua,
      url: req.originalUrl,
      eventType,
      actionTaken: 'blocked',
      riskScore,
    });
    return res.status(403).json({ error: 'Automated inspection restricted.' });
  }

  if (riskScore >= challengeThreshold) {
    securityState.automatedRequests += 1;
    securityState.challengedRequests += 1;
    recordSecurityEvent({
      ip,
      botIdentity,
      userAgent: ua,
      url: req.originalUrl,
      eventType,
      actionTaken: 'challenged',
      riskScore,
    });
    res.setHeader('X-Security-Challenge', 'required');
    return res.status(429).json({
      error: 'Verification challenge required for automated traffic.',
      challenge: true,
    });
  }

  return next();
}

app.use(botInspectionGuard);

// ============================================================================
// 4. RATE LIMITING & SANITIZATION
// ============================================================================
const rateMap = new Map();
function createRateLimiter(getMaxRequests, windowMs) {
  return (req, res, next) => {
    const ip = req.ip || 'unknown';
    const now = Date.now();
    const maxRequests = typeof getMaxRequests === 'function' ? getMaxRequests() : getMaxRequests;
    const entry = rateMap.get(ip) || { count: 0, start: now };
    if (now - entry.start > windowMs) {
      entry.count = 1;
      entry.start = now;
    } else {
      entry.count += 1;
    }
    rateMap.set(ip, entry);
    if (entry.count > maxRequests) {
      return res.status(429).json({ error: 'Rate limit exceeded. Please try again later.' });
    }
    return next();
  };
}

const publicLimiter = createRateLimiter(() => securityState.rateLimitMax, 15 * 60 * 1000);
const adminLimiter = createRateLimiter(120, 15 * 60 * 1000);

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

// ============================================================================
// 5. ADMIN AUTHENTICATION + RBAC MIDDLEWARE
// ============================================================================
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
    return next();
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

// ============================================================================
// 6. PUBLIC & PROTECTED ROUTES
// ============================================================================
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
    return next(err);
  }
});

// Protected Admin Enquiry Routes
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
    return next(err);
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
    return next(err);
  }
});

// Protected Admin Security Monitoring Routes
app.get('/api/admin/security/overview', adminLimiter, requireAdminAuth, (_req, res) => {
  return res.json({
    totalRequests: securityState.totalRequests,
    automatedRequests: securityState.automatedRequests,
    blockedRequests: securityState.blockedRequests,
    challengedRequests: securityState.challengedRequests,
    sensitivity: securityState.sensitivity,
    rateLimitMax: securityState.rateLimitMax,
    blockedIps: Array.from(securityState.blockedIps),
    botAllowlist: Array.from(securityState.botAllowlist),
    botBlocklist: Array.from(securityState.botBlocklist),
    logs: securityState.logs,
  });
});

app.post('/api/admin/security/ip-block', adminLimiter, requireAdminAuth, async (req, res) => {
  const ip = sanitize(req.body?.ip);
  if (!ip) return res.status(400).json({ error: 'IP address is required.' });
  securityState.blockedIps.add(ip);
  await writeAuditLog(req.adminUser, 'BLOCK_IP', 'security_rules', ip, {}, req.ip);
  return res.json({ ok: true, blockedIps: Array.from(securityState.blockedIps) });
});

app.delete('/api/admin/security/ip-block/:ip', adminLimiter, requireAdminAuth, async (req, res) => {
  const ip = sanitize(req.params.ip);
  securityState.blockedIps.delete(ip);
  securityState.tempBlockedIps.delete(ip);
  await writeAuditLog(req.adminUser, 'UNBLOCK_IP', 'security_rules', ip, {}, req.ip);
  return res.json({ ok: true, blockedIps: Array.from(securityState.blockedIps) });
});

app.post('/api/admin/security/bot-list', adminLimiter, requireAdminAuth, async (req, res) => {
  const { listType, botName, action } = req.body || {};
  const cleanBot = sanitize(botName);
  if (!cleanBot || !['allow', 'block'].includes(listType) || !['add', 'remove'].includes(action)) {
    return res.status(400).json({ error: 'Invalid bot list operation.' });
  }
  const target = listType === 'allow' ? securityState.botAllowlist : securityState.botBlocklist;
  if (action === 'add') target.add(cleanBot);
  else target.delete(cleanBot);
  await writeAuditLog(req.adminUser, `BOT_${listType.toUpperCase()}_${action.toUpperCase()}`, 'security_rules', cleanBot, {}, req.ip);
  return res.json({
    ok: true,
    botAllowlist: Array.from(securityState.botAllowlist),
    botBlocklist: Array.from(securityState.botBlocklist),
  });
});

app.patch('/api/admin/security/config', adminLimiter, requireAdminAuth, async (req, res) => {
  const { sensitivity, rateLimitMax } = req.body || {};
  if (sensitivity && ['low', 'medium', 'high'].includes(sensitivity)) {
    securityState.sensitivity = sensitivity;
  }
  if (typeof rateLimitMax === 'number' && rateLimitMax >= 5 && rateLimitMax <= 500) {
    securityState.rateLimitMax = rateLimitMax;
  }
  await writeAuditLog(req.adminUser, 'UPDATE_SECURITY_CONFIG', 'security_rules', null, { sensitivity, rateLimitMax }, req.ip);
  return res.json({ ok: true, sensitivity: securityState.sensitivity, rateLimitMax: securityState.rateLimitMax });
});

app.delete('/api/admin/security/logs/prune', adminLimiter, requireAdminAuth, async (req, res) => {
  securityState.logs = [];
  await writeAuditLog(req.adminUser, 'PRUNE_SECURITY_LOGS', 'security_events', null, {}, req.ip);
  return res.json({ ok: true });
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

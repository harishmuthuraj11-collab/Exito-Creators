# EXITO CREATORS — Security & Infrastructure Architecture

This document outlines the defense-in-depth controls implemented for **EXITO CREATORS**. Client-side code shipped to a browser can always be inspected by a determined user; therefore, security relies on keeping secrets, authorization, rate limiting, and sensitive logic strictly server-side while keeping legitimate browser interactions (DevTools, right-click, accessibility) intact.

## 1. Frontend Protection (`vite.config.ts`, `vercel.json`)
- **Minification & Stripping**: Production JS and CSS are minified (`minify: 'esbuild'`, `cssMinify: true`) with `console` and `debugger` statements dropped.
- **No Public Source Maps**: `build.sourcemap: false` prevents `.map` files from being generated or served in production.
- **No Exposed Secrets**: Only public `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` are read on the client; `SUPABASE_SERVICE_ROLE_KEY` is never referenced in `src/`.
- **Asset Protection**: Brand media uses `draggable={false}` without breaking normal user interactions.

## 2. Backend & API Protection (`server/index.js`)
- **HTTPS Enforcement**: Rejects non-HTTPS requests when `NODE_ENV=production`.
- **Strict CORS Allowlist**: Configurable via `ALLOWED_ORIGINS` env var; unknown origins receive `403`.
- **Rate Limiting & Burst Abuse Detection**: Sliding-window per-IP rate limits on `/api/enquiries` and `/api/admin/*` with automatic 15-minute cooldowns on burst abuse.
- **Authentication, RBAC & IDOR Prevention**: Every `/api/admin/*` endpoint verifies the Supabase Bearer JWT, checks `profiles.role IN ('admin', 'manager')`, and validates UUIDs before database access.
- **Generic Error Responses**: Production error handler never leaks stack traces or internal server details.

## 3. Database & Storage Protection (`supabase/schema.sql`)
- **Row Level Security (RLS)**: Enabled on all 8 tables (`profiles`, `services`, `projects`, `enquiries`, `testimonials`, `team_members`, `site_settings`, `audit_logs`).
- **Immutable Audit Logs**: `audit_logs` allows `SELECT` and `INSERT` for admins only, with no `UPDATE` or `DELETE` policies.
- **Private Storage**: `private-assets` bucket is configured with `public = false` and admin-only RLS policies.

## 4. Infrastructure & Cloudflare Checklist
1. **Cloudflare DNS Proxy (Orange Cloud)**: Route `exitocreators.com` through Cloudflare with **Full (Strict)** SSL/TLS.
2. **WAF & DDoS**: Enable Cloudflare Managed Rulesets, Bot Fight Mode, and rate-limiting rules on `/api/*` and `/admin`.
3. **Security Headers & CSP**: Configured in `vercel.json` (`Strict-Transport-Security`, `X-Content-Type-Options`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`, and `Content-Security-Policy`).
4. **Database Backups**: Enable daily automated backups / Point-in-Time Recovery (PITR) in Supabase Project Settings.
5. **Pre-Deployment Verification**:
   - Confirm `dist/assets/*.map` does not exist.
   - Verify unauthenticated requests to `/api/admin/enquiries` return `401`.
   - Verify `npm run lint` and `npm run build` pass with 0 errors.

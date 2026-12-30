# EXITO CREATORS — AI Bot Restriction, Security & Test Report

## 1. Layered Architecture Overview
EXITO CREATORS uses a defense-in-depth architecture that keeps the public website fast and shareable for human visitors while restricting unauthorized AI inspection agents, scrapers, and automated enumeration tools.

### Human Visitor Experience (Zero Friction)
- Normal desktop and mobile browsers are allowed without CAPTCHAs or warnings.
- Right-click, keyboard shortcuts, browser DevTools, text selection, and URL sharing remain completely functional.

## 2. Cloudflare WAF & Bot Management Rules (Edge Layer)
1. **Block AI Scrapers & Crawlers** (WAF Custom Rule):
   - Expression: `(cf.client.bot and not cf.verified_bot_category in {"Search Engine Crawler"}) or (http.user_agent contains "GPTBot" or http.user_agent contains "CCBot" or http.user_agent contains "ClaudeBot" or http.user_agent contains "Bytespider" or http.user_agent contains "PerplexityBot")`
   - Action: **Managed Challenge** or **Block (403)**.
2. **Protect Admin & API Routes**:
   - Rate Limit Rule on `/api/*`: Block/Challenge when > 30 requests per 15 minutes per IP.
   - Zero-Trust / Cloudflare Access policy on `/admin` for authorized team emails.
3. **Advisory Crawler Policy**: `public/robots.txt` disallows AI dataset harvesters (`GPTBot`, `CCBot`, `ClaudeBot`, `Google-Extended`, `Bytespider`, `PerplexityBot`, etc.) while allowing `Googlebot` and `Bingbot`.

## 3. Server-Side AI Bot & Inspection Guard (`server/index.js`)
- Evaluates multi-signal behavior (verified allowlist, AI crawler signatures, headless/scraper tools, missing `Accept-Language` / `User-Agent`, and 60-second route/API enumeration bursts).
- Risk-based enforcement:
  - Approved search bots & normal browsers → **Allowed**
  - Uncertain automated signals → **HTTP 429 Challenge** (`X-Security-Challenge: required`)
  - Unauthorized AI crawlers, blocked IPs, or enumeration bursts → **HTTP 403 Forbidden** + temporary IP cooldown after repeat strikes.
- All events are logged to `security_events` (with admin-only RLS and privacy retention pruning).

## 4. Detection Limitations & Possible Bypass Methods
- **No system can make AI inspection 100% impossible** for publicly rendered web pages:
  - Residential-proxy headless browsers mimicking real Chrome TLS fingerprints (`JA3`/`JA4`), full `Accept-Language` headers, and human-paced mouse/scroll timing can evade heuristic bot detection.
  - Determined visitors can always inspect publicly delivered HTML/CSS/JS in their browser.
- Therefore, **no secrets, service-role keys, private customer data, or sensitive business logic are ever placed in the frontend**; all confidential operations remain behind server-side JWT + RBAC + Supabase Row Level Security.

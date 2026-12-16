# ADR 006: Privacy, analytics, enquiries and Docker deployment

Status: Accepted · 2026-12-16 (revised: working enquiries, counted analytics, healthchecks)

## Cookie banner and analytics
No advertising pixels and no third-party trackers. The banner stores one choice (`fm-consent`) in localStorage. Only after "Allow analytics" does the browser POST the page path to `/api/analytics`. The server counts views per path in memory (no IP, no user ID, no cookie). `GET /api/analytics` returns the totals only with `Authorization: Bearer $ANALYTICS_TOKEN`; without a token set, totals are not readable at all.

Why not Google Analytics or Plausible: both need a cookie notice review or an external account, and the MSME audience values "your data stays with us". A hosted analytics tool can be added later behind the same consent check.

## Contact enquiries
`/api/contact` validates with the same `lib/contact.mjs` rules as the browser (unit-tested), rejects bots with a honeypot field, and appends a JSON line to `CONTACT_LOG_PATH` (`/data/enquiries.jsonl` on the `web-data` Docker volume). Read with `docker compose exec web cat /data/enquiries.jsonl`. Email or CRM forwarding is a later step; a file avoids SMTP secrets in the first deployment.

## Contact address
`apps/web/lib/site.ts` holds the business address, read from `NEXT_PUBLIC_CONTACT_*` build variables. The default is the MIDC Bhosari industrial area, Pimpri-Chinchwad, Pune 411026 (area level, no plot number). Email and phone are hidden until set. Set the exact registered address in `.env` before launch.

## Docker
- Two images: `Dockerfile.api` (.NET 8 SDK → `aspnet:8.0`, non-root `$APP_UID`) and `Dockerfile.web` (Node 22 Alpine, Next.js standalone, non-root `nextjs`).
- Only the web port is published. The browser calls `/backend/*`; Next.js proxies to `http://api:8080` on the private Compose network, so no CORS is needed.
- Both images have `HEALTHCHECK`s; `web` starts after `api` is healthy.
- The web build runs `npm test` before `next build`; `docker build -f Dockerfile.api --target test .` runs the xUnit suites.
- The web build stage uses `WORKDIR /src`, not `/app`. With the project root at `/app`, Next.js 15 confused `app/page.tsx` (home) with `app/app/page.tsx` (the `/app` route) and served the workspace at `/`. Found during Docker verification.
- `npm ci` with the committed lockfile makes builds reproducible.
- Security headers (`nosniff`, `SAMEORIGIN`, referrer and permissions policy) are set in `next.config.mjs`. TLS terminates at a reverse proxy (Caddy or Nginx) in front of port 3000.

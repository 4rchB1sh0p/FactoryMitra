# Verification record · 16 December 2026

Environment: Linux container, .NET SDK 8.0.428, Node 22.23, Docker Engine 29.9 with Compose v2, Chromium via Playwright 1.63.

## Passed

| Check | Command | Result |
|---|---|---|
| .NET build + core tests | `dotnet test FactoryMitra.sln -c Release` | 27/27 passed (`FactoryMitra.Core.Tests`) |
| API contract tests | same | 4/4 passed (`FactoryMitra.Api.Tests`) |
| .NET tests inside Docker | `docker build -f Dockerfile.api --target test .` | 27 + 4 passed |
| Web unit tests | `npm test` | 18/18 passed (contact validation, analytics, KPI helpers, browser demo engine parity with the xUnit numbers) |
| TypeScript | `npm run lint` (`tsc --noEmit`) | 0 errors |
| Production build | `npm run build` | 14 routes; home first-load JS 111 kB |
| Docker images | `docker compose build` | Both built; web build runs `npm test` |
| Compose deployment | `docker compose up -d` | `api` and `web` report `healthy` |
| HTTP | `curl` | `/` 200 with correct title, unknown URL 404, `robots.txt`, `sitemap.xml`, security headers present |
| Contact API | `curl` | invalid → 422 with per-field errors; valid → 200 and line saved in `/data/enquiries.jsonl` |
| Analytics API | `curl` | POST → 204; GET without token → 401 |
| UI smoke test | `node apps/web/scripts/screenshots.mjs` | No page errors; create → start → safety review → complete reached "Completed"; 12 screenshots written (run twice) |
| Browser mode (Vercel) | `npm run build` without `API_INTERNAL_URL`, `next start`, smoke test | No `/backend` proxy; all pages 200; smoke test passed, lifecycle reached "Completed" with no HTTP 5xx and no error banner (2026-12-17) |
| Server mode | `API_INTERNAL_URL=http://localhost:8080` build + `dotnet run` API, smoke test | `/backend/health` 200; smoke test passed (2026-12-17) |
| Simulation | `scripts/simulation.sh http://localhost:3000 chakan` | Shift story ran; close without safety review refused; KPIs updated (cost ₹2,775 = 50 min × ₹450/h + ₹2,400) |
| Visual review | Screenshots at 1440 px and 390 px, day and night | Checked by eye: layout, fonts, contrast, sticky CTA, 404, form errors |

## Defects found and fixed during verification
- Docker served the workspace at `/`: Next.js build in `WORKDIR /app` confused `app/page.tsx` with `app/app/page.tsx`. Build stage now uses `/src` (ADR 006).
- Fonts were named in CSS but never loaded; some headings rendered in a serif. Now self-hosted (ADR 005).
- Logo subtitle overlapped the word mark; double full stop in the workspace greeting; empty cell in the effects grid; night-mode borders hard-coded light.
- `.gitignore` did not ignore nested `node_modules`, `bin` or `obj`; no `.dockerignore`, so local `node_modules` would enter the build context.
- Vercel deployment showed a server error: the `/backend` rewrite pointed at `localhost:8080` with no API running (HTTP 500, `ECONNREFUSED`). Fixed with the browser demo mode (ADR 009). The same banner printed a double full stop ("The server did not respond.."); fixed.
- Old screenshot script wrote outside the repository (`../../../../docs/images`).

## Not verified
- Behaviour behind a real TLS reverse proxy and a public domain.
- Screen-reader walkthrough and a formal WCAG audit (keyboard paths and labels were checked in code only).
- ASD-STE100 dictionary check of every word in the manual.

Note: in the verification sandbox, Docker builds needed the sandbox's proxy certificate injected through a temporary copy of each Dockerfile. The committed Dockerfiles are unchanged by this and need no proxy on a normal server.

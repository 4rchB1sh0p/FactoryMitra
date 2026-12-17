# FactoryMitra

**A trusted companion for factory owners.**

FactoryMitra is a maintenance management (CMMS) SaaS for MSME machine shops in the MIDC industrial areas of Pune: Bhosari, Pimpri-Chinchwad, Chakan, Talegaon and Ranjangaon. It replaces the breakdown register and the Excel PM sheet with one workspace for assets, preventive maintenance, work orders, spare parts, vendors and MTBF/MTTR reports, on the office PC and the technician's phone.

- **Web:** Next.js 15 (App Router, TypeScript), earthy day/night theme, ten interaction effects
- **Backend:** separate .NET 8 core class library (`FactoryMitra.Core`) hosted by an ASP.NET Core minimal API
- **Tests:** two xUnit test projects, Node unit tests, a Playwright smoke test and a scripted shift simulation
- **Deploy:** Docker Compose on any Unix server, or the web app alone on Vercel (demo runs in the browser)
- **Live demo:** https://factory-mitra.vercel.app/
- **Docs:** user manual in ASD-STE100 Simplified Technical English (`/manual.html`), research notes and nine decision records

> The public demo workspace uses simulated machines, people, suppliers and sensor values. It does not connect to machines.

## Screenshots

All screenshots are captured from the running Docker stack by `apps/web/scripts/screenshots.mjs`.

| Day | Night |
|---|---|
| ![FactoryMitra homepage in day mode: headline “Maintenance, without the guesswork”, Book a free 30-day pilot button and a before/after CNC machine illustration](docs/images/home-day.jpg) | ![FactoryMitra homepage in night mode with dark green background and the MIDC area strip: Bhosari, Pimpri-Chinchwad, Chakan, Talegaon, Ranjangaon](docs/images/home-night.jpg) |

**Demo workspace** — the MIDC Bhosari demo shop with running assets, open work orders, PM due, downtime cost in rupees and alerts.

![Workspace overview for MIDC Bhosari showing 3 of 6 machines running, 4 open work orders, 2 PM tasks due, ₹82,000 estimated downtime cost, machine status list and Needs attention alerts](docs/images/workspace-overview.jpg)

| Work order close-out | Reliability analytics |
|---|---|
| ![Manage WO-108 dialog with labour minutes, maintenance notes and the safety review checkbox that is required before Complete & record](docs/images/work-order-complete.jpg) | ![Analytics page with MTBF, MTTR, recorded repair cost and estimated downtime cost in rupees, plus asset vibration profile](docs/images/workspace-analytics.jpg) |

| Night-mode workspace | Pricing (INR) |
|---|---|
| ![Workspace overview in night mode](docs/images/workspace-night.jpg) | ![Three pricing plans: Starter ₹2,499 per month, Growth ₹5,999 per month, Plant custom](docs/images/pricing.jpg) |

**Interaction lab** — the ten requested effects.

![Grid of ten interaction effects: exploded bearing view, liquid distortion field, venom button, spiral gallery, particle portrait of a technician, image accordion, ASCII telemetry, 3D parallax KPI card, dithered gear explosion, before and after comparison](docs/images/interaction-lab.jpg)

| Mobile home | Mobile workspace | Form errors | 404 |
|---|---|---|---|
| ![Mobile homepage at 390 px with hero CTA and sticky bottom CTA](docs/images/mobile-home.jpg) | ![Mobile workspace with horizontal section tabs and KPI cards](docs/images/mobile-workspace.jpg) | ![Contact form with red-outlined fields and a message under each invalid field](docs/images/contact-errors.jpg) | ![Custom 404 page with machine alarm panel showing fault E-404](docs/images/not-found.jpg) |

## Deploy on a Unix server

Requirements: Docker Engine with Compose v2, 2 GB RAM for the build, and access to Docker Hub, Microsoft Container Registry, npm and NuGet.

```bash
git clone https://github.com/4rchB1sh0p/FactoryMitra.git
```

```bash
cd FactoryMitra && cp .env.example .env
```

Edit `.env`: set `NEXT_PUBLIC_SITE_URL` to your public HTTPS address and the `NEXT_PUBLIC_CONTACT_*` fields to your business address, email and phone. Then build and start:

```bash
docker compose up --build -d
```

```bash
docker compose ps
```

Both services show `healthy` after about 30 seconds. Open `http://<server>:3000`. Put a TLS reverse proxy (Caddy or Nginx) in front of port 3000 for public use.

Day-to-day operations:

```bash
docker compose logs -f --tail=100
```

```bash
docker compose exec web cat /data/enquiries.jsonl
```

```bash
docker compose restart api
```

The last command resets the demo data. Enquiries from the contact form stay on the `web-data` volume. To read page-view totals, set `ANALYTICS_TOKEN` in `.env`, then:

```bash
curl -H "Authorization: Bearer $ANALYTICS_TOKEN" http://localhost:3000/api/analytics
```

## Deploy the demo on Vercel

Import the repository in Vercel and set **Root Directory** to `apps/web`. No environment variables are needed. Without `API_INTERNAL_URL` the build has no `/backend` proxy, and the workspace runs the same rules (`lib/demo-engine.mjs`, a port of `FactoryMitra.Core`) in the visitor's browser, with the demo state kept in `localStorage`. See [ADR 009](docs/decisions/009-serverless-demo-mode.md). Contact enquiries are not kept on Vercel; use the Docker deployment or add email forwarding for real leads.

## Run without Docker

Requirements: .NET 8 SDK, Node 22+.

```bash
dotnet run --project backend/FactoryMitra.Api --urls http://localhost:8080
```

In a second terminal:

```bash
cd apps/web && npm ci && API_INTERNAL_URL=http://localhost:8080 npm run dev
```

Open `http://localhost:3000`.

## Tests

```bash
scripts/verify.sh
```

This runs `dotnet test` (31 xUnit tests), `npm test` (10 Node tests), the TypeScript check and a production build. The .NET tests can also run inside Docker:

```bash
docker build -f Dockerfile.api --target test .
```

UI smoke test and screenshots, against a running stack:

```bash
cd apps/web && npm install --no-save playwright && npx playwright install chromium && node scripts/screenshots.mjs
```

## Textual simulation

```bash
scripts/simulation.sh http://localhost:3000 chakan
```

The script plays one shift in a demo shop through the API: condition samples every 15 minutes, a coolant leak on CNC-102, a corrective work order, a spare part issued from stores, a refused close without the safety review, the completed repair, and the updated MTBF, MTTR and spend in rupees.

## What the product does

| Area | In the demo | Next for paying customers |
|---|---|---|
| Assets | 6 machines per shop: state, run hours, vibration, temperature, history | Machine list CSV import, QR labels, manuals and photos |
| Preventive maintenance | Run-hour rule, due alerts, PM completion resets the meter | Calendar intervals, checklists, WhatsApp/SMS reminders |
| Work orders | Create, assign, start, complete; priority, labour, notes; safety review required | Photos, approvals, offline mode |
| Spare parts | Min/max, low-stock alerts, issue to a work order, reorder quantity | Purchase requests to vendors, Tally export |
| Vendors | Contacts, lead time, on-time %, AMC/rate contract | SLA from real transactions |
| Reports | MTBF, MTTR, downtime cost and maintenance spend in INR, CSV export | Monthly PDF for customer audits |
| Multi-unit | Three demo shops (Bhosari, Chakan, Talegaon) | Login, roles, tenant isolation, database |
| IoT / AI | Simulated signals only | Sensor import (Plant plan), anomaly alerts |

## Repository layout

```text
FactoryMitra/
├── FactoryMitra.sln
├── backend/
│   ├── FactoryMitra.Core/       # Class library: entities, maintenance rules, mock data (no web dependency)
│   └── FactoryMitra.Api/        # ASP.NET Core minimal API that hosts the core
├── tests/
│   ├── FactoryMitra.Core.Tests/ # xUnit: rules, state machine, KPIs, seed
│   └── FactoryMitra.Api.Tests/  # xUnit + WebApplicationFactory: HTTP contract
├── apps/web/
│   ├── app/                     # Pages, metadata, robots, sitemap, API routes (contact, analytics)
│   ├── components/              # Header, workspace, effects lab, particle canvas, consent, forms
│   ├── lib/                     # API client, browser demo engine, site/contact config, validation, analytics, tenants
│   ├── tests/                   # node:test unit tests
│   ├── public/                  # manual.html (ASD-STE100), favicon set, OG image, manifest
│   └── scripts/screenshots.mjs  # Playwright smoke test + README screenshots
├── docs/
│   ├── RESEARCH.md              # CMMS research and Pune MSME market
│   ├── TRACEABILITY.md          # Every requirement → implementation → check
│   ├── VERIFICATION.md          # What was run, with results
│   ├── decisions/               # ADR 001–009
│   └── images/                  # README screenshots
├── scripts/verify.sh, scripts/simulation.sh
└── Dockerfile.api, Dockerfile.web, docker-compose.yml, .env.example
```

## API

The browser calls `/backend/*`; Next.js forwards it to the private API container. The header `X-Demo-Tenant: bhosari|chakan|talegaon` selects a demo shop. It is a demo selector, **not** authentication.

| Method | Path | Purpose |
|---|---|---|
| GET | `/backend/health` | Liveness |
| GET | `/backend/api/snapshot` | Assets, orders, parts, vendors, history, alerts, KPIs |
| POST | `/backend/api/simulate/tick` | Advance the simulated clock 15 minutes |
| POST | `/backend/api/simulate/reset` | Restore the shop's seed data |
| POST | `/backend/api/orders` | Create a work order |
| POST | `/backend/api/orders/{id}` | `assign`, `start` or `complete` |
| POST | `/backend/api/parts/{id}/consume` | Issue stock to an active work order |
| POST | `/api/contact` | Save a demo request (validated) |
| POST / GET | `/api/analytics` | Record a page view after consent / read totals with token |

## Documentation

- User manual (ASD-STE100): `/manual.html` and `/docs` in the running app
- Research: [docs/RESEARCH.md](docs/RESEARCH.md)
- Decisions: [docs/decisions](docs/decisions) — architecture, SaaS boundary, KPIs, safety, design and effects, privacy and Docker, Pune market and pricing, testing
- Requirement map: [docs/TRACEABILITY.md](docs/TRACEABILITY.md)
- Verification record: [docs/VERIFICATION.md](docs/VERIFICATION.md)

## Before the first paying customer

1. Set the registered business address, email and phone in `.env`.
2. Have a lawyer review `/privacy` and `/terms`.
3. Add login with roles, a PostgreSQL database and per-tenant isolation (ADR 002).
4. Confirm the prices in `apps/web/app/features/page.tsx`.

## Licence

MIT — see [LICENSE](LICENSE).

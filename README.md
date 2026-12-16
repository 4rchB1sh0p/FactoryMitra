# FactoryMitra

**A trusted companion for factory owners.**

A working **manufacturing CMMS demonstration** for machine shops: Next.js web UI, separate C#/.NET 8 maintenance core library, ASP.NET Core API, synthetic plant data, operational simulations, Unix-ready Docker Compose, automated domain tests, controlled-English-style HTML instructions, and a documented SaaS roadmap.

> **Important:** This is an independent research prototype for evaluating a CMMS concept with global industrial machine shops. It is **not** Cummins software, an endorsed Cummins solution, a certified maintenance system, or a production-ready multi-tenant SaaS. All people, plants, vendors, metrics, machine signals and contacts in the app are simulated. Do not connect it to machinery or use it to authorize maintenance.

## Visual overview

The following are **illustrative UI previews** generated from the design specification. They are **not captured screenshots of a running Next.js server**. A real-browser screenshot automation script is included for deployment verification.

### Marketing homepage

![Illustrative FactoryMitra homepage UI with industrial green CNC machine illustration, hero CTA and navigation](docs/images/homepage-preview.png)

### Machine-shop workspace

![Illustrative FactoryMitra maintenance workspace showing assets, work orders, PM due count and maintenance notifications](docs/images/workspace-preview.png)

### Mobile layout

![Illustrative mobile FactoryMitra landing page with CNC machines and persistent workspace CTA](docs/images/mobile-preview.png)

To capture **actual runtime screenshots** after you deploy the app, install Playwright and Chromium locally, then run the supplied screenshot script. It saves `homepage-desktop.png`, `workspace-desktop.png` and `homepage-mobile.png` in `docs/images/`.

## Run on a Unix server

Requirements: Docker Engine and Docker Compose v2, with access to Docker Hub/Microsoft Container Registry and the npm registry. Use a recent Docker version, at least 2 GiB RAM for build, and a free local port 3000.

```bash
cp .env.example .env
# Edit NEXT_PUBLIC_SITE_URL in .env to match your public HTTPS origin for actual external exposure.
docker compose up --build -d
curl -fsS http://localhost:3000/backend/health
# Visit http://localhost:3000
```

Compose builds two images and runs the ASP.NET Core API on a private service network. Port 3000 serves the Next.js app. A same-origin proxy maps `/backend/*` to the API. Only the web port is published. `NEXT_PUBLIC_SITE_URL` is passed as a web build argument and affects SEO URLs. Rebuild the web image after changing it.

```bash
# Follow logs and reset the demo to its seed state
docker compose logs -f --tail=80
docker compose restart api
# Stop
docker compose down
```

**Do not expose this demo as a production service with customer data.** For public trial hosting, put it behind a TLS-terminating reverse proxy, protect access, configure appropriate logs/security headers, and publish real privacy, commercial and contact information. Server restarts erase all changes; the app does not have a database.

## Run locally without Docker

Requirements: .NET SDK 8, Node 22 or later, npm.

```bash
# Terminal 1: API listening on port 8080
dotnet run --project backend/FactoryMitra.Api --urls http://localhost:8080

```

In another terminal, start the web process:

```bash
cd apps/web
npm install
API_INTERNAL_URL=http://localhost:8080 npm run dev
```

Visit `http://localhost:3000`. To verify both projects on a machine with all tools, run `scripts/verify.sh` from the repository root.

## Try a textual simulation

Start the containers. Then run:

```bash
scripts/simulation.sh http://localhost:3000
```

The script reads the mocked KPIs, advances the synthetic plant clock by 15 minutes, then prints equipment run hours and vibration samples. No PLC/SCADA, MES, OPC UA, MQTT or IoT sensor connection is made.

## Main features and demo behavior

| Area | Available now | Not implemented in the demo |
|---|---|---|
| Assets | 6 sample assets per demo region; state, run hours, condition values, history | Live sensor ingestion and machine hierarchy editor |
| Work orders | Create, assign, start, complete; priorities, technician, notes | Approvals, role authorization, attachments, offline sync |
| Preventive maintenance | Meter-based due status, PM completion meter update | Multiple calendars, advanced planning constraints |
| Inventory | 4 parts, min/max alerts, issue parts to active work orders, reorder suggestions | Purchase orders, reservations, warehouse counts |
| Vendors | Contact placeholders, sample lead time, on-time percent | SLA calculation from actual transactions |
| Analytics | MTBF, MTTR, labor/parts, cost estimates, sample condition view | Real-time analytics, AI predictions and certified reliability metrics |
| Cross-site | Synthetic Americas, EMEA and APAC selection | Authenticated tenants, data residency and RBAC |
| Mobile | Responsive browser workspace | Dedicated offline-native mobile app, barcode scanning |
| SEO and web | Page titles, descriptions, OG PNG, favicon, robots, sitemap, custom 404, form states, policy pages, cookie preferences | Real contact/sales backend, commercial legal entity, genuine stored analytics |
| Design effects | Exploded view, before/after, liquid field, morphing button, spiral gallery, particle illustration, accordion, ASCII ticker, parallax, dither effect | Heavy 3D/WebGL library |

## Solution layout

```text
FactoryMitra/
├── FactoryMitra.sln
├── backend/
│   ├── FactoryMitra.Core/       # Entities, maintenance rules, in-memory deterministic model
│   ├── FactoryMitra.Api/        # Minimal ASP.NET API; no business rules in HTTP handlers
│   └── FactoryMitra.Tests/      # Dependency-free executable C# unit tests
├── apps/web/
│   ├── app/                     # Next.js App Router pages, SEO, privacy and demo app
│   ├── components/              # Responsive views, themed UI, interaction lab
│   ├── lib/                     # Typed API client and mirrored metric check helpers
│   ├── tests/                   # Dependency-free Node metric unit tests
│   ├── public/manual.html       # Standalone HTML operating manual
│   └── scripts/capture-screenshots.mjs # Real screenshots after install
├── docs/
│   ├── RESEARCH.md              # Source-grounded CMMS research and KPI limits
│   ├── TRACEABILITY.md          # Requirements, evidence and limitations
│   ├── decisions/               # Six architecture and product decision records
│   └── images/                  # Clearly labelled UI previews
├── scripts/verify.sh
├── scripts/simulation.sh
├── Dockerfile.web
├── Dockerfile.api
└── docker-compose.yml
```

## API contract

All endpoints use JSON. This is a demo protocol. The optional header `X-Demo-Tenant: americas|emea|apac` selects a synthetic data store. **The header is NOT authentication** and must not be used for access control in a SaaS service.

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/backend/health` | API liveness and mode |
| GET | `/backend/api/snapshot` | Current demo assets, orders, inventory, vendors, events, notifications, KPIs |
| POST | `/backend/api/simulate/tick` | Advance synthetic meter and signal values |
| POST | `/backend/api/simulate/reset` | Restore initial synthetic region state |
| POST | `/backend/api/orders` | Create new work order |
| POST | `/backend/api/orders/{id}` | Assign/start/complete by action |
| POST | `/backend/api/parts/{id}/consume` | Issue positive stock quantity to active order |

Example create request:

```bash
curl -fsS -X POST http://localhost:3000/backend/api/orders \
 -H 'Content-Type: application/json' -H 'X-Demo-Tenant: emea' \
 -d '{"assetId":"CNC-101","title":"Inspect lubrication","type":"Preventive","priority":"Medium","assignee":"Demo Tech"}'
```

The application explicitly rejects invalid status transitions, nonexistent assets, insufficient part stock, and negative/oversized labor values. A safety-review boolean is required before a mock work order can close. That boolean is never an industrial safety permit.

## Test and verification

```bash
# Core and API compile; 22 executable rule/workflow checks
dotnet restore FactoryMitra.sln
dotnet build FactoryMitra.sln -c Release
dotnet run --project backend/FactoryMitra.Tests -c Release

# JavaScript rule tests, TypeScript checking and production build
cd apps/web
npm install
npm test
npm run lint
npm run build

# Optional screenshot capture (from apps/web)
npm install --no-save playwright
npx playwright install chromium
node scripts/capture-screenshots.mjs
```

**Verification on the authoring container (16 Dec 2026):** Four Node metric tests passed. TypeScript/TSX sources were parsed with a TypeScript compiler API without syntax errors. The HTML manual and PNG preview assets were generated. **Build/runtime verification remains incomplete:** the container does not have .NET or Docker, npm package downloads return HTTP 403, and Chromium browser downloads return HTTP 403. Therefore the Next.js production build, .NET compilation, C# executable tests, actual UI interaction, and Docker deployment have **not** been executed here. Run `scripts/verify.sh` and the browser capture on a host with package access before a pilot.

## Metrics and caution

- PM due: `runHours - lastPmHours >= pmEveryHours`.
- Stock reorder: when on-hand is at/below min, suggest `max - onHand`.
- **Demo MTBF** = total displayed asset lifetime hours / number of corrective work orders. This synthetic cohort does **not** use a harmonized observation window and cannot benchmark production reliability.
- **Demo MTTR** = total recorded labor hours for completed corrective orders / number of those orders. This is not wall-clock outage duration.
- Estimated downtime cost = event downtime hours × synthetic asset cost rate. It is not measured revenue loss.
- Zero denominators produce `N/A`, not fabricated zero KPI values.

More detail, industrial safety boundaries, external sources and roadmap are in `docs/RESEARCH.md` and `docs/decisions/`.

## Documentation and publication checklist

- Online quick guide: `/docs`
- Printable technical manual: `/manual.html` or `apps/web/public/manual.html` (STE-style prose, **not certified ASD-STE100**)
- Custom 404, metadata on all routed pages, generated `robots.txt`/`sitemap.xml`, favicon and compressed OpenGraph image
- Responsive breakpoints, touch-aware CTA, skeletons, validation/error feedback, cookie choice and day/night mode
- Contact validation and thank-you demo; **no message is actually delivered**
- Privacy and terms pages are placeholder prototype notices
- Analytics POST endpoint accepts a path after local opt-in and discards it; **no persisted analytics dashboard**
- **A verified real business contact address was not provided. No fake address is inserted.** Add a legal company name, commercial email, address and lawful terms before public sales.

## Sales and engineering roadmap

1. Validate the factory owner/operator personas, existing EAM/ERP ecosystem, procurement constraints, CMMS data ownership and deployment acceptance criteria.
2. Add production tenant identities, scoped RBAC, site hierarchy, durable transactional storage, audit logs, secrets, encryption, monitoring, backups and restore tests.
3. Add controlled maintenance workflows, technician qualifications, machine/permit document links, spare reservations, purchase request approvals, calendar PM and site-specific time zones/currency handling.
4. Pilot opt-in maintenance data connectors (e.g. EAM/ERP and read-only condition feeds) under site IT/OT architecture review. Do not write to machine controls.
5. Calibrate reliability definitions per asset cohort and observation window. Add predictive analysis only after measured model validation and human approval.
6. Complete SaaS legal/security/privacy work, payment terms, accessibility review, localization, training content, service-level support and commercial launch readiness.

## Research sources

The review includes [IBM's CMMS overview](https://www.ibm.com/think/topics/what-is-a-cmms), [Click Maint MTBF](https://www.clickmaint.com/blog/mtbf), [Click Maint MTTR](https://www.clickmaint.com/blog/mttr), [Industry 4.0](https://www.clickmaint.com/blog/industry-4-0), [AI in CMMS](https://www.clickmaint.com/blog/ai-powered-cmms), [ASD-STE100](https://www.asd-ste100.org/), and [ISO 55000:2024](https://www.iso.org/standard/83053.html). Read `docs/RESEARCH.md` for mapped findings, caveats and expanded references.

License: No open-source license or trademark rights are granted by this demonstration. Define a commercial licensing policy before redistribution.

# Requirement traceability

Each requirement from the brief, where it is implemented, and how it is checked.

## Product and architecture
| Requirement | Implementation | Check |
|---|---|---|
| Next.js web app | `apps/web` (Next.js 15 App Router, React 19, TypeScript) | `npm run build`, Docker build |
| Separate core class library | `backend/FactoryMitra.Core` (no web references); `backend/FactoryMitra.Api` hosts it | `tests/FactoryMitra.Core.Tests` |
| Name, tagline | "FactoryMitra — A trusted companion for factory owners." in header, hero, footer, metadata | Screenshots |
| SaaS for MIDC Pune MSMEs | Copy, pricing in INR, three MIDC demo shops, Pune address — ADR 007 | Screenshots |
| CMMS research | `docs/RESEARCH.md` (problem map, KPI definitions, Pune MSME market, 17 sources) | Review |
| Mock data and textual simulation | `MockFactory` seed; `/api/simulate/tick`; `scripts/simulation.sh` shift story | Simulation run, xUnit |
| Industrial design standards | HMI-style status (text + colour), nameplate labels, alarm-panel 404, ADR 005 | Screenshots |
| ASD-STE100 HTML docs | `apps/web/public/manual.html` (13 sections + STE rule appendix), `/docs` page | Manual review |
| Earthy colours, day/night mode | CSS tokens in `globals.css`; `ThemeToggle`; no-flash script in `layout.tsx` | `home-night.jpg`, `workspace-night.jpg` |
| Decision `.md` files | `docs/decisions/001`–`009` | — |
| Dockerfile + Compose, Unix-ready | `Dockerfile.api`, `Dockerfile.web`, `docker-compose.yml`, `.env.example` | `docker compose up`, both containers healthy |
| Unit tests and test projects | `tests/FactoryMitra.Core.Tests` (27), `tests/FactoryMitra.Api.Tests` (4), `apps/web/tests` (10) | `dotnet test`, `npm test` |
| README with screenshots | `README.md`, `docs/images/*.jpg` (captured from the running Docker stack) | — |

## CMMS functions from the brief
| Function | Where in the workspace (`/app`) | Core code |
|---|---|---|
| Asset tracking, status, run hours, condition | Overview, Assets | `Asset`, `MockFactory.Tick` |
| Preventive maintenance by usage, due alerts | Preventive plans, Needs attention | `MaintenanceRules.IsPmDue` |
| Work orders: create, assign, prioritise, start, complete | Work orders, modals | `MockFactory.Create/Update`, `ValidateTransition` |
| Safety review before close | Complete modal checkbox | `ValidateTransition` (tested) |
| Downtime tracking and cost | Overview KPI, Analytics | `MaintenanceRules.Calculate` |
| Maintenance history, CSV export | Maintenance history | `MaintenanceEvent` |
| Labour and cost tracking | Complete modal, Analytics | `LaborCost`, `PartsCost` |
| Spare parts, min/max, reorder, issue to WO | Spare parts | `IsLow`, `SuggestedReorder`, `Consume` |
| Vendor info, lead time, on-time %, contract | Vendors | `Vendor` |
| MTBF, MTTR | Analytics | `Calculate` (hand-checked in tests) |
| Mobile access for technicians | Responsive workspace, `site.webmanifest` (add to home screen) | `mobile-workspace.jpg` |
| IoT, AI prediction | Research and roadmap only — not implemented | `RESEARCH.md` §4 |

## Website checklist
| # | Item | Implementation |
|---|---|---|
| 1 | Custom 404 | `app/not-found.tsx` — alarm panel "E-404", links home and to demo; real HTTP 404 status |
| 2 | CTA above the fold | Hero: "Book a free 30-day pilot" + "Try the live demo" (desktop and 390 px mobile) |
| 3 | Meta title per page | `metadata.title` in every `page.tsx`, template `%s \| FactoryMitra` |
| 4 | Meta description per page | `metadata.description` in every `page.tsx` |
| 5 | Open Graph image | `public/opengraph-image.png` 1200×630, 96 KB, with alt text in `layout.tsx` |
| 6 | Favicon set | `favicon.ico` (16/32/48), `icon.svg`, `icon-16/32.png`, `apple-touch-icon.png`, `icon-192/512.png`, maskable icon, `site.webmanifest` |
| 7 | robots.txt | `app/robots.ts` (disallows `/app`, `/thank-you`, `/api/`, `/backend/`) |
| 8 | sitemap.xml | `app/sitemap.ts` (6 public pages) |
| 9 | Alt text on every image | No `<img>` without label; all `role="img"` elements and canvases have `aria-label`; README images have alt text |
| 10 | Mobile breakpoints | 1000 / 900 / 740 / 500 px in CSS; checked at 390 px |
| 11 | Sticky mobile CTA | `.mobile-sticky-cta` in `SiteHeader` (context-aware on `/app`) |
| 12 | Loading states | `app/loading.tsx`, workspace skeleton, button "Saving…/Sending…" spinners |
| 13 | Form error states | Per-field messages with `aria-invalid`/`aria-describedby`, focus on first error, server 422 errors mapped to fields, network error message |
| 14 | Thank-you page | `app/thank-you/page.tsx` (next steps, `noindex`) |
| 15 | Privacy policy | `app/privacy/page.tsx` (DPDP Act 2023) |
| 16 | Terms | `app/terms/page.tsx` |
| 17 | Cookie banner | `components/Consent.tsx` (reject / allow analytics) |
| 18 | Analytics installed | `components/Analytics.tsx` + `/api/analytics` (consent-gated counts, token-protected read) |
| 19 | Real contact address | `lib/site.ts`: MIDC Bhosari, Pimpri-Chinchwad, Pune 411026 — configurable via `.env` |
| 20 | Compressed images | Screenshots JPEG q78 (32–130 KB); OG PNG quantised to 128 colours (96 KB); icons < 15 KB |

## Interaction effects
See ADR 005 for the table of all ten effects (exploded view, before/after hero, liquid distortion, venom button, spiral gallery, particle portrait, image accordion, ASCII animation, 3D parallax, dither explosion).

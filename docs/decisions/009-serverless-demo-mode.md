# ADR 009: Browser demo mode for serverless hosting (Vercel)

Status: Accepted · 2026-12-17

## Context
The public demo was deployed to Vercel at https://factory-mitra.vercel.app/. Vercel runs only the Next.js app. The `/backend/*` rewrite pointed at `http://localhost:8080`, where no .NET API runs, so every workspace call returned HTTP 500 (`ECONNREFUSED 127.0.0.1:8080`) and the `/app` page showed a server error.

## Decision
- The build chooses the backend mode. `next.config.mjs` sets `NEXT_PUBLIC_BACKEND=server` and adds the `/backend` rewrite **only** when `API_INTERNAL_URL` is set (Docker Compose sets it). Without it the mode is `browser` and no rewrite exists.
- In browser mode, `lib/api.ts` sends each call to `lib/demo-engine.mjs`, a JavaScript port of `FactoryMitra.Core` (`MaintenanceRules` + `MockFactory`). It has the same routes, status codes, validation messages and seed data.
- Each visitor gets their own demo state in `localStorage` (`fm-demo-v1-<tenant>`). If storage is blocked, the state stays in memory for the page session. "Reset demo" restores the seed.
- `tests/demo-engine.test.mjs` pins the same numbers as the xUnit `MockFactoryTests` (MTBF 8193.8 h, MTTR 3 h, downtime ₹82,000, full lifecycle with ₹1,900 parts cost). A change to the C# rules must change both.

## Consequences
- The Vercel demo works with no server state and no cost per visitor.
- There are two implementations of the demo rules. This is acceptable for a mock-data demo; the paid product uses the .NET core only (Docker).
- On Vercel, `/api/contact` writes to the function's temporary `/tmp`, which is not kept. Set up email or CRM forwarding before the contact form is used for real leads on Vercel; the Docker deployment keeps enquiries on the `web-data` volume.
- Vercel project settings: Root Directory `apps/web`, framework Next.js, no environment variables needed. Do not set `API_INTERNAL_URL` unless a reachable API exists.

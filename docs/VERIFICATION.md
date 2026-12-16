# Verification record · 16 December 2026

Environment: authoring sandbox with Node 24 and Python 3.12; no Docker, .NET SDK, browser executable or public npm downloads.

## Passed locally

- Four Node `node:test` unit cases (PM inclusive threshold, reorder policy, null denominators, MTBF/MTTR/labor cost formulas).
- 25 TS/TSX modules parsed with TypeScript transpile API and zero syntax diagnostics. This is NOT complete typechecking.
- The static HTML manual parsed and has 12 sections, 50 ordered procedure/list items, and valid table-of-contents links.
- PNG/favicon integrity checks and source CSS brace balance checks.
- Both bash scripts passed `bash -n` syntax validation.
- Docker Compose YAML parsed successfully; both build files exist.
- Three clearly labelled UI concept previews were generated, visually inspected, and embedded into README. They are NOT screenshots captured from Next.js.

## Not verified in this environment

- npm install, `next build`, `tsc --noEmit` including framework types, and actual page execution: npm registry HTTP 403.
- `dotnet build`, .NET domain executable tests and API runtime: .NET SDK unavailable.
- `docker compose up --build`: Docker binary unavailable.
- Real-browser screenshots and UI accessibility checks: Playwright Chromium download HTTP 403.

## Required before pilot

On a developer or CI host with .NET SDK 8, Node 22+, Docker Compose v2 and network access:

1. Run `scripts/verify.sh` from the root and resolve all compilation/test failures.
2. Run `docker compose up --build -d`. Open `/`, `/app`, `/features`, `/docs`, `/privacy`, `/terms`, `/contact`, `/thank-you`, and a nonexistent URL.
3. From `apps/web`, run `npm install --no-save playwright`, `npx playwright install chromium`, then `node scripts/capture-screenshots.mjs`.
4. Test assign → start → issue spare part → complete and refresh. Check that inventory and history agree; repeat in a second demo region.
5. Inspect layout at 390, 768, 1024 and 1440 CSS pixels; test keyboard, contrast and reduced-motion mode.
6. Check that optional analytics are not sent before consent, that form data never leaves the browser, and that no real secrets or customer data are present.
7. Check TLS, security headers, origin configuration and legal/contact details before any external trial.

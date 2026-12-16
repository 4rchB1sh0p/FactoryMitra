# ADR 008: Test projects and verification

Status: Accepted · 2026-12-16

## Decision
| Layer | Project | Tool | What it proves |
|---|---|---|---|
| Domain rules | `tests/FactoryMitra.Core.Tests` | xUnit | PM due boundary, reorder-to-max, labour cost, MTBF/MTTR (corrective only, null without data), work-order state machine, safety-review gate, stock cannot go negative, shop isolation, tick and reset, seed KPIs match hand calculation (₹82,000 downtime) |
| HTTP contract | `tests/FactoryMitra.Api.Tests` | xUnit + `WebApplicationFactory` | Health, string enums in JSON, tenant header, 400 with message on bad input, create → assign over HTTP |
| Web logic | `apps/web/tests/*.test.mjs` | `node:test` (no extra dependency) | Contact validation (shared by browser and server), analytics path filter and counts, client KPI helpers |
| UI smoke | `apps/web/scripts/screenshots.mjs` | Playwright | Every page loads without a JS error; full work-order lifecycle through the real UI reaches "Completed"; writes README screenshots |
| Simulation | `scripts/simulation.sh` | curl + python3 | A scripted shift against the live API, including a refused close without safety review |

The previous console program with hand-written `Check()` calls was replaced: xUnit gives standard `dotnet test` discovery, IDE integration and CI reporting.

## Why not more
No Jest/Vitest: the web logic is small and `node:test` needs no dependency. No component tests: the Playwright smoke test covers the real rendered UI with fewer moving parts.

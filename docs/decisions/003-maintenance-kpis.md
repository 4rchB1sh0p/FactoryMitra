# ADR 003: Maintenance rules and metric definitions

Status: Accepted for demonstration · 2026-12-16

## Decision
Use explicit, auditable formulas. PM due if the operating-hour delta meets or exceeds the configured interval. A low-stock alert activates when on-hand stock is at or below the minimum. Reorder suggestion replenishes to the configured maximum.

Demo MTBF is `sum(asset.runHours)/number(corrective orders)` for the synthetic cohort. Demo MTTR is `sum(completed corrective laborMinutes)/60/count(completed corrective orders)`. No denominator gives `null` and UI `N/A`. Downtime estimate is `sum(event.downtimeMinutes/60 * asset.costPerDowntimeHour)`. Maintenance recorded cost equals labor cost plus parts cost for completed orders. This simplification does not compare identical time windows and is not a production benchmark. See `docs/RESEARCH.md` for limits.

## Currency and units
All money is INR, stored as `decimal`. Labour rate default: ₹450 per hour (`MockFactory.LaborRate`, mirrored in `apps/web/lib/tenants.ts`). Downtime rates per machine range from ₹3,000/h (compressor) to ₹12,000/h (HMC). The UI formats with `en-IN` grouping (₹82,000; ₹1,00,000). Time is shown in IST (`Asia/Kolkata`); the API returns ISO timestamps with a `+05:30` offset.

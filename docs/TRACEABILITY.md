# Feature traceability and acceptance

| Requirement | Implementation | Verification / boundary |
|---|---|---|
| Asset status, runtime, condition | Core `Asset`, API `/api/snapshot`, Assets panel | Synthetic values only |
| Preventive maintenance by usage | `MaintenanceRules.IsPmDue`, Preventive plans | Backend executable and Node metric tests |
| Work order create/assign/start/complete | `MockFactory.Create/Update`, modal workflows | Backend executable tests |
| History and downtime cost | `MaintenanceEvent`, KPI, History CSV | Backend rules tests |
| Labor and parts cost | `LaborCost`, issue-part endpoint | Backend tests include cost preservation |
| Inventory min/max and vendor link | Part records, suggested reorder, Vendors | Rule tests |
| MTBF and MTTR | `MaintenanceRules.Calculate` | Exact demo seed examples |
| Three demo sites | In-memory seed by demo header | Test no cross-scope mutation |
| Real-time mobile updates | Mobile-responsive UI, refresh on actions | **Not push / no offline sync** |
| IoT, AI prediction, full procurement | Research and future architecture only | **Not implemented** |
| SEO, privacy, forms and legal pages | `app/robots.ts`, `app/sitemap.ts`, page metadata, `Consent`, `ContactForm` | Contact is NOT transmitted; legal provider pending |
| Effects | `EffectsLab` plus hero compare | Browser screenshot script supplied; not runtime-verified here |
| STE-style HTML manual | `apps/web/public/manual.html` | Manual review only, not official STE certification |
| Docker Unix deployment | `Dockerfile.*`, `docker-compose.yml` | Build/launch requires Docker and registry access |

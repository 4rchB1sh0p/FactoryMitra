# ADR 007: Target market, localisation and pricing

Status: Accepted · 2026-12-16

## Context
The first version targeted "global machine shops" in three regions, with USD, a German contact location and a large-enterprise customer in mind. The brief is a SaaS for MSME machine shops across MIDC Pune.

## Decision
1. **Market.** Micro and small machine shops (about 8 to 60 machines) in Bhosari, Pimpri-Chinchwad, Chakan, Talegaon and Ranjangaon. Research in `docs/RESEARCH.md` §3a.
2. **Demo data.** Three demo shops named after MIDC areas. Typical local machines, Indian technician names, fictional local vendors with `.example.invalid` emails, INR costs, IST clock.
3. **Pricing (indicative, INR, excl. GST).** Starter ₹2,499/month (15 assets, 3 users); Growth ₹5,999/month (60 assets, 12 users); Plant: custom. Every plan starts with a free 30-day on-site pilot.
   - Rationale: a Starter plan near ₹2,500 is below the cost of one emergency bearing purchase (₹18,500 in the seed) and below typical one-hour downtime cost of a VMC (₹6,000 in the seed), so the owner can approve it alone.
   - These are launch hypotheses. Change them in one place: `plans` in `apps/web/app/features/page.tsx`.
4. **Primary CTA.** "Book a free 30-day pilot" (→ /contact) above the fold; secondary "Try the live demo" (→ /app). The mobile sticky CTA opens the demo, or the pilot form when the visitor is already in the demo.
5. **Language.** English in ASD-STE100 style. Marathi and Hindi UI strings are the next step; copy is short so translation stays cheap.
6. **Legal.** Privacy policy follows India's DPDP Act 2023 (grievance officer, rights, Data Protection Board). Terms: INR billing, GST extra, Pune jurisdiction. Both are marked as templates for legal review.

## Consequences
Every Cummins, Germany, USD and Americas/EMEA/APAC reference is removed. Tenant keys changed (`americas|emea|apac` → `bhosari|chakan|talegaon`); unknown keys fall back to `bhosari`, so old clients still get data.

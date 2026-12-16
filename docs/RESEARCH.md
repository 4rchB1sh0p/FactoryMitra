# FactoryMitra — Manufacturing CMMS research

Research date: 16 December 2026. This is a product research synthesis, not an assurance of standards compliance or a formal market study.

## 1. Problem and value chain

A machine-shop CMMS puts equipment identity, work instructions, failure events, maintenance history, technicians, spare parts, and work-order state in a common record. Unplanned downtime is expensive because an equipment failure can also interrupt scheduling, quality, tooling, and downstream capacity. A useful design records not only the repair but also its timestamp, fault class, affected asset, actual labor, material issue, and return-to-service decision.

| Problem | Workflow | Measurable output | Prototype |
|---|---|---|---|
| Unexpected equipment failure | Condition warning → corrective order → action → close | Incident count, elapsed downtime | Simulated state and signals, no IoT |
| High downtime cost | Event duration × configured asset rate | Estimated downtime burden | Yes; clearly marked estimate |
| Lost maintenance history | Link events to assets and completed orders | Traceability by asset/order | Yes |
| Manual preventive maintenance | Hour-meter rule → due task → completed service | PM compliance and overdue counts | Yes, simplistic trigger |
| Slow response | Create → assign → start → complete | Response and completion times | Workflow yes, SLA analytics deferred |
| Inventory shortfalls | Issue part → threshold alert → reorder suggestion | Stockout rate and pending orders | Issue and suggestion only |
| Vendor delays | Vendor directory and delivery KPI | Lead time, on-time percent | Mock profiles only |
| Regulatory and safety proof | Controlled documentation, authorization, permit references, immutable records | Audit readiness | Not implemented; explicitly excluded |
| Several MIDC units per owner | Tenant/site model and RBAC | Unit-level service performance | Three separate mock demo shops (Bhosari, Chakan, Talegaon) |
| Prediction | Governed ingestion → baseline → model → human decision | Lead time, precision, false positives | Not implemented |

## 2. Definitions: prevent metric drift

- MTBF is typically operating time for repairable equipment divided by the number of qualifying failures in a defined observation window. Do not call time between two unspecified calendar events MTBF. Choose the asset cohort, failure taxonomy, observation window, and operating-hour basis first.
- MTTR can mean time to repair, recover, restore, or respond depending on the source. FactoryMitra uses **active recorded corrective repair labor hours / number of completed corrective repairs**. It is not calendar-time outage duration. Different teams must agree on the measure before benchmarking.
- Downtime cost is an estimate: event downtime hours × an asset-specific assumed hourly rate. Do not present it as verified lost sales or cash savings.
- PM rule: `runHours - lastPmHours >= intervalHours`. It is a simple meter rule and does not account for multi-counter, calendar, tolerance, or production constraints.
- Reorder rule: when `onHand <= min`, suggest `max - onHand` units. It ignores orders in transit, criticality, lot sizes, MOQ, stock reservations, and lead-time variability.
- Sensor values are deterministic textual simulations, not telemetry. Do not label them as real-time production data.

Worked example (demo seed): four corrective work orders and 32,775 combined run hours across six different machines produce a *demo cohort* MTBF of 8,193.8 hours. Three completed corrective orders with 120, 180, and 240 recorded labor minutes produce 3.0 hours MTTR. Mixing asset lifetimes and work-order ages makes this demonstrator figure unsuitable for an actual reliability report. Estimated downtime cost in the seed is 2 h × ₹5,000 + 3 h × ₹8,000 + 4 h × ₹12,000 = ₹82,000.

## 3. Landscape and positioning

IBM explains the CMMS core as maintenance work orders, preventive maintenance, equipment, parts, history and analytics. EAM is a broader asset-lifecycle discipline. Mature commercial platforms commonly include mobile, enterprise integrations, asset hierarchy, and configurable approvals. FactoryMitra's position is a *machine-shop-specific experience layer* and a focused SaaS concept, not a claim that a mock MVP can replace an installed enterprise system.

The proposed end users are the owner-director, the maintenance in-charge, shift supervisors, technicians and the stores clerk. Large OEMs and Tier-1 plants already run SAP PM, IBM Maximo or similar EAM systems. MSME machine shops usually do not: they use a breakdown register, an Excel PM sheet, WhatsApp photos and the stores ledger in Tally. That gap is FactoryMitra's market.

## 3a. Target market: MSME machine shops in MIDC Pune

**Who.** Precision machining, turning, VMC/HMC, sheet-metal and fabrication units in the Pune industrial belt: MIDC Bhosari and Pimpri-Chinchwad, Chakan, Talegaon and Ranjangaon. Bhosari has a long-established general-engineering and precision-tools cluster that serves auto, railway and defence customers. Chakan grew as the larger auto hub, partly because Bhosari saturated. Many Bhosari job shops supply Tier-1 customers in Chakan and Talegaon.

**Size band.** Since 1 April 2025, MSMEs are classified on composite investment and turnover limits (Notification S.O. 1364(E)): micro up to ₹2.5 crore investment and ₹10 crore turnover, small up to ₹25 crore and ₹100 crore, medium up to ₹125 crore and ₹500 crore. FactoryMitra targets micro and small units with roughly 8 to 60 machines.

**Why they buy.**
- Customer audits (IATF 16949-driven Tier-1 supplier audits) ask for machine PM records and breakdown history. A register is hard to search and easy to lose.
- One spindle or ball-screw failure on a VMC can stop a job that has a fixed delivery date to an OEM. Owners feel downtime directly.
- Spares (bearings, servo fuses, seal kits) are bought in a hurry at a premium when stock is not tracked.

**What they need from the product.**
- A price an owner approves without a committee. This sets the INR monthly plans (see ADR 007).
- Use on a low-cost Android phone, in English with simple words. The ASD-STE100 style helps technicians whose first language is Marathi or Hindi. A Marathi/Hindi UI is the next localisation step.
- On-site setup. An owner expects a person to visit the unit, list the machines and train the team.
- No hardware at the start. IoT sensors are an add-on for the Plant plan, not a requirement.

**Objections to plan for.** "Excel is free"; "my technicians will not type"; "where is my data stored?". Answers: show downtime cost in rupees, keep the phone flow to three taps, and state the data location and export right in the privacy policy and terms.

**Go-to-market.** Free 30-day on-site pilot; local industry associations and cluster bodies (for example the MCCIA auto-cluster programme in Chinchwad, which has served 2,000+ Pune MSMEs); referrals from machine-tool service engineers and spare-part dealers.

## 4. Industry 4.0, IoT and AI — pragmatic adoption

A reliable IoT path requires timestamped, calibrated measurements, equipment context, ingestion validation, intermittent-network handling, signal quality and alarm rationalization. Sensor thresholds can support condition monitoring; this is not automatically predictive maintenance. AI requires labeled fault histories, model governance, drift monitoring, human review, and protection against false alarms. These are *future modules* and are not implemented.

## 5. Standards and safeguards

- ISO 55000:2024 provides asset-management vocabulary, overview, and principles. It does not certify this product.
- ASD-STE100 Issue 9 is a controlled-language specification. The included HTML manual adopts short, direct procedures and consistent terms but has **not** been validated using the full STE approved word list, grammar rules, and independent review. Do not claim ASD-STE100 certification.
- Site procedures for LOTO, isolation, electrical work, mobile lifting, confined spaces and machine-specific work remain authoritative. The prototype safety checkbox is only a simulation gate, not a permit or interlock.
- A commercial SaaS needs security design (OWASP ASVS style controls), strong tenant isolation, SSO, RBAC, audit/event retention, encryption, backups, disaster recovery, data residency and legal review; none are represented as complete here.
- India's Digital Personal Data Protection Act, 2023 applies to enquiry and user data. The privacy policy and terms in the web app are templates and need legal review before paid customers.

## 6. Source notes (public)

1. IBM, *What is a CMMS?*: https://www.ibm.com/think/topics/what-is-a-cmms — conceptual modules and maintenance data.
2. IBM, *CMMS implementation guide*: https://www.ibm.com/think/topics/cmms-implementation — implementation context and process change.
3. Click Maint, *Mean Time Between Failure (MTBF)*: https://www.clickmaint.com/blog/mtbf — failure and operating-time interpretation.
4. Click Maint, *Mean Time to Repair (MTTR)*: https://www.clickmaint.com/blog/mttr — repair-time metric interpretation.
5. Click Maint, *Industry 4.0*: https://www.clickmaint.com/blog/industry-4-0 — integration and connected data context.
6. Click Maint, *AI powered CMMS*: https://www.clickmaint.com/blog/ai-powered-cmms — direction of AI maintenance products; these are product claims, not independently verified outcomes.
7. ASD, *Simplified Technical English*: https://www.asd-europe.org/standards-specifications/simplified-technical-english/ and https://www.asd-ste100.org/ — controlled language and Issue 9 context.
8. ISO, *ISO 55000:2024*: https://www.iso.org/standard/83053.html — overview and principles.
9. MeitY, *Digital Personal Data Protection Act, 2023*: https://www.meity.gov.in/data-protection-framework — privacy obligations in India.
10. Microsoft, *.NET container images*: https://learn.microsoft.com/en-us/dotnet/core/docker/container-images — runtime packaging.
11. Next.js, *Self hosting*: https://nextjs.org/docs/15/pages/guides/self-hosting — standalone deployment.
12. Taxmann, *Revised MSME classification*: https://www.taxmann.com/post/blog/revised-msme-classification — limits under S.O. 1364(E), effective 1 April 2025.
13. Udyam Registration circular: https://udyamregistration.gov.in/docs/Circular_reverse_24102025.pdf — official classification guidance.
14. DC-MSME, *Industrial profile of Pune district*: https://dcmsme.gov.in/dips/IPS%20Pune%20New.pdf — Bhosari general-engineering and precision-tools clusters.
15. MCCIA, *Auto Cluster Development and Research Institute*: https://www.mcciapune.com/initiatives/auto-cluster/ — MSME support in Chinchwad.
16. KPMG, *Changing tides of the Pune automotive industry* (2024): https://assets.kpmg.com/content/dam/kpmg/in/pdf/2024/02/changing-tides-of-the-pune-automotive-industry.pdf — regional industry context.
17. Business Today, *What auto ancillary MSMEs are betting on* (2022): https://www.businesstoday.in/magazine/economy/story/a-new-growth-engine-what-auto-ancillary-msmes-are-betting-on-for-a-revival-334435-2022-05-20 — Chakan cluster scale (figures from 2022).

Read public material as of the research date. Vendor content can be marketing-led. Cluster and employment figures come from sources of different ages; check current figures before you use them in a sales deck. No measured savings, AI accuracy, plant coverage or adoption statistics are claimed.

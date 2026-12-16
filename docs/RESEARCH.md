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
| Planning across regions | Tenant/site model and RBAC | Site-level service performance | Only separate mock demo scopes |
| Prediction | Governed ingestion → baseline → model → human decision | Lead time, precision, false positives | Not implemented |

## 2. Definitions: prevent metric drift

- MTBF is typically operating time for repairable equipment divided by the number of qualifying failures in a defined observation window. Do not call time between two unspecified calendar events MTBF. Choose the asset cohort, failure taxonomy, observation window, and operating-hour basis first.
- MTTR can mean time to repair, recover, restore, or respond depending on the source. FactoryMitra uses **active recorded corrective repair labor hours / number of completed corrective repairs**. It is not calendar-time outage duration. Different teams must agree on the measure before benchmarking.
- Downtime cost is an estimate: event downtime hours × an asset-specific assumed hourly rate. Do not present it as verified lost sales or cash savings.
- PM rule: `runHours - lastPmHours >= intervalHours`. It is a simple meter rule and does not account for multi-counter, calendar, tolerance, or production constraints.
- Reorder rule: when `onHand <= min`, suggest `max - onHand` units. It ignores orders in transit, criticality, lot sizes, MOQ, stock reservations, and lead-time variability.
- Sensor values are deterministic textual simulations, not telemetry. Do not label them as real-time production data.

Worked example (demo seed): four corrective work orders and 32,775 combined run hours across six different machines produce a *demo cohort* MTBF of 8,193.8 hours. Three completed corrective orders with 120, 180, and 240 recorded labor minutes produce 3.0 hours MTTR. Mixing asset lifetimes and work-order ages makes this demonstrator figure unsuitable for an actual reliability report.

## 3. Landscape and positioning

IBM explains the CMMS core as maintenance work orders, preventive maintenance, equipment, parts, history and analytics. EAM is a broader asset-lifecycle discipline. Mature commercial platforms commonly include mobile, enterprise integrations, asset hierarchy, and configurable approvals. FactoryMitra's position is a *machine-shop-specific experience layer* and a focused SaaS concept, not a claim that a mock MVP can replace an installed enterprise system.

The proposed end users are technicians, shift/maintenance leaders, reliability engineers, parts stores, procurement, and plant management. Global industrial customers often have incumbent enterprise maintenance systems, so bidirectional adapters, data ownership, governance, and ERP alignment matter more than a new dashboard alone. A commercial pilot should validate incumbent-system integration and procurement eligibility before assuming direct purchase.

## 4. Industry 4.0, IoT and AI — pragmatic adoption

A reliable IoT path requires timestamped, calibrated measurements, equipment context, ingestion validation, intermittent-network handling, signal quality and alarm rationalization. Sensor thresholds can support condition monitoring; this is not automatically predictive maintenance. AI requires labeled fault histories, model governance, drift monitoring, human review, and protection against false alarms. These are *future modules* and are not implemented.

## 5. Standards and safeguards

- ISO 55000:2024 provides asset-management vocabulary, overview, and principles. It does not certify this product.
- ASD-STE100 Issue 9 is a controlled-language specification. The included HTML manual adopts short, direct procedures and consistent terms but has **not** been validated using the full STE approved word list, grammar rules, and independent review. Do not claim ASD-STE100 certification.
- Site procedures for LOTO, isolation, electrical work, mobile lifting, confined spaces and machine-specific work remain authoritative. The prototype safety checkbox is only a simulation gate, not a permit or interlock.
- A commercial SaaS needs security design (OWASP ASVS style controls), strong tenant isolation, SSO, RBAC, audit/event retention, encryption, backups, disaster recovery, data residency and legal review; none are represented as complete here.
- The word “Cummins” in this scope identifies a potential customer audience, not a partner or approval. FactoryMitra is an independent concept.

## 6. Source notes (public)

1. IBM, *What is a CMMS?*: https://www.ibm.com/think/topics/what-is-a-cmms — conceptual modules and maintenance data.
2. IBM, *CMMS implementation guide*: https://www.ibm.com/think/topics/cmms-implementation — implementation context and process change.
3. Click Maint, *Mean Time Between Failure (MTBF)*: https://www.clickmaint.com/blog/mtbf — failure and operating-time interpretation.
4. Click Maint, *Mean Time to Repair (MTTR)*: https://www.clickmaint.com/blog/mttr — repair-time metric interpretation.
5. Click Maint, *Industry 4.0*: https://www.clickmaint.com/blog/industry-4-0 — integration and connected data context.
6. Click Maint, *AI powered CMMS*: https://www.clickmaint.com/blog/ai-powered-cmms — direction of AI maintenance products; these are product claims, not independently verified outcomes.
7. ASD, *Simplified Technical English*: https://www.asd-europe.org/standards-specifications/simplified-technical-english/ and https://www.asd-ste100.org/ — controlled language and Issue 9 context.
8. ISO, *ISO 55000:2024*: https://www.iso.org/standard/83053.html — overview and principles.
9. EU Your Europe, *Online privacy and cookies*: https://europa.eu/youreurope/business/growing/digitalising/online-privacy/index_en.htm — consent design considerations.
10. Microsoft, *.NET container images*: https://learn.microsoft.com/en-us/dotnet/core/docker/container-images — runtime packaging.
11. Next.js, *Self hosting*: https://nextjs.org/docs/15/pages/guides/self-hosting — standalone deployment.

Read public material as of the research date. Vendor content can be marketing-led. No measured savings, AI accuracy, plant coverage or adoption statistics are claimed.

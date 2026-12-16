# ADR 002: SaaS vision versus demo boundary

Status: Accepted · 2026-12-16 (revised: demo shops replace global regions)

## Context
FactoryMitra is sold as SaaS to MSME machine shops in MIDC Pune. The public website must show a working product without real customer data.

## Decision
The demo workspace has exactly three synthetic machine shops: `bhosari` (default), `chakan` and `talegaon`. The request header `X-Demo-Tenant` selects one. `MockFactory.ResolveTenant` maps any unknown or empty value to `bhosari`, so a caller can never create a new data store. Each shop has its own in-memory state; a change in one shop does not change another (tested).

The header is a demo selector. It is **not** authentication and **not** tenant isolation. There is no database, login, billing, audit trail or offline sync.

## Commercialisation gates
Before a paying customer enters real data: (1) login with roles (owner, supervisor, technician, stores); (2) tenant ID from the login token, with row-level isolation in the database; (3) PostgreSQL with migrations, daily backup and restore test; (4) audit log of work-order changes; (5) TLS reverse proxy and secrets management; (6) reviewed privacy policy, terms and a data-processing agreement; (7) subscription billing with GST invoices; (8) CSV import for the machine list and opening stock.

## Consequences
The demo is safe to expose publicly: it holds no personal data, and a restart restores the seed. The domain model (`Asset`, `WorkOrder`, `Part`, `Vendor`) is already shaped for per-tenant persistence.

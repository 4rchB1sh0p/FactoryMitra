# ADR 002: SaaS vision versus demo boundary

Status: Accepted for demonstration · 2026-12-16

## Decision
Provide exactly three synthetic scopes (Americas, EMEA, APAC). A user-selected request header selects the in-memory sample dataset. This is **not multi-tenant isolation** and is **not authentication**. There is no database, access control, subscription billing, persistent log, SSO, offline sync, mobile app, production machine connectivity, real notifications, procurement execution, audit trail or compliance certification.

## Commercialization gates
Before deployment to real industrial data: (1) identity federation and RBAC, (2) identity-backed tenant/site claims, row-level isolation and penetration tests, (3) persistent database with migrations, point-in-time restore and audit logs, (4) secrets management and TLS reverse proxy, (5) privacy/data processing agreements and data-residency design, (6) integrations with existing EAM/ERP, (7) asset criticality and permitted maintenance workflows, (8) mobile offline strategy, (9) observability and incident response, (10) subscription, invoices, legal owner and public contact details. Do not put this mock service on an exposed Internet server with business data.

# ADR 001: Separate web, API, and core domain

Status: Accepted · 2026-12-16 (revised: test projects moved to `tests/`)

## Context
The user requested Next.js and a separate core class library, with low operational complexity and Unix Docker deployment.

## Decision
Use a Next.js App Router web service and a .NET 8 ASP.NET Core minimal API. Put pure record types, validation, KPI rules and deterministic mock data in `FactoryMitra.Core`, which references no web framework. The API references the core. Two xUnit test projects in `tests/` cover the core rules (`FactoryMitra.Core.Tests`) and the HTTP contract through `WebApplicationFactory` (`FactoryMitra.Api.Tests`). See ADR 008. Next.js rewrites `/backend/*` to the internal .NET service, so the browser uses one origin and no permissive CORS policy.

## Consequences
The domain can later move behind database repositories or a queue without rewriting the UI. Two containers increase deployment complexity but keep domain logic testable. Node and .NET versions must be patched together.

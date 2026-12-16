# ADR 001: Separate web, API, and core domain

Status: Accepted for demonstration · 2026-12-16

## Context
The user requested Next.js and a separate core class library, with low operational complexity and Unix Docker deployment.

## Decision
Use a Next.js App Router web service and a .NET 8 ASP.NET Core minimal API. Put pure record types, validation, KPI rules and deterministic mock data in `FactoryMitra.Core`, which references no web framework. The API references the core. A separate dependency-free C# executable tests the core. Next.js rewrites `/backend/*` to the internal .NET service, so the browser uses one origin and no permissive CORS policy.

## Consequences
The domain can later move behind database repositories or a queue without rewriting the UI. Two containers increase deployment complexity but keep domain logic testable. Node and .NET versions must be patched together.

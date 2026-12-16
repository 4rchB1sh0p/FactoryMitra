# ADR 006: Privacy, analytics, and Docker deployment

Status: Accepted for demonstration · 2026-12-16

## Decision
No advertising pixels. Persist only theme and a consent choice in localStorage. After opt-in, the browser sends a page path to a same-origin demonstration endpoint, which validates the request and discards it; **no analytics reports or persistence exist**. A legal controller, business postal address, live enquiry processor and approved analytics stack must be configured before public launch.

Docker Compose launches the Next.js standalone image and ASP.NET Core 8 service on a private service network. Only web port 3000 is published by default. Basic liveness is available at `/backend/health`; the sample Compose file does not define an orchestrator health probe. An external TLS reverse proxy is required for production. No data volume is present because all information is mock and ephemeral. Docker builds require access to package registries.

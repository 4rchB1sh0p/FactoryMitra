#!/usr/bin/env bash
# Build and test everything on a developer machine (.NET 8 SDK, Node 22+).
set -euo pipefail
cd "$(dirname "$0")/.."
echo '--- .NET: build + xUnit tests (core library and API) ---'
dotnet test FactoryMitra.sln -c Release
echo '--- Web: unit tests, type check, production build ---'
(cd apps/web && npm ci --no-audit --no-fund && npm test && npm run lint && npm run build)
echo '--- All checks passed ---'

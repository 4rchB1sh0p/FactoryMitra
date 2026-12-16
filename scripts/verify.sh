#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
echo '--- .NET core/API build and executable unit tests ---'
dotnet restore FactoryMitra.sln
dotnet build FactoryMitra.sln -c Release --no-restore
dotnet run --project backend/FactoryMitra.Tests -c Release --no-build
echo '--- Web tests and production build ---'
(cd apps/web && npm install --no-audit --no-fund && npm test && npm run lint && npm run build)
echo '--- Validation complete ---'

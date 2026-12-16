#!/usr/bin/env bash
set -euo pipefail
base="${1:-http://localhost:3000}"
echo '--- FACTORYMITRA  /  TEXTUAL DEMO ---'
echo 'HEALTH:'
curl -fsS "$base/backend/health"; echo
echo 'INITIAL KPIs:'
curl -fsS -H 'X-Demo-Tenant: americas' "$base/backend/api/snapshot" | python3 -c 'import sys,json;x=json.load(sys.stdin);print(x["mode"],x["plant"]);print(json.dumps(x["kpis"],indent=2))'
echo 'ADVANCE 15 MIN (MOCK):'
curl -fsS -X POST -H 'X-Demo-Tenant: americas' "$base/backend/api/simulate/tick" | python3 -c 'import sys,json;x=json.load(sys.stdin);print("Tick at",x["sampledAt"]);[(print(a["id"],"hours",a["runHours"],"vibration",a["vibrationMmS"])) for a in x["assets"]]'
echo '--- DEMO COMPLETE ---'

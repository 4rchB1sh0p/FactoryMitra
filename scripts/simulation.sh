#!/usr/bin/env bash
# Textual simulation of one shift in a MIDC machine shop, driven through the live API.
# Usage: scripts/simulation.sh [base-url] [shop]    shop = bhosari | chakan | talegaon
# Needs: curl, python3. Resets the selected demo shop first.
set -euo pipefail
base="${1:-http://localhost:3000}/backend"
shop="${2:-bhosari}"
H=(-fsS -H "X-Demo-Tenant: $shop" -H 'Content-Type: application/json')
py() { python3 -c "import sys,json;x=json.load(sys.stdin);$1"; }
say() { printf '\n\033[1m%s\033[0m\n' "$*"; sleep "${PAUSE:-0.6}"; }
post() { curl "${H[@]}" -X POST "$base$1" ${2:+-d "$2"}; }

curl -fsS "$base/health" >/dev/null || { echo "API not reachable at $base"; exit 1; }
post /api/simulate/reset >/dev/null
say "== FACTORYMITRA SHIFT SIMULATION · $shop · simulated data =="
curl "${H[@]}" "$base/api/snapshot" | py '
print(x["plant"], "| clock", x["sampledAt"])
print("%-9s%-32s%-13s%7s%10s" % ("ASSET", "MACHINE", "STATE", "HOURS", "VIB mm/s"))
[print("%-9s%-32s%-13s%7d%10.1f" % (a["id"], a["name"][:31], a["state"], a["runHours"], a["vibrationMmS"])) for a in x["assets"]]
k=x["kpis"]; print("\nKPIs  open WOs %d | PM due %d | low stock %d | MTTR %s h | downtime cost INR {:,.0f}".format(k["estimatedDowntimeCost"]) % (k["openOrders"], k["duePm"], k["lowStockParts"], k["mttrHours"]))'

say "08:00-09:00  Machines run. FactoryMitra samples condition every 15 minutes."
for i in 1 2 3 4; do post /api/simulate/tick | py 'a=[a for a in x["assets"] if a["id"]=="CNC-102"][0];print(x["sampledAt"][11:16], "CNC-102 vibration", a["vibrationMmS"], "mm/s, temp", a["temperatureC"], "C")'; done

say "09:05  Operator reports coolant leak on CNC-102. Supervisor raises a corrective work order."
post /api/orders '{"assetId":"CNC-102","title":"Coolant leak at pump outlet","type":"Corrective","priority":"High","assignee":"S. Kulkarni"}' | py 'print("API:", x["message"])'

say "09:10  Technician starts work from the phone."
post /api/orders/WO-108 '{"action":"start","laborMinutes":0,"laborRatePerHour":450,"partsCost":0,"safetyReviewed":false}' | py 'print("API:", x["message"])'

say "09:20  Technician issues a hydraulic seal kit from stores."
post /api/parts/SP-014/consume '{"quantity":1,"orderId":"WO-108"}' | py 'print("API:", x["message"])'

say "09:30  Technician tries to close the order without the safety review."
curl -sS -H "X-Demo-Tenant: $shop" -H 'Content-Type: application/json' -X POST "$base/api/orders/WO-108" \
  -d '{"action":"complete","note":"Seal replaced","laborMinutes":50,"laborRatePerHour":450,"partsCost":0,"safetyReviewed":false}' | py 'print("API refused:", x["message"])'

say "09:31  Safety review recorded. Order completed."
post /api/orders/WO-108 '{"action":"complete","note":"Seal replaced, leak test OK","laborMinutes":50,"laborRatePerHour":450,"partsCost":0,"safetyReviewed":true}' | py 'print("API:", x["message"])'

say "End of simulation. Updated KPIs and latest history:"
curl "${H[@]}" "$base/api/snapshot" | py '
k=x["kpis"]; print("open WOs %d | MTBF %s h | MTTR %s h | maintenance spend INR {:,.0f}".format(k["recordedMaintenanceCost"]) % (k["openOrders"], k["mtbfHours"], k["mttrHours"]))
h=x["history"][0]; print("latest event: %s %s \"%s\" %d min, INR {:,.0f}".format(h["cost"]) % (h["orderId"], h["assetId"], h["action"], h["downtimeMinutes"]))
[print("alert:", n["message"]) for n in x["notifications"]]'

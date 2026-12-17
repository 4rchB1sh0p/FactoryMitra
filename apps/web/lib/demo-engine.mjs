/**
 * Browser demo engine: a JavaScript port of FactoryMitra.Core (MaintenanceRules + MockFactory).
 * Used when the site is built without a .NET API (for example on Vercel). Keep it in step with
 * backend/FactoryMitra.Core; tests/demo-engine.test.mjs pins the same numbers as the xUnit tests.
 * State lives in the `store` passed in (localStorage in the browser, a Map in tests).
 */

export const LABOR_RATE = 450;
export const TENANTS = {
  bhosari: 'MIDC Bhosari · Precision turning & VMC shop',
  chakan: 'MIDC Chakan · Auto-component machining',
  talegaon: 'MIDC Talegaon · Fabrication & machining',
};
export const DEFAULT_TENANT = 'bhosari';
const BASE = Date.parse('2026-12-16T08:00:00+05:30');
const HOUR = 3600e3;
const DAY = 24 * HOUR;
const MIN = 60e3;
const iso = (ms) => new Date(ms).toISOString();
const round = (v, d) => Math.round(v * 10 ** d) / 10 ** d;

export const resolveTenant = (t) => {
  const key = String(t ?? '').trim().toLowerCase();
  return key in TENANTS ? key : DEFAULT_TENANT;
};

// ---- MaintenanceRules -------------------------------------------------------
export const isPmDue = (a) => a.runHours - a.lastPmHours >= a.pmEveryHours;
export const isLow = (p) => p.onHand <= p.min;
export const suggestedReorder = (p) => (isLow(p) ? Math.max(0, p.max - p.onHand) : 0);
export const laborCost = (o) => round((o.laborMinutes * o.laborRatePerHour) / 60, 2);

export function calculate(assets, orders, parts, history) {
  const corrective = orders.filter((o) => o.type.toLowerCase() === 'corrective');
  const completed = corrective.filter((o) => o.state === 'Completed');
  const runHours = assets.reduce((s, a) => s + a.runHours, 0);
  const estimatedDowntime = history.reduce((s, e) => {
    const a = assets.find((x) => x.id === e.assetId);
    return s + (a ? (a.costPerDowntimeHour * e.downtimeMinutes) / 60 : 0);
  }, 0);
  return {
    assetCount: assets.length,
    running: assets.filter((a) => a.state === 'Running').length,
    openOrders: orders.filter((o) => o.state !== 'Completed').length,
    duePm: assets.filter(isPmDue).length,
    lowStockParts: parts.filter(isLow).length,
    mtbfHours: corrective.length ? round(runHours / corrective.length, 1) : null,
    mttrHours: completed.length
      ? round(completed.reduce((s, o) => s + o.laborMinutes, 0) / 60 / completed.length, 2)
      : null,
    estimatedDowntimeCost: round(estimatedDowntime, 2),
    recordedMaintenanceCost: completed.reduce((s, o) => s + laborCost(o) + o.partsCost, 0),
  };
}

export function validateTransition(order, c) {
  if (!c?.action?.trim()) return { ok: false, message: 'Select a work-order action.' };
  if (c.laborMinutes < 0 || c.laborMinutes > 100000 || c.laborRatePerHour < 0 || c.partsCost < 0)
    return { ok: false, message: 'Labor and cost values must be non-negative and within limits.' };
  const action = c.action.toLowerCase();
  if (action === 'assign' && ['Open', 'Assigned'].includes(order.state) && c.assignee?.trim())
    return { ok: true, message: 'Assigned' };
  if (action === 'start' && order.state === 'Assigned') return { ok: true, message: 'Started' };
  if (action === 'complete' && order.state === 'InProgress' && c.safetyReviewed)
    return { ok: true, message: 'Completed' };
  if (action === 'complete' && !c.safetyReviewed)
    return { ok: false, message: 'Record the safety review before you close an order.' };
  return { ok: false, message: 'The requested transition is not allowed for this status.' };
}

// ---- MockFactory seed --------------------------------------------------------
function seed(tenant) {
  const plant = TENANTS[tenant];
  const asset = (id, name, type, cell, state, runHours, pmEveryHours, lastPmHours, costPerDowntimeHour, vibrationMmS, temperatureC) =>
    ({ id, name, type, plant, cell, state, runHours, pmEveryHours, lastPmHours, costPerDowntimeHour, vibrationMmS, temperatureC });
  const order = (id, assetId, title, type, priority, state, assignee, created, started, completedAt, laborMinutes, partsCost, note, safetyReviewed) =>
    ({ id, assetId, title, type, priority, state, assignee, createdAt: iso(created), startedAt: started == null ? null : iso(started),
       completedAt: completedAt == null ? null : iso(completedAt), laborMinutes, laborRatePerHour: LABOR_RATE, partsCost, note, safetyReviewed });
  return {
    tick: 0,
    nextOrder: 108,
    assets: [
      asset('CNC-101', 'Ace Micromatic VMC (LV 45)', 'Vertical machining centre', 'Cell A', 'Running', 4210, 500, 3800, 6000, 2.4, 47),
      asset('CNC-102', 'Jyoti DX 200 turning centre', 'CNC turning', 'Cell A', 'Warning', 3075, 250, 2800, 8000, 5.9, 69),
      asset('CNC-103', 'BFW HMC (Gaurav 500)', 'Horizontal machining centre', 'Cell B', 'Down', 6130, 500, 5500, 12000, 8.1, 79),
      asset('CNC-104', 'LMW Smarturn lathe', 'CNC turning', 'Cell B', 'Running', 2880, 500, 2500, 5000, 1.9, 42),
      asset('ROB-205', 'Robotic loading cell', 'Robotic handling', 'Cell C', 'Running', 7100, 1000, 6400, 4500, 2.2, 39),
      asset('AIR-301', 'Elgi screw compressor (22 kW)', 'Compressed air', 'Utilities', 'PlannedStop', 9380, 500, 8900, 3000, 2.8, 55),
    ],
    vendors: [
      { id: 'V-01', name: 'Deccan Industrial Supplies, Bhosari', typicalLeadDays: 3, onTimePercent: 96.4, contact: 'sales@deccan-supplies.example.invalid', agreement: 'Annual rate contract' },
      { id: 'V-02', name: 'Sahyadri Motion Parts, Chakan', typicalLeadDays: 7, onTimePercent: 91.2, contact: 'service@sahyadri-motion.example.invalid', agreement: 'AMC with 48 h response' },
    ],
    parts: [
      { id: 'SP-011', name: 'Spindle bearing set', onHand: 2, min: 3, max: 12, unitCost: 18500, vendorId: 'V-02' },
      { id: 'SP-012', name: 'Coolant filter cartridge', onHand: 18, min: 8, max: 30, unitCost: 950, vendorId: 'V-01' },
      { id: 'SP-013', name: 'Servo drive fuse', onHand: 4, min: 5, max: 20, unitCost: 1200, vendorId: 'V-02' },
      { id: 'SP-014', name: 'Hydraulic seal kit', onHand: 14, min: 6, max: 24, unitCost: 2400, vendorId: 'V-01' },
    ],
    orders: [
      order('WO-101', 'CNC-103', 'Investigate spindle vibration', 'Corrective', 'Critical', 'InProgress', 'A. Patil', BASE - 5 * HOUR, BASE - 4 * HOUR, null, 0, 0, 'Inspect and isolate the equipment.', false),
      order('WO-102', 'CNC-102', 'Check X-axis backlash', 'Inspection', 'High', 'Assigned', 'S. Kulkarni', BASE - 3 * HOUR, null, null, 0, 0, 'Record the dial-gauge reading.', false),
      order('WO-103', 'CNC-101', 'Lubrication and coolant check', 'Preventive', 'Medium', 'Open', '', BASE - 2 * HOUR, null, null, 0, 0, 'PM task generated by run-hour rule.', false),
      order('WO-104', 'AIR-301', 'Service compressor air filter', 'Preventive', 'Medium', 'Assigned', 'R. Jadhav', BASE - 7 * HOUR, null, null, 0, 0, 'Verify isolation.', false),
      order('WO-105', 'CNC-104', 'Replace worn chuck jaws', 'Corrective', 'Low', 'Completed', 'M. Shaikh', BASE - 3 * DAY, BASE - 3 * DAY + HOUR, BASE - 3 * DAY + 3 * HOUR, 120, 3200, 'Completed under controlled stop.', true),
      order('WO-106', 'CNC-102', 'Coolant pump repair', 'Corrective', 'High', 'Completed', 'S. Kulkarni', BASE - 8 * DAY, BASE - 8 * DAY + 2 * HOUR, BASE - 8 * DAY + 5 * HOUR, 180, 2800, 'Pump restored.', true),
      order('WO-107', 'CNC-103', 'Emergency spindle inspection', 'Corrective', 'Critical', 'Completed', 'A. Patil', BASE - 15 * DAY, BASE - 15 * DAY + HOUR, BASE - 15 * DAY + 5 * HOUR, 240, 0, 'Historical sample event.', true),
    ],
    history: [
      { id: 'EV-1', assetId: 'CNC-104', orderId: 'WO-105', action: 'Chuck replacement', at: iso(BASE - 3 * DAY), downtimeMinutes: 120, cost: 4100 },
      { id: 'EV-2', assetId: 'CNC-102', orderId: 'WO-106', action: 'Pump repair', at: iso(BASE - 8 * DAY), downtimeMinutes: 180, cost: 4150 },
      { id: 'EV-3', assetId: 'CNC-103', orderId: 'WO-107', action: 'Spindle inspection', at: iso(BASE - 15 * DAY), downtimeMinutes: 240, cost: 1800 },
    ],
  };
}

const PRIORITIES = ['Low', 'Medium', 'High', 'Critical'];
const TYPES = ['Preventive', 'Corrective', 'Inspection'];

/** @param {{ getItem(k: string): string | null, setItem(k: string, v: string): void }} store */
export function createEngine(store) {
  const key = (t) => `fm-demo-v1-${t}`;
  const load = (t) => {
    try {
      const raw = store.getItem(key(t));
      if (raw) return JSON.parse(raw);
    } catch {
      /* corrupt or unavailable storage: fall back to seed */
    }
    return seed(t);
  };
  const save = (t, d) => {
    try {
      store.setItem(key(t), JSON.stringify(d));
    } catch {
      /* storage full or blocked: keep working in memory for this call */
    }
  };
  const now = (d) => BASE + d.tick * 15 * MIN;

  function read(tenant) {
    const t = resolveTenant(tenant);
    const d = load(t);
    const notifications = [
      ...d.assets.filter(isPmDue).map((a) => ({ id: `PM-${a.id}`, level: 'warning', message: `Preventive service is due for ${a.id}.`, assetId: a.id })),
      ...d.parts.filter(isLow).map((p) => ({ id: `ST-${p.id}`, level: 'critical', message: `${p.name}: reorder ${suggestedReorder(p)} units.`, assetId: '' })),
      ...d.assets.filter((a) => a.state === 'Down').map((a) => ({ id: `DN-${a.id}`, level: 'critical', message: `${a.id} is down. Review the open work order.`, assetId: a.id })),
    ];
    return {
      tenant: t,
      plant: d.assets[0].plant,
      mode: 'SIMULATED · IN YOUR BROWSER',
      sampledAt: iso(now(d)),
      assets: d.assets,
      orders: d.orders,
      parts: d.parts,
      vendors: d.vendors,
      history: d.history,
      notifications,
      kpis: calculate(d.assets, d.orders, d.parts, d.history),
    };
  }

  function tick(tenant) {
    const t = resolveTenant(tenant);
    const d = load(t);
    d.tick++;
    d.assets = d.assets.map((a, i) => ({
      ...a,
      runHours: a.runHours + (a.state === 'Running' && d.tick % 4 === 0 ? 1 : 0),
      vibrationMmS: round(Math.max(0.2, a.vibrationMmS + Math.sin(d.tick + i) * 0.3), 1),
      temperatureC: round(a.temperatureC + Math.cos(d.tick + i) * 0.5, 1),
    }));
    save(t, d);
    return read(t);
  }

  function reset(tenant) {
    const t = resolveTenant(tenant);
    save(t, seed(t));
    return read(t);
  }

  function create(tenant, input) {
    const t = resolveTenant(tenant);
    const d = load(t);
    if (!input) return { ok: false, message: 'Enter a work order.' };
    if (!d.assets.some((a) => a.id === input.assetId)) return { ok: false, message: 'Select an available asset.' };
    const title = String(input.title ?? '');
    if (!title.trim() || title.length > 140) return { ok: false, message: 'Enter a title of 1 to 140 characters.' };
    if (!TYPES.includes(input.type)) return { ok: false, message: 'Select a valid work type.' };
    if (!PRIORITIES.includes(input.priority)) return { ok: false, message: 'Select a valid priority.' };
    const assignee = String(input.assignee ?? '');
    if (assignee.length > 120) return { ok: false, message: 'Technician name is too long.' };
    const id = `WO-${d.nextOrder++}`;
    d.orders.unshift({
      id, assetId: input.assetId, title: title.trim(), type: input.type, priority: input.priority,
      state: assignee.trim() ? 'Assigned' : 'Open', assignee: assignee.trim(), createdAt: iso(now(d)),
      startedAt: null, completedAt: null, laborMinutes: 0, laborRatePerHour: LABOR_RATE, partsCost: 0, note: '', safetyReviewed: false,
    });
    save(t, d);
    return { ok: true, message: `Created ${id}.` };
  }

  function update(tenant, id, c) {
    const t = resolveTenant(tenant);
    const d = load(t);
    if (!c) return { ok: false, message: 'Enter a work-order update.' };
    const i = d.orders.findIndex((o) => o.id === id);
    if (i < 0) return { ok: false, message: 'Work order not found.' };
    const old = d.orders[i];
    const valid = validateTransition(old, c);
    if (!valid.ok) return valid;
    const at = iso(now(d));
    const action = c.action.toLowerCase();
    const next =
      action === 'assign' ? { ...old, state: 'Assigned', assignee: c.assignee.trim() }
      : action === 'start' ? { ...old, state: 'InProgress', startedAt: at }
      : { ...old, state: 'Completed', completedAt: at, laborMinutes: c.laborMinutes, laborRatePerHour: c.laborRatePerHour,
          partsCost: old.partsCost + c.partsCost, safetyReviewed: true, note: c.note ?? '' };
    d.orders[i] = next;
    if (next.state === 'Completed') {
      d.history.unshift({ id: `EV-${d.history.length + 1}`, assetId: old.assetId, orderId: id, action: next.title, at,
        downtimeMinutes: Math.max(0, c.laborMinutes), cost: laborCost(next) + next.partsCost });
      if (next.type === 'Preventive') {
        const ai = d.assets.findIndex((a) => a.id === old.assetId);
        d.assets[ai] = { ...d.assets[ai], lastPmHours: d.assets[ai].runHours, state: 'Running' };
      }
    }
    save(t, d);
    return valid;
  }

  function consume(tenant, partId, input) {
    const t = resolveTenant(tenant);
    const d = load(t);
    if (!input) return { ok: false, message: 'Enter a parts transaction.' };
    const pi = d.parts.findIndex((p) => p.id === partId);
    if (pi < 0) return { ok: false, message: 'Spare part not found.' };
    if (!(input.quantity > 0)) return { ok: false, message: 'Quantity must be positive.' };
    if (!input.orderId?.trim()) return { ok: false, message: 'Select an active work order.' };
    if (input.quantity > d.parts[pi].onHand) return { ok: false, message: 'Insufficient stock.' };
    const oi = d.orders.findIndex((o) => o.id === input.orderId);
    if (oi < 0 || d.orders[oi].state === 'Completed') return { ok: false, message: 'Select an active work order.' };
    const part = d.parts[pi];
    d.parts[pi] = { ...part, onHand: part.onHand - input.quantity };
    d.orders[oi] = { ...d.orders[oi], partsCost: d.orders[oi].partsCost + input.quantity * part.unitCost };
    save(t, d);
    return { ok: true, message: `Issued ${input.quantity} × ${part.name} to ${input.orderId}.` };
  }

  /** Same routes and status codes as FactoryMitra.Api. Returns { status, body }. */
  function handle(path, tenant, method = 'GET', payload) {
    const ok = (body) => ({ status: 200, body });
    const cmd = (r) => ({ status: r.ok ? 200 : 400, body: r });
    if (method === 'GET' && path === '/health') return ok({ status: 'ok', mode: 'browser' });
    if (method === 'GET' && path === '/api/snapshot') return ok(read(tenant));
    if (method === 'POST' && path === '/api/simulate/tick') return ok(tick(tenant));
    if (method === 'POST' && path === '/api/simulate/reset') return ok(reset(tenant));
    if (method === 'POST' && path === '/api/orders') return cmd(create(tenant, payload));
    let m;
    if (method === 'POST' && (m = path.match(/^\/api\/orders\/([^/]+)$/))) return cmd(update(tenant, decodeURIComponent(m[1]), payload));
    if (method === 'POST' && (m = path.match(/^\/api\/parts\/([^/]+)\/consume$/))) return cmd(consume(tenant, decodeURIComponent(m[1]), payload));
    return { status: 404, body: { message: 'Not found.' } };
  }

  return { read, tick, reset, create, update, consume, handle };
}

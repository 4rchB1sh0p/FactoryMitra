// Parity tests: the browser demo engine must give the same numbers as FactoryMitra.Core (xUnit MockFactoryTests).
import test from 'node:test';
import assert from 'node:assert/strict';
import { createEngine, resolveTenant } from '../lib/demo-engine.mjs';

const memoryStore = () => { const m = new Map(); return { getItem: (k) => m.get(k) ?? null, setItem: (k, v) => void m.set(k, v) }; };
const Shop = 'bhosari';

test('seed KPIs match the .NET hand calculation', () => {
  const s = createEngine(memoryStore()).read(Shop);
  assert.equal(s.assets.length, 6);
  assert.equal(s.kpis.mtbfHours, 8193.8);
  assert.equal(s.kpis.mttrHours, 3);
  assert.equal(s.kpis.estimatedDowntimeCost, 82000);
  assert.equal(s.kpis.duePm, 2);
  assert.equal(s.kpis.lowStockParts, 2);
  assert.equal(s.kpis.running, 3);
  assert.equal(s.kpis.openOrders, 4);
  assert.ok(s.notifications.some((n) => n.id === 'DN-CNC-103'));
});

test('unknown tenants fall back to Bhosari', () => {
  assert.equal(resolveTenant('chakan'), 'chakan');
  assert.equal(resolveTenant(' TALEGAON '), 'talegaon');
  assert.equal(resolveTenant('nowhere'), 'bhosari');
  assert.equal(resolveTenant(undefined), 'bhosari');
});

test('rejects unknown asset and empty title', () => {
  const e = createEngine(memoryStore());
  assert.equal(e.create(Shop, { assetId: 'NOPE', title: 'Broken', type: 'Corrective', priority: 'High', assignee: '' }).ok, false);
  assert.equal(e.create(Shop, { assetId: 'CNC-101', title: ' ', type: 'Corrective', priority: 'High', assignee: '' }).ok, false);
});

test('full work-order lifecycle updates history, cost and PM meter', () => {
  const e = createEngine(memoryStore());
  assert.deepEqual(e.create(Shop, { assetId: 'CNC-101', title: 'Check lubrication', type: 'Preventive', priority: 'Medium', assignee: 'T. Deshmukh' }), { ok: true, message: 'Created WO-108.' });
  assert.equal(e.update(Shop, 'WO-108', { action: 'complete', note: '', laborMinutes: 20, laborRatePerHour: 450, partsCost: 0, safetyReviewed: true }).ok, false);
  assert.equal(e.update(Shop, 'WO-108', { action: 'start', laborMinutes: 0, laborRatePerHour: 450, partsCost: 0, safetyReviewed: false }).ok, true);
  assert.equal(e.consume(Shop, 'SP-012', { quantity: 2, orderId: 'WO-108' }).ok, true);
  assert.equal(e.update(Shop, 'WO-108', { action: 'complete', note: '', laborMinutes: 45, laborRatePerHour: 450, partsCost: 0, safetyReviewed: false }).message, 'Record the safety review before you close an order.');
  assert.equal(e.update(Shop, 'WO-108', { action: 'complete', note: 'done', laborMinutes: 45, laborRatePerHour: 450, partsCost: 0, safetyReviewed: true }).ok, true);
  const s = e.read(Shop);
  const order = s.orders.find((o) => o.id === 'WO-108');
  assert.equal(order.state, 'Completed');
  assert.equal(order.partsCost, 1900);
  assert.equal(s.history.length, 4);
  assert.equal(s.history[0].cost, 337.5 + 1900);
  assert.equal(s.assets.find((a) => a.id === 'CNC-101').lastPmHours, 4210);
  assert.equal(s.parts.find((p) => p.id === 'SP-012').onHand, 16);
});

test('parts cannot go negative or go to closed orders', () => {
  const e = createEngine(memoryStore());
  assert.equal(e.consume(Shop, 'SP-012', { quantity: 999, orderId: 'WO-101' }).message, 'Insufficient stock.');
  assert.equal(e.consume(Shop, 'SP-012', { quantity: 0, orderId: 'WO-101' }).ok, false);
  assert.equal(e.consume(Shop, 'SP-012', { quantity: 1, orderId: 'WO-105' }).ok, false);
});

test('state persists in the store, per tenant, and reset restores the seed', () => {
  const store = memoryStore();
  createEngine(store).tick(Shop);
  createEngine(store).create(Shop, { assetId: 'CNC-102', title: 'Check', type: 'Inspection', priority: 'Low', assignee: '' });
  const again = createEngine(store);
  assert.equal(again.read(Shop).orders[0].id, 'WO-108');
  assert.equal(again.read('chakan').orders.length, 7);
  assert.equal(again.reset(Shop).orders.length, 7);
});

test('handle() mirrors the API routes and status codes', () => {
  const e = createEngine(memoryStore());
  assert.equal(e.handle('/api/snapshot', Shop).status, 200);
  assert.equal(e.handle('/api/simulate/tick', Shop, 'POST').body.sampledAt, '2026-12-16T02:45:00.000Z');
  assert.equal(e.handle('/api/orders', Shop, 'POST', { assetId: 'X' }).status, 400);
  assert.equal(e.handle('/api/orders/WO-102', Shop, 'POST', { action: 'start', laborMinutes: 0, laborRatePerHour: 450, partsCost: 0 }).status, 200);
  assert.equal(e.handle('/api/nope', Shop).status, 404);
});

test('corrupt storage falls back to the seed', () => {
  const store = memoryStore();
  store.setItem('fm-demo-v1-bhosari', '{not json');
  assert.equal(createEngine(store).read(Shop).orders.length, 7);
});

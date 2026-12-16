import test from 'node:test';
import assert from 'node:assert/strict';
import { dueForPm, reorderToMax, mtbf, mttr, laborCost } from '../lib/metrics.mjs';
test('PM threshold is inclusive', () => {
  assert.equal(dueForPm({ runHours: 500, lastPmHours: 250, pmEveryHours: 250 }), true);
  assert.equal(dueForPm({ runHours: 499, lastPmHours: 250, pmEveryHours: 250 }), false);
});
test('minimum stock triggers reorder to max', () => {
  assert.equal(reorderToMax({ onHand: 3, min: 3, max: 12 }), 9);
  assert.equal(reorderToMax({ onHand: 4, min: 3, max: 12 }), 0);
});
test('zero denominator means KPI unknown', () => {
  assert.equal(mtbf(100, 0), null);
  assert.equal(mttr(120, 0), null);
});
test('KPI math uses hours', () => {
  assert.equal(mtbf(1000, 4), 250);
  assert.equal(mttr(540, 3), 3);
  assert.equal(laborCost(45, 65), 48.75);
});

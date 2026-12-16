import test from 'node:test';
import assert from 'node:assert/strict';
import { isTrackablePath, record, summary, resetForTests } from '../lib/analytics.mjs';

test('accepts site paths, rejects junk and API paths', () => {
  assert.equal(isTrackablePath('/features'), true);
  assert.equal(isTrackablePath('/'), true);
  assert.equal(isTrackablePath('features'), false);
  assert.equal(isTrackablePath('/api/contact'), false);
  assert.equal(isTrackablePath('/<script>'), false);
  assert.equal(isTrackablePath(42), false);
});

test('counts views per path, most viewed first', () => {
  resetForTests();
  record('/');
  record('/app');
  record('/app');
  record('bad');
  assert.deepEqual(summary(), { total: 3, pages: [{ path: '/app', views: 2 }, { path: '/', views: 1 }] });
});

// UI smoke test + README screenshots against a running stack (docker compose up -d).
// Run from apps/web:  npm install --no-save playwright && npx playwright install chromium
//                     SITE_URL=http://localhost:3000 node scripts/screenshots.mjs
// Fails (exit 1) on a page error, an HTTP 5xx response, a workspace error banner, or if the work-order flow does not reach "Completed".
import { chromium } from 'playwright';
import { mkdir } from 'node:fs/promises';

const base = process.env.SITE_URL || 'http://localhost:3000';
const out = new URL('../../../docs/images/', import.meta.url).pathname;
await mkdir(out, { recursive: true });
const browser = await chromium.launch();
const errors = [];

async function page({ width = 1440, height = 900, theme = 'day' } = {}) {
  const ctx = await browser.newContext({ viewport: { width, height } });
  await ctx.addInitScript((t) => {
    localStorage.setItem('fm-consent', 'rejected');
    localStorage.setItem('factorymitra-theme', t);
  }, theme);
  const p = await ctx.newPage();
  p.on('pageerror', (e) => errors.push(`${p.url()}: ${e.message}`));
  p.on('response', (r) => { if (r.status() >= 500) errors.push(`${r.url()}: HTTP ${r.status()}`); });
  p.on('dialog', (d) => d.accept()); // confirm "Reset this demo site?"
  return p;
}
// JPEG at quality 78 keeps each screenshot small enough for the README.
const shot = (p, name, opts = {}) => p.screenshot({ path: `${out}${name}.jpg`, type: 'jpeg', quality: 78, ...opts });

let p = await page();
await p.goto(base, { waitUntil: 'networkidle' });
await shot(p, 'home-day');
await p.addStyleTag({ content: '.site-header{position:static!important}' }); // keep it out of the element shot
await p.locator('#interaction-lab').scrollIntoViewIfNeeded();
await p.waitForTimeout(600);
await p.locator('.effects-grid').screenshot({ path: `${out}interaction-lab.jpg`, type: 'jpeg', quality: 78 });
await p.goto(`${base}/features#pricing`, { waitUntil: 'networkidle' });
await shot(p, 'pricing');
await p.goto(`${base}/contact`, { waitUntil: 'networkidle' });
await p.getByRole('button', { name: /Request my demo/ }).click();
await shot(p, 'contact-errors');
await p.goto(`${base}/missing-page`, { waitUntil: 'networkidle' });
await shot(p, 'not-found');

// Work-order lifecycle in the demo workspace.
await p.goto(`${base}/app`, { waitUntil: 'networkidle' });
await p.getByText('Namaste, plant team').waitFor();
// Works in both modes: the .NET API behind /backend (Docker) or the browser demo engine (Vercel).
await p.getByRole('button', { name: 'Reset demo data' }).click();
await p.getByText('Simulation updated.').waitFor();
if (await p.locator('.app-error').count()) errors.push(`${p.url()}: workspace shows an error banner`);
await p.waitForTimeout(400);
await shot(p, 'workspace-overview');
await p.getByRole('button', { name: /Create work order/ }).first().click();
await p.getByPlaceholder('e.g. Inspect spindle bearing').fill('Check way-lube level');
await p.getByPlaceholder('Name').fill('R. Jadhav');
await p.getByRole('button', { name: /Create order/ }).click();
await p.getByText('Created WO-108.').waitFor();
await p.getByRole('button', { name: /^Work orders/ }).click();
await p.getByRole('row', { name: /WO-108/ }).getByRole('button', { name: /Manage/ }).click();
await p.getByRole('button', { name: /Start work/ }).click();
await p.getByRole('row', { name: /WO-108.*In progress/ }).waitFor();
await p.getByRole('row', { name: /WO-108/ }).getByRole('button', { name: /Manage/ }).click();
await p.getByRole('checkbox').check();
await shot(p, 'work-order-complete');
await p.getByRole('button', { name: /Complete & record/ }).click();
await p.getByRole('row', { name: /WO-108.*Completed/ }).waitFor();
await p.getByRole('button', { name: /^Analytics/ }).click();
await p.waitForTimeout(400);
await shot(p, 'workspace-analytics');

p = await page({ theme: 'night' });
await p.goto(base, { waitUntil: 'networkidle' });
await shot(p, 'home-night');
await p.goto(`${base}/app`, { waitUntil: 'networkidle' });
await p.getByText('Namaste, plant team').waitFor();
await shot(p, 'workspace-night');

p = await page({ width: 390, height: 844 });
await p.goto(base, { waitUntil: 'networkidle' });
await shot(p, 'mobile-home');
await p.goto(`${base}/app`, { waitUntil: 'networkidle' });
await p.getByText('Namaste, plant team').waitFor();
await shot(p, 'mobile-workspace');

await browser.close();
if (errors.length) {
  console.error('Page errors:\n' + errors.join('\n'));
  process.exit(1);
}
console.log(`Smoke test passed. Screenshots saved to ${out}`);

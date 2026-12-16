// Run after: npm install -D playwright; npx playwright install chromium
// Run from apps/web: node scripts/capture-screenshots.mjs
import { chromium } from 'playwright';
import { mkdir } from 'node:fs/promises';
const out = new URL('../../../../docs/images/', import.meta.url).pathname;
await mkdir(out, { recursive: true });
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
await page.goto(process.env.SITE_URL || 'http://localhost:3000', { waitUntil: 'networkidle' });
await page.evaluate(() => localStorage.setItem('fm-consent', 'rejected'));
await page.reload({ waitUntil: 'networkidle' });
await page.screenshot({ path: out + 'homepage-desktop.png', fullPage: true });
await page.goto((process.env.SITE_URL || 'http://localhost:3000') + '/app', { waitUntil: 'networkidle' });
await page.getByText('Good morning, operator.').waitFor({ timeout: 15000 });
await page.screenshot({ path: out + 'workspace-desktop.png', fullPage: true });
await page.setViewportSize({ width: 390, height: 844 });
await page.goto(process.env.SITE_URL || 'http://localhost:3000', { waitUntil: 'networkidle' });
await page.screenshot({ path: out + 'homepage-mobile.png', fullPage: true });
await browser.close();
console.log('Screenshots saved to docs/images');

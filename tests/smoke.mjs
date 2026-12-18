// Prueba de humo: arranca la app en un Chrome sin cabeza, crea un usuario y pasa por todas las pantallas.
// Si algo lanza un error, falla. Uso: node tests/smoke.mjs   (desde la raíz del repo)
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const root = process.cwd();
for (const f of ['app.js', 'character.js', 'scene.js', 'config.js', 'sw.js']) execFileSync(process.execPath, ['--check', f], { stdio: 'inherit' });

const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.jpg': 'image/jpeg', '.json': 'application/json', '.webmanifest': 'application/manifest+json' };
const server = createServer(async (req, res) => {
  const path = normalize(decodeURIComponent(req.url.split('?')[0])).replace(/^([/\\])+/, '') || 'index.html';
  try { const body = await readFile(join(root, path)); res.writeHead(200, { 'content-type': TYPES[extname(path)] || 'application/octet-stream' }); res.end(body); }
  catch { res.writeHead(404); res.end(); }
}).listen(0);
const url = `http://localhost:${server.address().port}/`;

const opts = process.env.CHROME ? { executablePath: process.env.CHROME } : {};
const browser = await chromium.launch(opts);
const page = await (await browser.newContext({ viewport: { width: 390, height: 900 }, serviceWorkers: 'block' })).newPage();
const errors = [];
page.on('pageerror', e => errors.push(e.message));
await page.route('**/supabase.js', r => r.fulfill({ body: '', contentType: 'text/javascript' }));
await page.route('**/fonts.googleapis.com/**', r => r.fulfill({ body: '', contentType: 'text/css' }));
await page.goto(url);
await page.waitForTimeout(600);
if (await page.locator('[data-form=onboard] [name=n]').count()) {
  await page.fill('[data-form=onboard] [name=n]', 'Prueba');
  await page.press('[data-form=onboard] [name=n]', 'Enter');
  await page.waitForTimeout(800);
}
const ids = await page.$$eval('.nav button[data-id]', bs => bs.map(b => b.dataset.id));
for (const id of ids) {
  await page.click(`.nav button[data-id="${id}"]`);
  await page.waitForTimeout(250);
  const edit = page.locator('[data-act=toggleEditing]').first();
  if (await edit.count()) { await edit.click(); await page.waitForTimeout(150); await edit.click(); await page.waitForTimeout(150); }
}
const text = await page.locator('#app').innerText();
await browser.close(); server.close();
if (!ids.length || text.trim().length < 50) errors.push('La app no ha pintado nada');
if (errors.length) { console.error('FALLA:\n' + errors.join('\n')); process.exit(1); }
console.log(`OK: ${ids.length} pantallas sin errores`);

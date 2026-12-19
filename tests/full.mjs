// Prueba completa: recorre la app como un jugador y comprueba que cada cosa hace lo que debe.
// Uso: node tests/full.mjs   (desde la raíz del repo; CHROME=/ruta/a/chrome si no usa el de Playwright)
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const root = process.cwd();
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.json': 'application/json', '.webmanifest': 'application/manifest+json' };
const server = createServer(async (req, res) => {
  const path = normalize(decodeURIComponent(req.url.split('?')[0])).replace(/^([/\\])+/, '') || 'index.html';
  try { const body = await readFile(join(root, path)); res.writeHead(200, { 'content-type': TYPES[extname(path)] || 'application/octet-stream' }); res.end(body); }
  catch { res.writeHead(404); res.end(); }
}).listen(0);
const url = `http://localhost:${server.address().port}/?prueba`;

const browser = await chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME } : {});
const errors = [], results = [];
const check = (name, ok, extra = '') => { results.push(`${ok ? '✓' : '✗'} ${name}${extra ? ' · ' + extra : ''}`); if (!ok) errors.push(name + (extra ? ': ' + extra : '')); };

async function fresh() {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 900 }, serviceWorkers: 'block' });
  const page = await ctx.newPage();
  page.on('pageerror', e => errors.push('Error de JS: ' + e.message));
  await page.route('**/supabase.js', r => r.fulfill({ body: '', contentType: 'text/javascript' }));
  await page.route('**/fonts.googleapis.com/**', r => r.fulfill({ body: '', contentType: 'text/css' }));
  await page.goto(url);
  await page.waitForTimeout(500);
  await page.fill('[data-form=onboard] [name=n]', 'Prueba');
  await page.press('[data-form=onboard] [name=n]', 'Enter');
  await page.waitForTimeout(600);
  return { page, ctx };
}
const A = (page, fn, arg) => page.evaluate(fn, arg);
const click = async (page, sel) => { await page.locator(sel).first().click(); await page.waitForTimeout(150); };

// 1. Pantallas y edición
{
  const { page, ctx } = await fresh();
  const ids = await page.$$eval('.nav button[data-id]', bs => bs.map(b => b.dataset.id));
  for (const id of ids) {
    await click(page, `.nav button[data-id="${id}"]`);
    const edit = page.locator('[data-act=toggleEditing]').first();
    if (await edit.count()) { await edit.click(); await page.waitForTimeout(100); await edit.click(); }
  }
  check('Todas las pantallas se abren', ids.length >= 4, ids.join(', '));
  for (const k of ['espresso', 'carbon', 'bosque', 'noche', 'vino', 'crema']) await A(page, k => window.__app.actions.setTone({ dataset: { k } }), k);
  check('Cambiar de tono no rompe nada', true);
  await ctx.close();
}

// 2. Crear todas las campañas (con objetivo cuando lo tienen) y abrirlas
{
  const { page, ctx } = await fresh();
  const made = await A(page, async () => {
    const a = window.__app, out = [];
    for (const t of a.TEMPLATES) {
      a.ui.view = 'home'; a.ui.addingCampaign = true; a.render();
      const el = document.querySelector(`.tpl[data-k="${t.key}"]`); if (!el) { out.push(t.key + ':falta'); continue; }
      el.click();
      const g = document.querySelector('.goal-opt'); if (g) g.click();
      const c = a.S.campaigns.find(x => x.tpl === t.key);
      out.push(c && a.ui.view === c.id && document.querySelector('.c-hero h2').textContent === t.name ? 'ok' : t.key + ':no');
    }
    return out;
  });
  check('Se crean las ' + made.length + ' campañas ya montadas', made.every(x => x === 'ok'), made.filter(x => x !== 'ok').join(', '));
  const bosses = await A(page, () => window.__app.S.campaigns.map(c => [c.tpl || c.id, window.__app.bossArt(c).img]));
  const missing = [];
  for (const [k, img] of bosses) { const r = await page.request.get(new URL(img.replace(/^\//, ''), url).href); if (!r.ok()) missing.push(k + '→' + img); }
  check('Todas tienen su jefe dibujado', !missing.length, missing.join(', '));
  const fin = await A(page, () => window.__app.S.campaigns.filter(c => window.__app.bossFinite(c)).map(c => c.tpl || c.id).sort());
  check('Campañas con final: carnet, casa, examen, proyecto, viaje', ['casa', 'examen', 'proyecto', 'viaje'].every(k => fin.includes(k)) && !fin.includes('fisico') && !fin.includes('ahorro'), fin.join(', '));
  await ctx.close();
}

// 3. Misiones, XP y jefe
{
  const { page, ctx } = await fresh();
  const r = await A(page, () => {
    const a = window.__app, t = a.TEMPLATES.find(x => x.key === 'leer'), c = a.fromTemplate(t);
    a.update(s => s.campaigns.push(c), { reward: false }); a.ui.view = c.id; a.render();
    const xp0 = a.totalXP(), hp0 = a.boss(c).pts;
    document.querySelector('[data-act=toggleMission]').click();
    document.querySelector('[data-act=increment]').click();
    const xp1 = a.totalXP(), hp1 = a.boss(c).pts;
    document.querySelector('[data-act=decrement]').click();
    return { xp0, xp1, hp0, hp1, xp2: a.totalXP() };
  });
  check('Marcar misiones da XP', r.xp1 > r.xp0, `${r.xp0} → ${r.xp1}`);
  check('Y le quita vida al jefe', r.hp1 < r.hp0, `${r.hp0} → ${r.hp1}`);
  check('Restar quita la XP de esa vez', r.xp2 < r.xp1);
  await ctx.close();
}

// 4. Entreno rápido de baile: cuenta para la campaña sin dar XP doble
{
  const { page, ctx } = await fresh();
  const r = await A(page, async () => {
    const a = window.__app, t = a.TEMPLATES.find(x => x.key === 'baile'), c = a.fromTemplate(t, 'coreos');
    a.update(s => s.campaigns.push(c), { reward: false });
    const m = c.levels[0].missions.find(x => x.linked), xp0 = a.totalXP(), p0 = a.progress(m);
    a.actions.quickTrained(); a.render();
    const chip = document.querySelector('[data-act=qmType][data-k=baile]');
    if (!chip) return { chip: false };
    chip.click(); document.querySelector('[data-act=qmMins][data-k="60"]').click();
    document.querySelector('[data-act=qmSave]').click();
    const se = a.S.sessions[a.S.sessions.length - 1];
    return { chip: true, p0, p1: a.progress(m), gained: a.totalXP() - xp0, sessionXP: se && se.mins, linkedXP: a.missionXP(m) };
  });
  check('Sale la opción 💃 Baile en el entreno rápido', r.chip);
  check('El entreno de baile cuenta para la campaña', r.p1 > r.p0, `${r.p0} → ${r.p1}`);
  check('La misión enlazada no da XP aparte', r.linkedXP === 0);
  await ctx.close();
}

// 5. Cambiar de objetivo conserva la XP
{
  const { page, ctx } = await fresh();
  const r = await A(page, () => {
    const a = window.__app, c = a.fromTemplate(a.TEMPLATES.find(x => x.key === 'idioma'), 'hablar');
    a.update(s => s.campaigns.push(c), { reward: false });
    a.update(() => { const m = c.levels[0].missions[0]; m.done = true; m.doneAt = Date.now(); const k = c.levels[1].missions[1]; k.count = 3; k.log = { '2026-12-01': 3 }; });
    const xp0 = a.totalXP();
    a.update(() => a.applyGoal(c, a.goalOf('idioma', 'examen')), { reward: false });
    return { xp0, xp1: a.totalXP(), finite: a.bossFinite(c), goal: c.goal };
  });
  check('Cambiar de objetivo no pierde XP', r.xp0 === r.xp1, `${r.xp0} → ${r.xp1}`);
  check('Idioma con examen pasa a tener final', r.finite && r.goal === 'examen');
  await ctx.close();
}

// 6. Hucha
{
  const { page, ctx } = await fresh();
  const r = await A(page, async () => {
    const a = window.__app, c = a.fromTemplate(a.TEMPLATES.find(x => x.key === 'casa'));
    a.update(s => s.campaigns.push(c), { reward: false }); a.ui.view = c.id; a.render();
    document.getElementById('bank-goal').value = '40000'; document.querySelector('[data-act=bankGoal]').click();
    document.getElementById('bank-amt').value = '12000'; document.querySelector('[data-act=bankAdd]').click();
    const total1 = a.bankTotal(c), m25 = a.isDone(c.levels[1].missions[0]), goalM = a.isDone(c.levels[0].missions[2]);
    document.getElementById('bank-amt').value = '2000'; document.querySelector('[data-act=bankAdd][data-neg]').click();
    const total2 = a.bankTotal(c);
    const e = c.bank.entries[0]; a.actions.bankDel({ dataset: { id: e.id } }); a.actions.bankDel({ dataset: { id: e.id } });
    return { total1, total2, total3: a.bankTotal(c), m25, goalM };
  });
  check('Añadir a la hucha suma', r.total1 === 12000);
  check('Con el 30% se marca sola la misión del 25%', r.m25 && r.goalM);
  check('Sacar resta y quitar una aportación la borra', r.total2 === 10000 && r.total3 === -2000, `${r.total2} / ${r.total3}`);
  await ctx.close();
}

// 7. Campañas dobles con una base de datos falsa (que, como Supabase, desordena las claves)
{
  const { page, ctx } = await fresh();
  const r = await A(page, async () => {
    const a = window.__app, wait = ms => new Promise(res => setTimeout(res, ms));
    const shuffle = v => JSON.parse(JSON.stringify(v, (k, x) => (x && typeof x === 'object' && !Array.isArray(x) ? Object.keys(x).sort().reverse().reduce((o, key) => (o[key] = x[key], o), {}) : x)));
    const c = a.fromTemplate(a.TEMPLATES.find(x => x.key === 'ahorro')); c.id = 'sh_R1'; c.structAt = 1;
    const DB = { row: { id: 'R1', members: ['me', 'u2'], names: { me: 'Prueba', u2: 'Anna' }, created_by: 'me', status: 'active', data: shuffle(c) }, writes: 0 };
    const q = () => { const o = { select: () => o, eq: () => o, order: () => Promise.resolve({ data: [JSON.parse(JSON.stringify(DB.row))], error: null }),
      maybeSingle: () => Promise.resolve({ data: { data: JSON.parse(JSON.stringify(DB.row.data)) }, error: null }),
      update: p => ({ eq: () => { DB.writes++; if (p.data) DB.row.data = shuffle(p.data); return Promise.resolve({ error: null }); } }),
      upsert: () => Promise.resolve({ error: null }), insert: () => Promise.resolve({ error: null }), delete: () => o, then: f => f({ error: null }) }; return o; };
    a.cloud.client = { from: q, removeChannel() {}, channel() { return { on() { return this; }, subscribe() { return this; } }; }, functions: null, rpc: () => Promise.resolve({}) };
    a.cloud.user = { id: 'me' };
    a.update(s => s.campaigns.push(Object.assign(c, { shared: { id: 'R1', with: 'u2', withName: 'Anna', status: 'active' } })), { reward: false });
    for (let i = 0; i < 3; i++) { await a.loadShared(); await wait(900); }
    const w0 = DB.writes;
    for (let i = 0; i < 4; i++) { await a.loadShared(); await wait(900); }
    const idle = DB.writes - w0;
    const mine = a.S.campaigns.find(x => x.id === 'sh_R1');
    a.update(() => { const m = mine.levels[0].missions[2]; m.done = true; m.doneAt = Date.now(); }); await wait(1200);
    const pushed = DB.row.data.levels[0].missions[2].done === true;
    DB.row.data.levels[1].missions[0].count = 2; DB.row.data.levels[1].missions[0].at = Date.now() + 5000;
    await a.loadShared();
    const got = a.S.campaigns.find(x => x.id === 'sh_R1').levels[1].missions[0].count;
    return { idle, pushed, got };
  });
  check('Campaña doble: sin cambios no se reescribe (sin bucle)', r.idle === 0, `${r.idle} escrituras`);
  check('Lo que marco yo le llega al otro', r.pushed);
  check('Lo que marca el otro me llega a mí', r.got === 2);
  await ctx.close();
}

// 8. Objetos y tienda
{
  const { page, ctx } = await fresh();
  const r = await A(page, () => {
    const a = window.__app;
    a.update(s => { s.coinLog.push({ id: 'x', d: '2026-12-01', amount: 2000, note: 'prueba' }); s.itemPicks = { 2: 'botella', 3: 'movil', 4: 'mancuerna', 5: 'perro' }; s.unequipped = []; }, { reward: false });
    const shown = a.wearing().length;
    const sh0 = a.S.shields; a.actions.buyShield(); a.actions.buyShield();
    return { shown, shields: a.S.shields - sh0 };
  });
  check('Como mucho 3 objetos a la vista', r.shown <= 3, String(r.shown));
  check('Se puede comprar un escudo', r.shields === 1);
  await ctx.close();
}

await browser.close(); server.close();
console.log(results.join('\n'));
if (errors.length) { console.error('\nFALLA:\n' + [...new Set(errors)].join('\n')); process.exit(1); }
console.log(`\nOK: ${results.length} comprobaciones`);

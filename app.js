(function () {
'use strict';

/* =========================================================
   1. Constantes y recursos
   ========================================================= */
const IMG = {
  "llavero": "assets/items/llavero.png",
  "botella": "assets/items/botella.png",
  "auriculares": "assets/items/auriculares.png",
  "movil": "assets/items/movil.png",
  "mancuerna": "assets/items/mancuerna.png",
  "handycam": "assets/items/handycam.png",
  "skate": "assets/items/skate.png",
  "chest": "assets/cofre.png",
  "chestOpen": "assets/cofre-abierto.png",
  "coin": "assets/moneda.png",
  "boss": "assets/jefe.png"
};

const svg = (paths, attrs = '') =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" ${attrs}>${paths}</svg>`;

const ICONS = {
  car: svg('<path d="M5 17h14v-5l-2-5H7l-2 5z"/><path d="M3 12h18"/><circle cx="7.5" cy="17" r="1.8"/><circle cx="16.5" cy="17" r="1.8"/>'),
  dumbbell: svg('<path d="M6 7v10M3 9.5v5M18 7v10M21 9.5v5M6 12h12"/>'),
  book: svg('<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5"/>'),
  flag: svg('<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>'),
  star: svg('<path d="M12 2.5 13.8 10.2 21.5 12 13.8 13.8 12 21.5 10.2 13.8 2.5 12 10.2 10.2z"/>'),
  money: svg('<rect x="3" y="6" width="18" height="12" rx="3"/><circle cx="12" cy="12" r="2.5"/>'),
  mail: svg('<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/>'),
  case: svg('<rect x="3" y="7" width="18" height="13" rx="3"/><path d="M9 7V5h6v2M3 13h18"/>'),
  code: svg('<path d="m8 7-5 5 5 5M16 7l5 5-5 5"/>'),
  heart: svg('<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>'),
  key: svg('<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M17 6l3 3M15 8l2 2"/>'),
  box: svg('<path d="M3 8l9-4 9 4-9 4-9-4z"/><path d="M3 8v8l9 4 9-4V8M12 12v8"/>'),
  house: svg('<path d="M4 11 12 4l8 7"/><path d="M6 10v10h12V10"/><path d="M10 20v-5h4v5"/>'),
  camera: svg('<rect x="3" y="7" width="13" height="10" rx="2"/><path d="m16 11 5-3v8l-5-3"/>'),
};
const GLYPH = {
  home: svg('<path d="M4 11 12 4l8 7v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z"/>'),
  plus: svg('<path d="M12 5v14M5 12h14"/>', 'width="22" height="22"'),
  check: svg('<path d="m5 12.5 4.5 4.5L19 7.5"/>', 'stroke-width="3.2"'),
  chev: svg('<path d="m6 9 6 6 6-6"/>', 'width="20" height="20" stroke-width="2.4"'),
  lock: svg('<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>', 'width="14" height="14"'),
  trophy: svg('<path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 6H5v1a3 3 0 0 0 3 3M16 6h3v1a3 3 0 0 1-3 3M12 13v4M8 20h8M10 17h4v3h-4z"/>'),
  share: svg('<path d="M12 3v12M7 8l5-5 5 5"/><path d="M5 13v6a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-6"/>'),
  play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15l13-7.5z"/></svg>',
  stop: '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="6" width="12" height="12" rx="2"/></svg>',
  next: svg('<path d="M5 12h14M13 6l6 6-6 6"/>'),
  prev: svg('<path d="M19 12H5M11 6l-6 6 6 6"/>'),
  chart: svg('<path d="M4 19h16"/><path d="m5 15 4-4 3 3 6-7"/>'),
  bag: svg('<path d="M5 8h14l-1 12H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>'),
  star: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 1.5 14.2 9.8 22.5 12 14.2 14.2 12 22.5 9.8 14.2 1.5 12 9.8 9.8z"/></svg>',
};

/** Iconos pintados del HUD (assets/hud): mismo estilo que los jefes, en lugar de emojis. */
const ic = (n, cls = '') => `<img class="hic ${cls}" src="assets/hud/${n}.webp" alt="" aria-hidden="true" decoding="sync">`;
const COLORS = ['lilac', 'orange', 'blue', 'lime', 'pink'];
const RANKS = ['Novato', 'Aprendiz', 'Explorador', 'Veterano', 'Élite', 'Maestro', 'Leyenda'];
const ITEMS = [
  { key: 'llavero', name: 'Llavero', level: 2, wearable: true },
  { key: 'botella', name: 'Botella', level: 3, wearable: true, slot: 'R' },
  { key: 'auriculares', name: 'Cascos', level: 4, wearable: true },
  { key: 'movil', name: 'Móvil', level: 5, wearable: true, slot: 'L' },
  { key: 'mancuerna', name: 'Mancuerna', level: 6, wearable: true, slot: 'R' },
  { key: 'handycam', name: 'Handycam', level: 7, wearable: true, slot: 'L' },
  { key: 'skate', name: 'Skate', level: 8, wearable: true },
  { key: 'chestOpen', name: 'Cofre de oro', level: 10, wearable: true, slot: 'P' },
];
// Objetos que se eligen: cada nivel nuevo te deja escoger 1 entre 3 de los que aún no tienes
const PICK_ITEMS = [
  { key: 'raqueta', name: 'Raqueta', wearable: true, slot: 'R' },
  { key: 'pesarusa', name: 'Pesa rusa', wearable: true, slot: 'R' },
  { key: 'cafe', name: 'Café', wearable: true, slot: 'R' },
  { key: 'libro', name: 'Libro', wearable: true, slot: 'L' },
  { key: 'microfono', name: 'Micro', wearable: true, slot: 'L' },
  { key: 'helado', name: 'Helado', wearable: true, slot: 'L' },
  { key: 'perro', name: 'Perrito', wearable: true, slot: 'P' },
  { key: 'gatito', name: 'Gatito', wearable: true, slot: 'P' },
  { key: 'balon', name: 'Balón', wearable: true, slot: 'P' },
  { key: 'toalla', name: 'Toalla', wearable: true },
];
const ALL_ITEMS = [...ITEMS, ...PICK_ITEMS];
// Iconos pixel de los objetos nuevos (16×16)
const ITEM_SPRITES = {
  raqueta: [['....kkkkkk......', '...kbbbbbbk.....', '..kbwbbwbbbk....', '..kbbbbbbbbk....', '..kbbwbbwbbk....', '..kbbbbbbbbk....', '..kbwbbwbbbk....', '...kbbbbbbk.....', '....kkbbkk......', '......kbk.......', '......kak.......', '......kak.......', '......kak.......', '......kak.......', '.......k........'], { k: '#22202a', b: '#2D5BD7', w: '#dfe8ff', a: '#555' }],
  pesarusa: [['.....kkkkk......', '....k.....k.....', '...k.......k....', '...k.......k....', '....kkkkkkk.....', '...kgggggggk....', '..kgllgggggggk..', '..kglggggggggk..', '..kgggggggggk...', '..kgggggggggk...', '..kgggggggggk...', '...kgggggggk....', '....kkkkkkk.....'], { k: '#1a1a1e', g: '#3a3a42', l: '#6a6a74' }],
  cafe: [['....kkkkkk......', '...kddddddk.....', '...kwwwwwwk.....', '...kwwwwwwk.....', '...kbbbbbbk.....', '...kbbbbbbk.....', '...kbbbbbbk.....', '...kwwwwwwk.....', '....kwwwwk......', '....kkkkkk......'], { k: '#2a1e1c', d: '#333', w: '#f2eee6', b: '#8c5a32' }],
  libro: [['..kkkkkkkkkk....', '..krrrrrrrpk....', '..krryyyrrpk....', '..krrrrrrrpk....', '..krrrrrrrpk....', '..krrrrrrrpk....', '..krrrrrrrpk....', '..krrrrrrrpk....', '..krrrrrrrpk....', '..kkkkkkkkkk....'], { k: '#2a1e1c', r: '#B8432C', y: '#E2B046', p: '#f0e8d6' }],
  microfono: [['......kkk.......', '.....kmgmk......', '.....kgmgk......', '.....kmgmk......', '......kkk.......', '......kbk.......', '......kbk.......', '......kbk.......', '......kbk.......', '......kbk.......', '.......k........'], { k: '#18181c', m: '#9a9aa2', g: '#5a5a62', b: '#222226' }],
  helado: [['.....kkkk.......', '....kppwpk......', '...kppppppk.....', '...kppppppk.....', '....kkkkkk......', '....kcCcck......', '.....kcCk.......', '.....kCck.......', '......kk........'], { k: '#2a1e1c', p: '#F08CB4', w: '#fff', c: '#DCAA64', C: '#B48246' }],
  perro: [['..k.............', '.kbk............', 'kbbbk......k....', 'kbebbk....kbk...', 'kbbbbbkkkkbk....', '.kbbbbbbbbbk....', '..kbbbbbbbbk....', '..kbkbk.kbkbk...', '..kbkbk.kbkbk...', '...k.k...k.k....'], { k: '#2a1e1c', b: '#C48C50', e: '#1e1816' }],
  gatito: [['k...k...........', 'kgkgk...........', 'kgggk......k....', 'kegegk....kgk...', 'kgpggk....kg....', '.kggggkkkkgk....', '..kggggggggk....', '..kgkgk.kgkgk...', '...k.k...k.k....'], { k: '#1e1c22', g: '#5a565c', e: '#8cdc78', p: '#F096AA' }],
  balon: [['....kkkkk.......', '...kwwbwwk......', '..kwwbbbwwk.....', '..kbwwbwwbk.....', '..kbbwwwbbk.....', '..kwwwwwwwk.....', '..kwbwwwbwk.....', '...kwbbbwk......', '....kkkkk.......'], { k: '#1e1c22', w: '#f6f4f0', b: '#26262a' }],
  toalla: [['...kkkkkkk......', '...kwwwwwk......', '...kbbbbbk......', '...kwwwwwk......', '...kwwwwwk......', '...kbbbbbk......', '...kwwwwwk......', '...kwwwwwk......', '...kbbbbbk......', '...kwwwwwk......', '...kkkkkkk......'], { k: '#2a1e1c', w: '#eeeae4', b: '#4690DC' }],
};
const spriteCache = {};
// Objetos en 3D generados en ComfyUI (assets/items3d); el pixel queda solo de reserva
const ITEMS3D = new Set(['balon', 'botella', 'cafe', 'chestOpen', 'gatito', 'handycam', 'helado', 'libro', 'llavero', 'mancuerna', 'microfono', 'movil', 'perro', 'pesarusa', 'raqueta', 'skate', 'auriculares', 'toalla']);
function itemImg(key) {
  if (ITEMS3D.has(key)) return `assets/items3d/${key}.png`;
  if (IMG[key]) return IMG[key];
  if (spriteCache[key]) return spriteCache[key];
  const sp = ITEM_SPRITES[key]; if (!sp) return '';
  const [rows, pal] = sp, cv = document.createElement('canvas'); cv.width = 16; cv.height = 16;
  const g = cv.getContext('2d'), off = Math.floor((16 - rows.length) / 2);
  rows.forEach((row, y) => [...row].forEach((ch, x) => { if (pal[ch]) { g.fillStyle = pal[ch]; g.fillRect(x, y + off, 1, 1); } }));
  return (spriteCache[key] = cv.toDataURL());
}
const XP = { train: 5, record: 10, daily: 2 };
// Reajuste de puntos del 18/12/2026: lo nuevo cuenta con el valor nuevo, lo de antes se queda como estaba
const BALANCE_CUTOFF = '2026-12-18';
// Monedas: desde el 21/11/2026 se ganan más despacio (lo de antes se queda como estaba)
const COINS = { train: 2, record: 5, missionShare: 0.3 };
const COINS_OLD = { train: 3, missionShare: 0.5 }, COINS_CUTOFF = '2026-11-21', COINS_CUTOFF_MS = new Date(COINS_CUTOFF + 'T00:00').getTime();
const HABITS = [
  { key: 'agua', label: 'Bebe 2 litros de agua' },
  { key: 'dormir', label: 'Duerme 7 horas o más' },
  { key: 'estirar', label: '10 minutos de estiramientos' },
  { key: 'caminar', label: 'Sal a caminar 20 minutos' },
  { key: 'comida', label: 'Hazte una comida sana' },
  { key: 'pantalla', label: 'Sin móvil la media hora antes de dormir' },
];
const xpForLevel = L => 50 * L * (L - 1);
const EXERCISE_KINDS = {
  peso: 'Peso (kg × repes)',
  reps: 'Repes (peso opcional)',
  seg: 'Segundos',
  min: 'Minutos',
  run: 'Carrera (km + min)',
};
const STORAGE = { state: 'modo-campana', draft: 'modo-campana-draft' };
const SYNC_LABEL = {
  cloud: 'Sincronizado', saving: 'Guardando…', error: 'Sin conexión: se subirá al volver',
  signedout: 'Sin sincronizar: toca para entrar', off: 'Solo en este dispositivo', local: 'Solo en este dispositivo',
};

/* =========================================================
   2. Utilidades
   ========================================================= */
let seq = 0;
const uid = () => Date.now().toString(36) + (seq++).toString(36) + Math.random().toString(36).slice(2, 5);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmt = v => (v == null || v === '' ? '–' : (Math.round(v * 10) / 10).toLocaleString('es-ES'));
const num = v => parseFloat(String(v == null ? '' : v).replace(',', '.'));
const dateKey = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const today = () => dateKey(new Date());
const scroller = () => document.getElementById('scroll') || document.scrollingElement;
const scrollTop0 = () => { scroller().scrollTop = 0; };
/** Día en el que se está apuntando: hoy, o ayer/anteayer si se te olvidó apuntar algo. */
const logDate = () => { const d = new Date(); d.setDate(d.getDate() - (ui.logDay || 0)); return dateKey(d); };
// Se puede apuntar en cualquier día de esta semana (desde el lunes); ayer siempre, aunque hoy sea lunes
const maxBack = () => Math.max(1, (new Date().getDay() + 6) % 7);
const backDate = i => { const d = new Date(); d.setDate(d.getDate() - i); return d; };
const dayWord = i => (i === 0 ? 'hoy' : i === 1 ? 'ayer' : 'el ' + backDate(i).toLocaleDateString('es-ES', { weekday: 'long' }));
const dayChip = i => (i === 0 ? 'Hoy' : i === 1 ? 'Ayer' : backDate(i).toLocaleDateString('es-ES', { weekday: 'short' }).replace('.', '').replace(/^./, c => c.toUpperCase()) + ' ' + backDate(i).getDate());
const deDay = i => (i < 2 ? 'de ' + dayWord(i) : dayWord(i).replace(/^el /, 'del '));
const dayOptions = () => Array.from({ length: maxBack() + 1 }, (_, i) => i);
const shortDate = key => new Date(key + 'T12:00').toLocaleDateString('es-ES', { day: 'numeric', month: 'short' });
const pct = p => Math.round(p * 100);
const colorVar = c => `var(--${c.color || 'lilac'})`;
// Color del jugador: cualquier color (hex). Los nombres antiguos se traducen.
// Tema espresso: los colores antiguos (más chillones) se ven con su versión cálida
const NAMED_COLORS = { lilac: '#D9BC8C', orange: '#E9B872', blue: '#AEB9CF', lime: '#FCE58E', pink: '#E2A58F', red: '#F08068' };
const WARM = { '#c7b5ff': '#D9BC8C', '#ffb547': '#E9B872', '#8c9eff': '#AEB9CF', '#c5e86c': '#FCE58E', '#ff8ad0': '#E2A58F', '#e5483c': '#F08068', '#7fd8c9': '#A9C9B8', '#1f1f24': '#3A2D20' };
const colorHex = c => (NAMED_COLORS[c] || (/^#[0-9a-f]{6}$/i.test(c || '') ? WARM[c.toLowerCase()] || c : '#D9BC8C'));
const inkFor = hex => { const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255).map(v => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.32 ? '#111111' : '#FFFFFF'; };
const rankFor = L => RANKS[Math.min(L - 1, RANKS.length - 1)];
const storage = {
  get(k) { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } },
  set(k, v) { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* sin almacenamiento */ } },
};

/* =========================================================
   3. Datos iniciales y migraciones
   ========================================================= */
const mission = (name, xp, extra) => Object.assign({ id: uid(), name, xp, done: false }, extra);
const count = (name, xp, target) => mission(name, xp, { type: 'count', target, count: 0 });
const auto = (name, xp, rule, extra) => mission(name, xp, Object.assign({ type: 'auto', auto: rule }, extra));
const level = (name, missions) => ({ id: uid(), name, missions });
// Puntos justos: la XP de una misión la marca el esfuerzo, no lo que cada uno quiera ponerle
const EFFORT = {
  rapida: { label: '⚡ Rápida (+15)', one: 15, per: 3 },
  normal: { label: '💪 Normal (+30)', one: 30, per: 6 },
  dura: { label: '🔥 Dura (+60)', one: 60, per: 10 },
  hito: { label: '🏆 Hito (+150)', one: 150, per: 15 },
};
const COUNT_XP_MAX = 200, CAMPAIGN_XP_MAX = 1200;
/** XP según esfuerzo: de una vez, el valor fijo; si se repite, un poco por cada vez (con tope). */
const effortXP = (k, times) => { const e = EFFORT[k] || EFFORT.normal; return times > 1 ? Math.min(COUNT_XP_MAX, Math.max(e.one, Math.round(e.per * times / 5) * 5)) : e.one; };
const exercise = (name, sets, repMin, repMax, kind = 'peso', step = 2.5) => ({ id: uid(), name, sets, repMin, repMax, step, kind });

/** Ajusta una vez las campañas creadas a mano para que den lo mismo que las demás por el mismo esfuerzo. */
function fairCampaigns(s) {
  const builtIn = new Set(['carnet', 'fisico']);
  (s.campaigns || []).forEach(c => {
    if (c.fairV === 2 || builtIn.has(c.id) || c.tpl) return;
    const last = c.levels[c.levels.length - 1];
    c.levels.forEach(l => l.missions.forEach(m => {
      if (m.type === 'auto') return;
      // Repetibles: como mucho 10 XP por vez (tope ${COUNT_XP_MAX}); de una vez: el escalón de esfuerzo más cercano, y «Hito» solo en el último nivel
      if (m.type === 'count') m.xp = Math.min(m.xp, COUNT_XP_MAX, Math.max(30, Math.round(10 * (m.target || 1) / 5) * 5));
      else { const tiers = l === last ? [15, 30, 60, 150] : [15, 30, 60]; m.xp = tiers.reduce((best, t) => (Math.abs(t - m.xp) < Math.abs(best - m.xp) ? t : best), tiers[0]); }
    }));
    const total = c.levels.reduce((a, l) => a + l.missions.reduce((b, m) => b + m.xp, 0), 0);
    if (total > CAMPAIGN_XP_MAX) { const f = CAMPAIGN_XP_MAX / total; c.levels.forEach(l => l.missions.forEach(m => { m.xp = Math.max(5, Math.round(m.xp * f / 5) * 5); })); }
    c.fairV = 2;
  });
}
function defaultCampaigns() {
  return [
    { id: 'carnet', name: 'Carnet de conducir', icon: 'car', color: 'orange', sub: 'Del papeleo al examen práctico', levels: [
      level('Papeleo', [mission('Elegir autoescuela', 20), mission('Matricularme', 30), mission('Pasar el psicotécnico (reconocimiento médico)', 40), mission('Pagar la tasa de la DGT', 20)]),
      level('Teórico', [Object.assign(count('Hacer tests de práctica', 60, 20), { unit: 3 }), Object.assign(count('Hacer tests de práctica', 180, 60), { unit: 3 }), mission('5 tests seguidos con 3 fallos o menos', 50), mission('Fecha de examen teórico confirmada', 20), mission('Aprobar el teórico', 150)]),
      level('Práctico', [mission('Primera clase práctica', 30), Object.assign(count('Clases prácticas', 300, 15), { unit: 20 }), mission('Simulacro de examen sin eliminatorias', 60), mission('Fecha de examen práctico confirmada', 20)]),
      level('Jefe final', [mission('Aprobar el práctico', 250), mission('Primer viaje solo', 50)]),
    ] },
    { id: 'fisico', name: 'Físico', icon: 'dumbbell', color: 'lime', sub: 'Bajar peso y ganar músculo', tracker: 'body', levels: [
      level('Arranque', [auto('Apuntar peso inicial', 20, 'wstart'), auto('Fijar peso objetivo', 20, 'wgoal'), mission('Foto de progreso del día 1', 20), auto('Primeros entrenos', 40, 'train', { target: 3 })]),
      level('Rutina', [auto('Entrenos acumulados', 80, 'train', { target: 15 }), auto('Bajar 2 kg', 60, 'wloss', { kg: 2 }), auto('Récords personales', 60, 'prs', { target: 5 }), mission('Dormir 7h+ una semana entera', 40)]),
      level('Cambio visible', [auto('Entrenos acumulados', 120, 'train', { target: 40 }), auto('Bajar 5 kg', 100, 'wloss', { kg: 5 }), mission('Foto de progreso a los 3 meses', 30), auto('Récords personales', 100, 'prs', { target: 20 })]),
      level('Jefe final', [auto('Llegar al peso objetivo', 250, 'wreach'), auto('Entrenos acumulados', 150, 'train', { target: 100 })]),
    ] },
  ];
}
// Campañas ya montadas para elegir (además de Físico y Carnet)
const TEMPLATES = [
  { key: 'ahorro', emoji: '💰', name: 'Ahorrar', sub: 'Juntar dinero para algo que quieres', icon: 'money', color: 'lime', bank: true, levels: () => [
    level('Primeros pasos', [auto('Poner en la hucha para qué ahorro y cuánto', 20, 'savegoal'), count('Apuntar todos los gastos (días)', 40, 7), mission('Separar el ahorro en una cuenta aparte', 30)]),
    level('Constancia', [count('Semanas ahorrando algo', 60, 4), mission('Quitar una suscripción que no uso', 30), auto('Llegar al 25% del objetivo', 50, 'save', { pct: 0.25 })]),
    level('Media partida', [auto('Llegar al 50% del objetivo', 80, 'save', { pct: 0.5 }), count('Días sin compras por impulso', 60, 30)]),
    level('Jefe final', [auto('Llegar al objetivo', 200, 'save', { pct: 1 }), mission('Darme un capricho pequeño por conseguirlo', 30)]) ] },
  { key: 'casa', emoji: '🏠', name: 'Comprar una casa', sub: 'Ahorrar la entrada, las ayudas y encontrarla', icon: 'key', color: 'orange', bank: true, levels: () => [
    level('Plan', [mission('Decidir zona y presupuesto máximo', 30), mission('Simular la hipoteca en un banco', 30), auto('Poner en la hucha cuánto hay que ahorrar', 15, 'savegoal')]),
    level('Ahorro', [auto('Llegar al 25% del ahorro', 60, 'save', { pct: 0.25 }), count('Meses ahorrando algo', 60, 6), mission('Comprobar si cumplimos para el aval ICO (edad, ingresos, primera vivienda)', 30)]),
    level('Búsqueda', [auto('Llegar al 50% del ahorro', 60, 'save', { pct: 0.5 }), count('Pisos visitados', 60, 10), mission('Pedir la hipoteca (con aval ICO si cumplimos)', 60)]),
    level('Jefe final', [auto('Llegar al 100% del ahorro', 60, 'save', { pct: 1 }), mission('Hacer una oferta y que la acepten', 60), mission('Firmar y recoger las llaves', 150)]) ] },
  { key: 'clientes', emoji: '💼', name: 'Captar clientes', sub: 'De la lista de contactos a cerrar trabajos', icon: 'case', color: 'blue', levels: () => [
    level('Preparación', [mission('Definir qué ofrezco y a quién', 30), mission('Portfolio o web al día', 60), mission('Lista de 30 posibles clientes', 30)]),
    level('Contacto', [count('Mensajes o emails enviados', 60, 30), count('Publicaciones enseñando trabajo', 40, 8), count('Llamadas o reuniones', 60, 5)]),
    level('Propuestas', [count('Presupuestos enviados', 60, 5), mission('Primer cliente nuevo cerrado', 60)]),
    level('Jefe final', [count('Clientes nuevos cerrados', 150, 5), mission('Conseguir una recomendación o reseña', 30)]) ] },
  { key: 'viaje', emoji: '✈️', name: 'Preparar un viaje', sub: 'Ahorrarlo, reservarlo y disfrutarlo', icon: 'flag', color: 'blue', bank: true, levels: () => [
    level('Plan', [mission('Elegir destino y fechas', 30), auto('Poner en la hucha cuánto cuesta el viaje', 15, 'savegoal')]),
    level('Ahorro', [auto('Llegar al 50% del viaje', 60, 'save', { pct: 0.5 }), mission('Reservar vuelos o transporte', 30)]),
    level('Preparativos', [auto('Tener todo el viaje ahorrado', 60, 'save', { pct: 1 }), mission('Reservar alojamiento', 30), mission('Hacer la lista de cosas que ver', 15)]),
    level('Jefe final', [mission('¡Irse de viaje!', 150), mission('Hacer un álbum o vídeo del viaje', 30)]) ] },
  { key: 'proyecto', emoji: '🚀', name: 'Sacar un proyecto adelante', sub: 'De la idea a lanzarlo', icon: 'code', color: 'lilac', levels: () => [
    level('Idea', [mission('Definir qué es y para quién', 30), mission('Lista de tareas hasta lanzarlo', 30), mission('Poner fecha de lanzamiento', 15)]),
    level('Arranque', [count('Sesiones de trabajo de 1 hora', 80, 10), mission('Primera versión que se pueda enseñar', 60)]),
    level('Opiniones', [count('Personas que lo han probado o visto', 60, 5), mission('Aplicar los cambios importantes', 30)]),
    level('Jefe final', [mission('Lanzarlo', 150), mission('Celebrarlo', 15)]) ] },
  { key: 'orden', emoji: '🧹', name: 'Casa en orden', sub: 'Menos trastos y un sitio para cada cosa', icon: 'box', color: 'lime', levels: () => [
    level('Arranque', [mission('Vaciar y ordenar un cajón', 15), mission('Llenar una bolsa de cosas para tirar o donar', 30)]),
    level('Zonas', [mission('Armario ordenado', 30), mission('Cocina ordenada', 30), mission('Escritorio despejado', 30)]),
    level('Rutina', [count('Días con 10 minutos de orden', 60, 14), mission('Vender o regalar algo que no uso', 30)]),
    level('Jefe final', [mission('Toda la casa ordenada una semana seguida', 150)]) ] },
  { key: 'dieta', emoji: '🥗', name: 'Comer sano', sub: 'Menos antojos y más comida de verdad', icon: 'heart', color: 'lime', levels: () => [
    level('Arranque', [mission('Mirar qué como en una semana normal', 15), count('Días bebiendo 2 litros de agua', 40, 7)]),
    level('Base', [count('Días sin bollería ni dulces', 60, 14), count('Comidas con verdura', 60, 20)]),
    level('Hábito', [count('Semanas cocinando en casa casi todos los días', 60, 4), mission('Cambiar el refresco por agua', 30)]),
    level('Jefe final', [count('Días comiendo bien', 150, 60)]) ] },
  { key: 'dormir', emoji: '😴', name: 'Dormir mejor', sub: 'Acostarse a su hora y despertar con energía', icon: 'heart', color: 'lilac', levels: () => [
    level('Arranque', [mission('Elegir una hora fija para acostarme', 15), count('Noches sin pantallas 30 minutos antes', 40, 5)]),
    level('Rutina', [count('Noches durmiendo 7 horas o más', 60, 14), mission('Nada de café después de las 4', 30)]),
    level('Constancia', [count('Días levantándome a la misma hora', 60, 14), mission('Dormitorio oscuro y sin ruido', 30)]),
    level('Jefe final', [count('Noches durmiendo bien', 150, 30)]) ] },
  { key: 'calma', emoji: '🧘', name: 'Menos estrés', sub: 'Parar, respirar y desconectar de verdad', icon: 'heart', color: 'blue', levels: () => [
    level('Arranque', [mission('Apuntar qué es lo que más me estresa', 15), count('Días meditando 5 minutos', 40, 7)]),
    level('Base', [count('Días meditando', 60, 21), count('Paseos sin móvil', 40, 5)]),
    level('Equilibrio', [mission('Un día entero desconectado', 60), count('Noches apuntando 3 cosas buenas del día', 60, 14)]),
    level('Jefe final', [count('Días con un rato para mí', 150, 60)]) ] },
  { key: 'musica', emoji: '🎸', name: 'Aprender un instrumento', sub: 'De las primeras notas a tocar para alguien', icon: 'star', color: 'orange', levels: () => [
    level('Arranque', [mission('Tener el instrumento listo y afinado', 15), count('Prácticas de 15 minutos', 50, 7)]),
    level('Base', [mission('Primera canción entera', 60), count('Prácticas', 80, 25)]),
    level('Repertorio', [count('Canciones aprendidas', 80, 5), mission('Grabarme tocando', 30)]),
    level('Jefe final', [mission('Tocar delante de alguien', 150), count('Canciones nuevas aprendidas', 60, 5)]) ] },
  { key: 'crear', emoji: '✏️', name: 'Crear contenido', sub: 'Dibujar, escribir o hacer vídeos y enseñarlo', icon: 'camera', color: 'pink', levels: () => [
    level('Arranque', [mission('Elegir qué voy a crear y dónde lo enseño', 15), count('Sesiones creando', 50, 5)]),
    level('Hábito', [count('Piezas terminadas', 80, 5), count('Sesiones creando', 60, 20)]),
    level('Público', [count('Piezas publicadas', 80, 10), mission('Pedir opinión a alguien que sepa', 30)]),
    level('Jefe final', [count('Piezas publicadas', 150, 30), mission('Una pieza de la que esté orgulloso', 30)]) ] },
  { key: 'examen', emoji: '📚', name: 'Aprobar un examen', sub: 'Del temario al aprobado', icon: 'book', color: 'blue', levels: () => [
    level('Organización', [mission('Apuntar la fecha del examen', 10), mission('Reunir todos los apuntes', 20), mission('Hacer un calendario de estudio', 30)]),
    level('Estudio', [count('Sesiones de 45 minutos', 200, 20), mission('Resumen de cada tema', 50), count('Repasos de temas', 50, 10)]),
    level('Práctica', [count('Exámenes de otros años', 60, 5), mission('Explicar un tema en voz alta sin mirar', 40)]),
    level('Jefe final', [mission('Aprobar el examen', 250)]) ] },
  { key: 'leer', emoji: '📖', name: 'Leer más', sub: 'Coger el hábito de leer', icon: 'book', color: 'pink', levels: () => [
    level('Arranque', [mission('Elegir los próximos 3 libros', 20), count('Días leyendo 10 minutos', 40, 7)]),
    level('Hábito', [mission('Terminar el primer libro', 60), count('Días leyendo', 60, 20)]),
    level('Lector', [count('Libros terminados', 100, 3), mission('Leer un género que nunca leo', 40)]),
    level('Jefe final', [count('Libros terminados', 200, 10)]) ] },
  { key: 'movil', emoji: '📵', name: 'Menos móvil', sub: 'Recuperar tiempo y atención', icon: 'heart', color: 'lilac', levels: () => [
    level('Darse cuenta', [mission('Mirar mi tiempo de pantalla real', 10), mission('Quitar notificaciones que no necesito', 30), count('Noches con el móvil fuera del cuarto', 40, 3)]),
    level('Control', [count('Días sin redes sociales', 60, 3), count('Días con menos de 2 h de pantalla', 60, 7)]),
    level('Libre', [mission('Borrar la app que más tiempo me quita (una semana)', 60), count('Días con menos de 2 h de pantalla', 100, 21)]),
    level('Jefe final', [mission('Un mes con menos de 2 h al día', 200)]) ] },
  { key: 'baile', emoji: '💃', name: 'Baile', sub: 'Mejorar técnica y aprender coreos', icon: 'heart', color: 'pink', levels: () => TEMPLATE_GOALS.baile[0].levels() },
  { key: 'correr', emoji: '🏃', name: 'Correr 5 km', sub: 'De cero a 5 km sin parar', icon: 'flag', color: 'orange', levels: () => TEMPLATE_GOALS.correr[0].levels() },
  { key: 'idioma', emoji: '🗣️', name: 'Aprender un idioma', sub: 'Constancia y perder la vergüenza', icon: 'book', color: 'blue', levels: () => TEMPLATE_GOALS.idioma[0].levels() },
  { key: 'skate', emoji: '🛹', name: 'Skate', sub: 'Trucos nuevos y clips', icon: 'star', color: 'orange', levels: () => [
    level('Base', [mission('Ollie limpio y alto', 40), mission('Shove-it', 40), count('Sesiones de skate', 50, 5)]),
    level('Trucos', [count('Intentos de kickflip', 60, 100), mission('Primer kickflip aterrizado', 80), mission('Bajar un bordillo o escalón', 50)]),
    level('Clips', [mission('Grabar una línea de 3 trucos', 60), count('Sesiones de skate', 80, 20)]),
    level('Jefe final', [mission('Editar un clip y compartirlo', 200)]) ] },
  { key: 'fumar', emoji: '🚭', name: 'Dejar de fumar', sub: 'Día a día, sin prisa pero sin pausa', icon: 'heart', color: 'lilac', levels: () => [
    level('Preparación', [mission('Elegir el día en que lo dejo', 15), mission('Contárselo a alguien de confianza', 30), mission('Tirar tabaco, mecheros y ceniceros', 30), count('Días apuntando cuándo y por qué fumo', 30, 5)]),
    level('Primera semana', [count('Días sin fumar', 60, 7), mission('Superar un momento de ganas fuertes sin fumar', 60), mission('Primer café o cerveza sin cigarro', 30)]),
    level('Primer mes', [count('Días sin fumar', 150, 30), mission('Calcular el dinero ahorrado', 15), mission('Hacer algo con el dinero ahorrado', 30), mission('Subir escaleras sin ahogarme', 30)]),
    level('Jefe final', [count('Días sin fumar', 200, 90), mission('Ser libre de humo: 3 meses sin fumar', 150)]) ] },
  { key: 'cocina', emoji: '🍳', name: 'Aprender a cocinar', sub: 'Comer mejor y sin depender de nadie', icon: 'heart', color: 'lime', levels: () => [
    level('Básicos', [count('Recetas sencillas hechas', 50, 5), mission('Hacer la compra de la semana con lista', 30)]),
    level('Variedad', [count('Días cocinando en casa', 80, 12), count('Platos nuevos', 60, 5)]),
    level('Chef', [mission('Preparar comida para toda la semana (táper)', 60), mission('Cocinar un plato de otro país', 40)]),
    level('Jefe final', [mission('Hacer una cena para amigos', 200)]) ] },
];
// Al apuntarse a una campaña se elige qué se quiere conseguir con ella (no todo el mundo quiere lo mismo).
// Las misiones «enlazadas» (linked) se suman solas con los entrenos de ese tipo y no dan XP aparte:
// la XP ya la da el entreno, así no cuenta doble.
const danceAuto = (xp, target) => auto('Clases o entrenos de baile', xp, 'dance', { target, linked: true });
const runAuto = (name, xp, target) => auto(name, xp, 'run', { target, linked: true });
const TEMPLATE_GOALS = {
  baile: [
    { key: 'crear', label: '✨ Crear mi coreo', sub: 'Llegar a montar y grabar una coreo propia', levels: () => [
      level('Base', [danceAuto(40, 5), count('Días practicando técnica en casa', 50, 5), mission('Grabarme bailando para verme', 20)]),
      level('Coreos', [count('Coreos aprendidas enteras', 80, 3), danceAuto(80, 20)]),
      level('Escenario', [mission('Bailar delante de alguien', 60), mission('Aprender una combinación nueva fuera de clase', 40)]),
      level('Jefe final', [mission('Crear y grabar una coreo propia', 200)])] },
    { key: 'coreos', label: '🎵 Aprender coreos', sub: 'Sacar coreos enteras y bailarlas', levels: () => [
      level('Base', [danceAuto(40, 5), count('Días estirando después de bailar', 30, 5), mission('Grabarme bailando para verme', 20)]),
      level('Coreos', [count('Coreos aprendidas enteras', 80, 3), danceAuto(80, 20)]),
      level('Escenario', [mission('Bailar una coreo entera delante de alguien', 60), mission('Aprender una combinación nueva fuera de clase', 40)]),
      level('Jefe final', [count('Coreos nuevas aprendidas enteras', 200, 7), mission('Grabar una coreo entera sin parar', 60)])] },
    { key: 'tecnica2', label: '🩰 Técnica y preparación', sub: 'Giros, control, flexibilidad y expresión, entrenando en casa', levels: () => [
      level('Base en casa', [count('Días de flexibilidad en casa (15 min)', 40, 7), count('Días de abdominales y core', 40, 7), count('Días de equilibrio (relevé y passé en una pierna)', 40, 7),
        count('Ratos practicando caras y expresión frente al espejo', 30, 5), mission('Grabarme bailando con tacones y apuntar 3 cosas a mejorar', 20)]),
      level('Control', [count('Sesiones de flexibilidad activa (patadas y extensiones)', 60, 12), count('Días de preparación física de baile en casa (30 min)', 60, 12), mission('Aguantar 15 s en relevé con cada pierna sin apoyarme', 50),
        mission('Giro simple de salsa con tacones: 5 seguidos sin perder el eje', 50), mission('Bailar un trozo de coreo cuidando la cara y la mirada en el espejo', 40)]),
      level('Giros', [mission('Doble giro de salsa con tacones, cayendo a tiempo', 70), mission('Pirueta doble de jazz limpia', 70), mission('5 chaînés seguidos sin marearme', 50),
        count('Días de relevés en una pierna (3×15 cada pierna)', 60, 15), mission('Passé en relevé aguantando 10 s con cada pierna', 50), mission('Shines de salsa a tempo rápido sin perder el tiempo', 50)]),
      level('Nivel avanzado', [mission('Triple giro de salsa con tacones sin desplazarme', 90), mission('Grand jeté con las piernas estiradas', 70), mission('Bajar 10 cm más en el spagat que al empezar', 70),
        count('Días de saltos y potencia (pliés y sautés)', 80, 20)]),
      level('Jefe final', [mission('Coreo de jazz entera con tacones, grabada sin fallos y con expresión', 150), mission('Improvisar una salsa entera con styling y shines', 120), mission('Spagat completo', 120)])] },
  ],
  idioma: [
    { key: 'hablar', label: '💬 Hablarlo mejor', sub: 'Soltarme y perder la vergüenza', levels: () => [
      level('Arranque', [mission('Elegir app, curso o profe', 20), count('Días practicando 10 minutos', 50, 7)]),
      level('Base', [count('Días practicando', 80, 30), count('Capítulos de serie en ese idioma', 40, 5)]),
      level('Conversación', [mission('Primera conversación de 5 minutos', 80), count('Conversaciones', 80, 5)]),
      level('Jefe final', [mission('Hablar 15 minutos seguidos sin pasarme al español', 200), count('Conversaciones', 80, 15)])] },
    { key: 'examen', label: '📝 Aprobar un examen oficial', sub: 'Sacarme el título (B1, B2, First…)', finite: true, levels: () => [
      level('Arranque', [mission('Elegir el examen y el nivel', 20), mission('Apuntar la fecha del examen', 20), count('Días practicando 10 minutos', 50, 7)]),
      level('Base', [count('Días practicando', 80, 30), count('Sesiones de estudio de 45 minutos', 80, 15)]),
      level('Práctica', [count('Exámenes de prueba', 80, 5), mission('Simulacro de la parte oral', 50)]),
      level('Jefe final', [mission('Aprobar el examen', 250)])] },
    { key: 'entender', label: '🎬 Entenderlo', sub: 'Series, música y viajes sin depender de nadie', levels: () => [
      level('Arranque', [mission('Elegir app, curso o profe', 20), count('Días practicando 10 minutos', 50, 7)]),
      level('Base', [count('Días practicando', 80, 30), count('Capítulos de serie en ese idioma', 40, 5)]),
      level('Escucha', [count('Capítulos sin subtítulos en español', 80, 10), mission('Leer un artículo o cuento entero', 40)]),
      level('Jefe final', [mission('Ver una peli entera sin subtítulos en español', 150), mission('Defenderme solo en un viaje', 100)])] },
  ],
  correr: [
    { key: '5k', label: '🏁 Correr 5 km', sub: 'De cero a 5 km sin parar', levels: () => [
      level('Arranque', [runAuto('Salidas a correr (o correr y andar)', 60, 6)]),
      level('Base', [mission('Correr 2 km sin parar', 50), mission('Correr 3 km sin parar', 70)]),
      level('Ritmo', [mission('Correr 4 km sin parar', 80), runAuto('Salidas a correr', 80, 20)]),
      level('Jefe final', [mission('Correr 5 km sin parar', 200), mission('Apuntarme a una carrera popular', 60)])] },
    { key: '10k', label: '🏅 Correr 10 km', sub: 'Para quien ya aguanta un rato', levels: () => [
      level('Arranque', [runAuto('Salidas a correr', 60, 6), mission('Correr 3 km sin parar', 40)]),
      level('Base', [mission('Correr 5 km sin parar', 70), runAuto('Salidas a correr', 80, 20)]),
      level('Ritmo', [mission('Correr 8 km sin parar', 80), runAuto('Salidas a correr', 80, 35)]),
      level('Jefe final', [mission('Correr 10 km sin parar', 200), mission('Apuntarme a una carrera de 10 km', 60)])] },
    { key: 'habito', label: '🔁 Coger el hábito', sub: 'Salir a correr con constancia, sin distancia fija', levels: () => [
      level('Arranque', [runAuto('Salidas a correr', 60, 6)]),
      level('Base', [runAuto('Salidas a correr', 80, 20), mission('Correr 30 minutos sin parar', 60)]),
      level('Constancia', [runAuto('Salidas a correr', 80, 40), count('Semanas saliendo 2 veces o más', 60, 4)]),
      level('Jefe final', [runAuto('Salidas a correr', 150, 80), mission('Un mes sin saltarme ninguna semana', 150)])] },
  ],
};
const goalOf = (tpl, g) => { const list = TEMPLATE_GOALS[tpl]; return list ? list.find(x => x.key === g) || null : null; };
/** Cambia el objetivo de una campaña sin perder lo hecho: lo que coincide se queda y lo que sobra guarda su XP. */
function applyGoal(c, goal) {
  const old = c.levels.flatMap(l => l.missions), used = new Set(), fresh = goal.levels();
  fresh.forEach(l => { l.missions = l.missions.map(m => {
    const o = old.find(x => !used.has(x) && x.name === m.name && (x.type || '') === (m.type || '') && (x.auto || '') === (m.auto || ''));
    if (!o) return m;
    used.add(o);
    if (o.type === 'count') { o.unit = unitXP(o); o.target = m.target; o.xp = m.xp; }
    return o;
  }); });
  const left = old.filter(m => !used.has(m) && m.type !== 'auto' && missionXP(m) > 0);
  if (left.length) c.kept = [...(c.kept || []), ...left];
  c.levels = fresh; c.goal = goal.key; c.sub = goal.sub;
}
// Qué entrenos cuentan para cada campaña enlazada
const DANCE_RE = /bail|danza|dance|coreo|salsa|bachata|kizomba|jazz|heels|hip ?hop|ballet|contempo|reggaet|twerk|zumba|k-?pop|dancehall|flamenco|tango|swing|lindy|sevillanas/;
const isDanceSession = se => se.qtype === 'baile' || DANCE_RE.test(normTxt(se.rname || se.activity || ''));
const isRunSession = se => se.qtype === 'correr' || /correr|running|carrera|trote|footing|jogging/.test(normTxt(se.rname || se.activity || ''))
  || Object.values(se.ex || {}).some(v => Array.isArray(v) && v.some(x => x && +x.km > 0));
/** Campañas con un check de "¿lo has hecho hoy?" que suma un día a sus contadores de días. */
const DAY_CHECKS = { leer: { q: '¿Has leído hoy?', past: '¿Leíste', yes: 'Hoy has leído', match: /^Días leyendo/i, emoji: '📖' } };
const dayCheckOf = c => DAY_CHECKS[c.tpl] || (/^leer más$/i.test(c.name || '') ? DAY_CHECKS.leer : null);
const dayCheckStreak = c => { const set = new Set(c.checkDays || []); let d = set.has(today()) ? today() : addDays(today(), -1), n = 0; while (set.has(d)) { n++; d = addDays(d, -1); } return n; };
const fromTemplate = (t, g) => { const goal = goalOf(t.key, g); return { id: uid(), tpl: t.key, name: t.name, icon: t.icon, color: t.color, sub: goal ? goal.sub : t.sub, levels: goal ? goal.levels() : t.levels(), goal: goal ? goal.key : undefined, bank: t.bank ? { goal: null, entries: [] } : undefined }; };
function defaultRoutines() {
  return [
    { id: uid(), name: 'En casa', exercises: [exercise('Flexiones', 3, 8, 15, 'reps'), exercise('Sentadillas', 3, 15, 25, 'reps'), exercise('Fondos en silla', 3, 8, 15, 'reps'), exercise('Plancha', 3, 0, 0, 'seg')] },
    { id: uid(), name: 'Cardio', exercises: [exercise('Saltar a la comba', 3, 0, 0, 'min'), exercise('Correr', 1, 0, 0, 'run')] },
    { id: uid(), name: 'Gimnasio A', exercises: [exercise('Sentadilla', 3, 8, 12), exercise('Press banca', 3, 8, 12), exercise('Remo con barra', 3, 8, 12), exercise('Curl de bíceps', 2, 10, 15, 'peso', 1)] },
    { id: uid(), name: 'Gimnasio B', exercises: [exercise('Peso muerto rumano', 3, 8, 12), exercise('Press militar', 3, 8, 12), exercise('Jalón al pecho', 3, 8, 12), exercise('Extensión de tríceps', 2, 10, 15, 'peso', 1)] },
  ];
}
const claseMins = r => (r.clase.plan || []).reduce((a, b) => a + (+b[1] || 0), 0);
/** Clase guardada: la última duración que apuntaste o, si no, la suma del plan. */
const claseDefault = r => { const last = [...S.sessions].reverse().find(x => x.routine === r.id && x.mins); return last ? last.mins : claseMins(r); };
// Rutinas ya montadas para añadir con un toque
const ROUTINE_CATS = { casa: '🏠 En casa', gym: '🏋️ Gimnasio', cali: '🤸 Calistenia', cardio: '🏃 Cardio', clases: '🥊 Clases', movilidad: '🧘 Movilidad y baile' };
const ROUTINE_TEMPLATES = [
  // Clases: cada día es distinta, así que solo apuntas el tiempo; el plan es orientativo
  { key: 'boxeo1', cat: 'clases', emoji: '🥊', name: 'Boxeo', sub: 'Clase: apuntas el tiempo y ya', ex: () => [], clase: { act: 'Boxeo', int: 'fuerte', plan: [['Calentamiento y comba', 10], ['Sombra y técnica', 10], ['Saco', 15], ['Manoplas o por parejas', 10], ['Físico y core', 10], ['Estiramientos', 5]] } },
  { key: 'clase_otra', cat: 'clases', emoji: '🎟️', name: 'Clase dirigida', sub: 'Spinning, crossfit, zumba…: solo el tiempo', ex: () => [], clase: { act: 'Clase', int: 'media', plan: [['Calentamiento', 10], ['Parte principal', 35], ['Vuelta a la calma', 10]] } },
  { key: 'casa1', cat: 'casa', emoji: '🏠', name: 'Casa · Cuerpo entero', sub: 'Sin material, 30 minutos', ex: () => [
    exercise('Flexiones', 3, 8, 15, 'reps'), exercise('Sentadillas', 3, 15, 25, 'reps'), exercise('Zancadas', 3, 10, 16, 'reps'),
    exercise('Fondos en silla', 3, 8, 15, 'reps'), exercise('Puente de glúteo', 3, 12, 20, 'reps'), exercise('Plancha', 3, 0, 0, 'seg')] },
  { key: 'casa2', cat: 'casa', emoji: '🔥', name: 'Casa · HIIT', sub: 'Rápida y que cansa', ex: () => [
    exercise('Burpees', 4, 8, 15, 'reps'), exercise('Mountain climbers', 4, 0, 0, 'seg'), exercise('Jumping jacks', 4, 0, 0, 'seg'),
    exercise('Sentadillas con salto', 4, 10, 20, 'reps'), exercise('Plancha', 3, 0, 0, 'seg')] },
  { key: 'casa3', cat: 'casa', emoji: '🎯', name: 'Casa · Abdomen', sub: 'Core en 15 minutos', ex: () => [
    exercise('Abdominales', 3, 15, 25, 'reps'), exercise('Elevación de piernas', 3, 10, 15, 'reps'), exercise('Plancha lateral', 3, 0, 0, 'seg'),
    exercise('Hollow hold', 3, 0, 0, 'seg'), exercise('Bicicleta abdominal', 3, 20, 30, 'reps')] },
  { key: 'casa4', cat: 'casa', emoji: '🏋️', name: 'Casa · Con mancuernas', sub: 'Si tienes un par en casa', ex: () => [
    exercise('Sentadilla goblet', 3, 10, 15), exercise('Press de hombro con mancuernas', 3, 8, 12, 'peso', 1), exercise('Remo con mancuerna', 3, 8, 12, 'peso', 1),
    exercise('Peso muerto rumano con mancuernas', 3, 10, 15), exercise('Curl de bíceps', 3, 10, 15, 'peso', 1)] },
  { key: 'gym1', cat: 'gym', emoji: '🔁', name: 'Gym · Full body', sub: '3 días a la semana, para empezar', ex: () => [
    exercise('Sentadilla', 3, 8, 12), exercise('Press banca', 3, 8, 12), exercise('Jalón al pecho', 3, 8, 12),
    exercise('Peso muerto rumano', 3, 8, 12), exercise('Press militar', 3, 8, 12), exercise('Plancha', 3, 0, 0, 'seg')] },
  { key: 'gym2', cat: 'gym', emoji: '➡️', name: 'Gym · Empuje', sub: 'Pecho, hombro y tríceps', ex: () => [
    exercise('Press banca', 4, 6, 10), exercise('Press inclinado con mancuernas', 3, 8, 12, 'peso', 1), exercise('Press militar', 3, 8, 12),
    exercise('Elevaciones laterales', 3, 12, 15, 'peso', 1), exercise('Extensión de tríceps', 3, 10, 15, 'peso', 1)] },
  { key: 'gym3', cat: 'gym', emoji: '⬅️', name: 'Gym · Tirón', sub: 'Espalda y bíceps', ex: () => [
    exercise('Peso muerto', 3, 5, 8), exercise('Dominadas', 3, 5, 10, 'reps'), exercise('Remo con barra', 3, 8, 12),
    exercise('Face pull', 3, 12, 15, 'peso', 1), exercise('Curl martillo', 3, 10, 12, 'peso', 1)] },
  { key: 'gym4', cat: 'gym', emoji: '🦵', name: 'Gym · Pierna', sub: 'Cuádriceps, glúteo y femoral', ex: () => [
    exercise('Sentadilla', 4, 6, 10), exercise('Prensa de piernas', 3, 10, 15, 'peso', 5), exercise('Hip thrust', 3, 8, 12),
    exercise('Curl femoral', 3, 10, 15), exercise('Elevación de gemelos', 4, 12, 20)] },
  { key: 'gym5', cat: 'gym', emoji: '💥', name: 'Gym · Torso', sub: 'Para hacer torso / pierna 4 días', ex: () => [
    exercise('Press banca', 4, 6, 10), exercise('Remo con barra', 4, 6, 10), exercise('Press militar', 3, 8, 12),
    exercise('Jalón al pecho', 3, 8, 12), exercise('Curl de bíceps', 2, 10, 15, 'peso', 1), exercise('Extensión de tríceps', 2, 10, 15, 'peso', 1)] },
  { key: 'cali1', cat: 'cali', emoji: '🤸', name: 'Calistenia · Base', sub: 'Para empezar o volver a coger el ritmo', ex: () => [
    exercise('Flexiones', 3, 8, 15, 'reps'), exercise('Dominadas australianas', 3, 6, 12, 'reps'), exercise('Fondos en banco', 3, 8, 15, 'reps'),
    exercise('Sentadillas', 3, 15, 25, 'reps'), exercise('Plancha', 3, 0, 0, 'seg'), exercise('Hollow hold', 3, 0, 0, 'seg')] },
  { key: 'cali2', cat: 'cali', emoji: '💪', name: 'Calistenia · Empuje', sub: 'Pecho, hombro y tríceps', ex: () => [
    exercise('Fondos en paralelas', 4, 6, 12, 'reps'), exercise('Flexiones diamante', 3, 8, 15, 'reps'), exercise('Pike push-ups', 3, 6, 12, 'reps'),
    exercise('Flexiones arqueras', 3, 4, 8, 'reps'), exercise('Pino contra la pared', 3, 0, 0, 'seg')] },
  { key: 'cali3', cat: 'cali', emoji: '🧗', name: 'Calistenia · Tirón', sub: 'Espalda y bíceps', ex: () => [
    exercise('Dominadas', 4, 4, 10, 'reps'), exercise('Chin-ups', 3, 5, 10, 'reps'), exercise('Remo invertido', 3, 8, 15, 'reps'),
    exercise('Elevación de piernas colgado', 3, 6, 12, 'reps'), exercise('Colgarse de la barra', 3, 0, 0, 'seg')] },
  { key: 'cali4', cat: 'cali', emoji: '🦵', name: 'Calistenia · Piernas y core', sub: 'Sin máquinas', ex: () => [
    exercise('Sentadilla búlgara', 3, 8, 12, 'reps'), exercise('Pistol squat asistida', 3, 4, 8, 'reps'), exercise('Zancadas con salto', 3, 8, 12, 'reps'),
    exercise('Puente de glúteo a una pierna', 3, 8, 15, 'reps'), exercise('L-sit', 3, 0, 0, 'seg'), exercise('Dragon flag negativas', 3, 3, 6, 'reps')] },
  { key: 'cali5', cat: 'cali', emoji: '⭐', name: 'Calistenia · Skills', sub: 'Trucos: muscle-up, front lever, pino…', ex: () => [
    exercise('Muscle-up negativas', 3, 3, 6, 'reps'), exercise('Front lever tuck', 4, 0, 0, 'seg'), exercise('Back lever tuck', 3, 0, 0, 'seg'),
    exercise('Pino libre (intentos)', 5, 0, 0, 'seg'), exercise('Planche lean', 3, 0, 0, 'seg')] },
  { key: 'cardio1', cat: 'cardio', emoji: '🏃', name: 'Cardio · Correr', sub: 'Una salida: apuntas distancia y tiempo', ex: () => [exercise('Correr', 1, 0, 0, 'run')] },
  { key: 'cardio2', cat: 'cardio', emoji: '🪢', name: 'Cardio · Comba', sub: 'Rondas de comba y burpees', ex: () => [exercise('Saltar a la comba', 5, 0, 0, 'min'), exercise('Burpees', 3, 8, 12, 'reps')] },
  { key: 'cardio3', cat: 'cardio', emoji: '🚴', name: 'Cardio · Bici y core', sub: 'Bici estática o de calle + abdomen', ex: () => [exercise('Bici', 1, 0, 0, 'min'), exercise('Plancha', 3, 0, 0, 'seg'), exercise('Abdominales', 3, 15, 25, 'reps')] },
  { key: 'mov1', cat: 'movilidad', emoji: '🧘', name: 'Movilidad · Estirar', sub: '15 minutos para soltar el cuerpo', ex: () => [
    exercise('Estiramiento de isquios', 2, 0, 0, 'seg'), exercise('Estiramiento de cadera', 2, 0, 0, 'seg'), exercise('Gato-camello', 2, 8, 12, 'reps'),
    exercise('Apertura de pecho', 2, 0, 0, 'seg'), exercise('Sentadilla profunda', 2, 0, 0, 'seg')] },
  { key: 'baile1', cat: 'movilidad', emoji: '💃', name: 'Baile · Técnica', sub: 'Calentar, técnica y coreo', ex: () => [
    exercise('Cardio de baile', 1, 0, 0, 'min'), exercise('Aislamientos', 3, 0, 0, 'min'), exercise('Giros', 3, 8, 12, 'reps'),
    exercise('Footwork', 3, 0, 0, 'min'), exercise('Pasadas de coreografía', 4, 1, 3, 'reps'), exercise('Estiramientos de baile', 1, 0, 0, 'min')] },
];
const reward = (name, cost) => ({ id: uid(), name, cost });
const defaultRewards = () => [
  reward('Ir al cine', 250),
  reward('Comprarme algo pequeño que me apetezca (hasta 20 €)', 400),
  reward('Algo para el skate (ruedas, lija, rodamientos…)', 700),
  reward('Algo para grabar (filtro, micro, accesorio…)', 900),
  reward('Comprarme eso que llevo tiempo queriendo (hasta 60 €)', 1500),
  reward('Concierto o plan especial', 2000),
];
// Premios de ejemplo de la versión anterior: si siguen sin tocar, se cambian por los nuevos
const OLD_REWARDS = ['Un café o un snack fuera', 'Tarde de videojuegos o serie', 'Un día libre de entreno sin culpa', 'Cena fuera o pedir comida', 'Un capricho (ropa, algo para el skate…)'];
const defaultState = () => ({ v: 5, name: '', onboarded: false, color: '#C7B5FF', look: Character.randomLook(), photo: null, xpDays: {}, wardrobe: [], wins: [], recapSeen: null, nudgesSent: {}, weight: { start: null, goal: null, log: [] }, train: [], sessions: [], routines: defaultRoutines(), campaigns: defaultCampaigns(),
  daily: {}, activity: {}, rewards: defaultRewards(), purchases: [], unequipped: [] });

/** Pone al día datos guardados por versiones anteriores. */
function migrate(s) {
  // Nutrición: el diario nuevo sustituye a las macros sueltas (lo apuntado pasa a Picoteo con sus valores)
  if (!s.food) s.food = { goal: null, prof: {}, days: {}, foods: {}, recipes: {}, recent: [], cache: {} };
  ['prof', 'days', 'foods', 'recipes', 'cache'].forEach(k => { if (!s.food[k]) s.food[k] = {}; }); if (!s.food.recent) s.food.recent = [];
  if (s.macros && !s.food.fromMacros) {
    if (s.macros.goal && !s.food.goal) s.food.goal = Object.assign({ fib: 0, water: 2000 }, s.macros.goal);
    Object.entries(s.macros.log || {}).forEach(([d, list]) => { const day = s.food.days[d] = s.food.days[d] || { items: [], water: 0 }; (list || []).forEach(e => day.items.push({ id: e.id || uid(), meal: 'pic', fid: null, name: e.n || 'Comida', grams: 0, qtyTxt: 'rápido', n: { kcal: e.kcal > 0 ? +e.kcal : Math.round((+e.p || 0) * 4 + (+e.c || 0) * 4 + (+e.g || 0) * 9), p: +e.p || 0, c: +e.c || 0, g: +e.g || 0, fib: 0, sug: 0, salt: 0 }, at: 0 })); });
    s.food.fromMacros = true;
  }
  // Estilo nuevo: una vez, todo el mundo pasa al tono Aventura (luego cada uno puede volver al suyo en el perfil)
  if (!s.toneAventura) { s.tone = 'aventura'; s.toneAventura = true; }
  // Cosas que cuestan y no se pueden hacer cada día valen más desde el reajuste (solo lo que se haga a partir de ahí)
  (s.campaigns || []).forEach(c => c.levels.forEach(l => l.missions.forEach(m => {
    if (m.type !== 'count' || m.unitNew) return;
    if (c.id === 'carnet' && /clases pr[aá]cticas/i.test(m.name)) m.unitNew = { from: BALANCE_CUTOFF, unit: 20 };
    if (/sesiones de 45 minutos/i.test(m.name)) m.unitNew = { from: BALANCE_CUTOFF, unit: 10 };
  })));
  (s.campaigns || []).forEach(c => c.id === 'carnet' && c.levels.forEach(l => l.missions.forEach(m => {
    if (m.type !== 'count' || m.unit) return;
    if (/tests de pr[aá]ctica/i.test(m.name)) { m.unit = 3; m.xp = m.target * 3; }
    if (/clases pr[aá]cticas/i.test(m.name)) { m.unit = 5; m.xp = m.target * 5; }
  })));
  // Una sola vez: los tests y clases que ya estaban hechos cuentan como de hoy, para que se vean también en la semana
  (s.campaigns || []).forEach(c => c.id === 'carnet' && c.levels.forEach(l => l.missions.forEach(m => {
    if (m.type !== 'count' || !m.unit || m.backfilled) return;
    const logged = Object.values(m.log || {}).reduce((a, n) => a + n, 0), missing = Math.min(m.count, m.target) - logged;
    if (missing > 0) { m.log = m.log || {}; const d = dateKey(new Date()); m.log[d] = (m.log[d] || 0) + missing; }
    m.backfilled = true;
  })));
  if (!s.routines) {
    s.routines = defaultRoutines();
    const body = s.campaigns.find(c => c.tracker === 'body');
    if (body && body.levels[1] && !body.levels.some(l => l.missions.some(m => m.auto === 'prs'))) body.levels[1].missions.push(auto('Récords personales', 60, 'prs', { target: 5 }));
  }
  s.sessions = s.sessions || [];
  // v3: fuera correos y trabajos
  s.campaigns = s.campaigns.filter(c => c.tracker !== 'leads' && c.tracker !== 'jobs');
  delete s.leads; delete s.jobs; delete s.active;
  const defaultColors = { carnet: 'orange', fisico: 'lime' };
  s.campaigns.forEach((c, i) => { c.color = c.color || defaultColors[c.id] || COLORS[i % COLORS.length]; });
  s.routines.forEach(r => r.exercises.forEach(x => { if (x.name === 'Sentadillas sin peso') x.name = 'Sentadillas'; }));
  // v4: misiones diarias, tienda y objetos equipables
  s.daily = s.daily || {}; s.activity = s.activity || {};
  s.rewards = s.rewards || defaultRewards(); s.purchases = s.purchases || []; s.unequipped = s.unequipped || [];
  // v5: premios nuevos (cine y compras) si los de ejemplo no se habían cambiado
  if ((s.v || 0) < 5 && s.rewards.every(r => OLD_REWARDS.includes(r.name))) s.rewards = defaultRewards();
  // Perfil para el ranking: nombre, color y XP por día (para la liga semanal)
  if (s.onboarded === undefined) s.onboarded = !!s.name;
  s.color = colorHex(s.color); s.xpDays = s.xpDays || {};
  // Personaje propio (el antiguo preset fijo pasa a ser un personaje normal para personalizar)
  if (!s.look || s.look.preset === 'axis') s.look = Character.randomLook();
  delete s.look.preset; delete s.look.star;
  s.look = Character.upgrade(s.look); // personaje por capas (v2)
  // Armario especial, semanas ganadas, cierre del lunes visto y cañas enviadas
  s.wardrobe = s.wardrobe || []; s.wins = s.wins || []; s.recapSeen = s.recapSeen || null; s.nudgesSent = s.nudgesSent || {}; s.feedSent = s.feedSent || {}; s.shields = s.shields || 0; s.shielded = s.shielded || []; s.coinLog = s.coinLog || []; s.duelsSettled = s.duelsSettled || {}; s.duelBase = s.duelBase || {}; s.vouchersDone = s.vouchersDone || {}; s.rivals = s.rivals || []; fairCampaigns(s); s.dailyItems = s.dailyItems || []; s.dailyDone = s.dailyDone || {}; s.passed = s.passed || {}; if (s.rivalsOnly === undefined) s.rivalsOnly = true; if (s.avatarUrl === undefined) s.avatarUrl = null; s.avatarReq = s.avatarReq || null; s.avatarRefunds = s.avatarRefunds || []; s.groupWins = s.groupWins || {};
  // Regalo: un escudo de racha para todos (una sola vez)
  if (!s.gift1 && s.onboarded) { s.gift1 = today(); s.shields = (s.shields || 0) + 1; s.giftNew = true; }
  if (s.photo === undefined) s.photo = null;
  s.v = 5;
  return s;
}

/* =========================================================
   4. Estado: datos guardados + estado de la interfaz
   ========================================================= */
let S = migrate(storage.get(STORAGE.state) || defaultState());
const ui = {
  view: 'home', editing: false, open: {}, armed: null,
  addingCampaign: false, newIcon: 'star', newColor: 'pink',
  draft: storage.get(STORAGE.draft), sync: 'local', exForm: null, account: false,
  bossHit: null,
  ranking: null, rankingState: 'idle', rankTab: 'week', onboardCamps: { fisico: true, carnet: false }, profileExtras: true, prevCols: true, lookTab: 'cara', playerId: null, nudgeQueue: [], ideas: null, ideasState: 'idle', feed: null, feedState: 'idle', duels: null, duelsState: 'idle', vouchers: null, vouchersState: 'idle', invite: null, duelForm: { metric: 'xp', stake: 50 }, isAdmin: false, ideaKind: 'campana',
};

/* =========================================================
   5. Cálculos derivados
   ========================================================= */
const lastKg = () => { const l = S.weight.log; return l.length ? l[l.length - 1].kg : null; };

// Récords: cada serie se puntúa según su tipo (kg y repes, solo repes, tiempo o carrera)
const oneRepMax = s => (+s.kg || 0) * (1 + s.r / 30) + s.r * 0.01;
function setScore(s) {
  if (s.km != null) return (+s.km || 0) * 1000 - (+s.t || 0) * 0.01;
  if (s.t != null) return +s.t || 0;
  if ((+s.kg || 0) > 0) return oneRepMax(s) + 1000;
  return +s.r || 0;
}
function exerciseStats(exId) {
  let best = null, last = null, records = 0, bestScore = 0;
  for (const session of S.sessions) {
    const sets = session.ex[exId];
    if (!sets || !sets.length) continue;
    last = { d: session.d, sets };
    const top = sets.reduce((a, b) => (setScore(b) > setScore(a) ? b : a));
    if (setScore(top) > bestScore + 0.001) { if (best) records++; bestScore = setScore(top); best = top; }
  }
  return { best, last, records };
}
function totalRecords() {
  const ids = new Set();
  S.sessions.forEach(s => Object.keys(s.ex).forEach(id => ids.add(id)));
  let n = 0; ids.forEach(id => { n += exerciseStats(id).records; });
  return n;
}

// Hucha de una campaña (ahorro, casa): aportaciones de cada uno y lo que falta
const campOfMission = m => S.campaigns.find(c => c.levels.some(l => l.missions.includes(m)));
const bankTotal = c => Math.round((c.bank ? c.bank.entries : []).filter(e => !e.del).reduce((a, e) => a + (+e.amt || 0), 0));
const euros = n => Math.round(n).toLocaleString('es-ES') + ' €';
// Misiones automáticas: valor actual de cada contador
const COUNTERS = { train: () => S.train.length, prs: totalRecords, dance: () => S.sessions.filter(isDanceSession).length, run: () => S.sessions.filter(isRunSession).length };
function autoProgress(m) {
  const w = S.weight, cur = lastKg();
  switch (m.auto) {
    case 'wstart': return w.start != null ? 1 : 0;
    case 'wgoal': return w.goal != null ? 1 : 0;
    case 'wloss': return w.start == null || cur == null ? 0 : clamp((w.start - cur) / m.kg);
    case 'savegoal': { const c = campOfMission(m); return c && c.bank && c.bank.goal ? 1 : 0; }
    case 'save': { const c = campOfMission(m); return c && c.bank && c.bank.goal ? clamp(bankTotal(c) / (c.bank.goal * (m.pct || 1))) : 0; }
    case 'wreach': return w.start == null || w.goal == null || cur == null || w.start <= w.goal ? 0 : clamp((w.start - cur) / (w.start - w.goal));
    default: return COUNTERS[m.auto] ? clamp(autoDone(m) / autoGoal(m)) : 0;
  }
}
const clamp = v => Math.max(0, Math.min(1, v));
// En una fase evolucionada los contadores empiezan desde donde estabas (m.from), no desde cero
const autoDone = m => Math.max(0, COUNTERS[m.auto]() - (m.from || 0));
const autoGoal = m => Math.max(1, m.target - (m.from || 0));
const progress = m => (m.type === 'count' ? clamp(m.count / m.target) : m.type === 'auto' ? autoProgress(m) : m.done ? 1 : 0);
const isDone = m => progress(m) >= 1;
// Misiones que se repiten (tests, clases…): cada vez da su XP, no solo al terminar
const unitXP = m => m.unit || Math.max(1, Math.round(m.xp / Math.max(1, m.target || 1)));
const unitAt = (m, d) => (m.unitNew && d >= m.unitNew.from ? m.unitNew.unit : unitXP(m));
function missionXP(m) {
  if (m.linked || m.carried) return 0;   // linked: la XP ya la dio el entreno · carried: ya contada antes de cambiar de objetivo
  if (m.type !== 'count') return isDone(m) ? m.xp : 0;
  const n = Math.min(m.count || 0, m.target);
  if (!m.unitNew) return n * unitXP(m);
  const fresh = Math.min(n, Object.entries(m.log || {}).reduce((a, [d, k]) => a + (d >= m.unitNew.from ? k : 0), 0));
  return n * unitXP(m) + fresh * (m.unitNew.unit - unitXP(m));
}
const missionMaxXP = m => (m.type === 'count' ? m.target * (m.unitNew ? m.unitNew.unit : unitXP(m)) : m.xp);
/** Apunta en qué día se hizo cada repetición (para la XP de la semana). */
function countLog(m, delta, date = logDate()) {
  const log = (m.log = m.log || {});
  if (delta > 0) { log[date] = (log[date] || 0) + delta; return; }
  const days = Object.keys(log).filter(d => log[d] > 0).sort();
  const d = days.includes(date) ? date : days.pop(); if (d) { log[d]--; if (!log[d]) delete log[d]; }
}
const avg = list => (list.length ? list.reduce((a, m) => a + progress(m), 0) / list.length : 0);
const levelProgress = l => avg(l.missions);
const campaignProgress = c => avg(c.levels.flatMap(l => l.missions));
// Niveles de fases anteriores (tras evolucionar al jefe): ya no se ven en el camino pero su XP sigue contando
const levelsAll = c => [...(c.past || []).flatMap(p => p.levels), ...(c.kept ? [{ id: 'kept', name: '', missions: c.kept }] : []), ...c.levels];
const allMissions = () => S.campaigns.flatMap(c => levelsAll(c).flatMap(l => l.missions));
function currentLevelIndex(c) {
  const i = c.levels.findIndex(l => !(l.missions.length && levelProgress(l) >= 1));
  return i < 0 ? c.levels.length - 1 : i;
}
function totalXP() {
  return trainXP() + totalRecords() * XP.record + allMissions().reduce((a, m) => a + missionXP(m), 0) + chestTotals().xp + dailyItemsXP() + groupTotals().xp;
}
// ---------- Cada día: cosas propias que hacer o tomar a diario (pastilla, creatina, apuntar la comida…) ----------
const DAILY_PRESETS = [['💊', 'Tomar la pastilla'], ['🥤', 'Tomar la creatina'], ['🍽️', 'Apuntar lo que como'], ['💧', 'Beber 2 litros de agua'], ['🍊', 'Vitaminas'], ['🧴', 'Skincare'], ['📖', 'Leer 10 minutos'], ['🦷', 'Hilo dental']];
const DAILY_EMOJIS = ['💊', '🥤', '🍽️', '💧', '🍊', '🧴', '📖', '🦷', '🧘', '🚶', '😴', '✍️', '🎸', '🌱'];
/** Cada cosa diaria da un poco de XP (como mucho 5 al día cuentan), para que se note sin poder abusar. */
function dailyItemsXP() { return Object.values(S.dailyDone).reduce((a, ids) => a + Math.min(5, ids.length) * XP.daily, 0); }
function dailyItemStreak(id) {
  const d = new Date(); if (!(S.dailyDone[today()] || []).includes(id)) d.setDate(d.getDate() - 1);
  let n = 0; while ((S.dailyDone[dateKey(d)] || []).includes(id)) { n++; d.setDate(d.getDate() - 1); }
  return n;
}
// ---------- XP de entrenar: según el tiempo y la intensidad de cada sesión ----------
// Desde el 23/11/2026 cada sesión cuenta por sus minutos e intensidad (lo de antes se queda a 5 XP por día entrenado).
const TRAIN_CUTOFF = '2026-11-23';
const INTENSITY = {
  suave: { label: '🚶 Suave', hint: 'Caminar, estirar, yoga', xpm: 0.15 },
  media: { label: '💪 Media', hint: 'Fuerza, bici, técnica de baile', xpm: 0.3 },
  fuerte: { label: '🔥 Fuerte', hint: 'Correr, comba, HIIT, partido, bailar coreos', xpm: 0.45 },
};
// El baile cuenta como fuerte (coreos, clases, ensayos): mueve todo el cuerpo y cansa como correr. Si es solo técnica o estirar, se puede bajar a media o suave.
const INTENSE_WORDS = /correr|carrera|comba|cuerda|hiit|burpee|f[uú]tbol|boxeo|nataci[oó]n|nadar|escalada|baloncesto|sprint|crossfit|spinning|mountain|baile|bailar|danza|coreo|zumba|dance|salsa|bachata|hip ?hop|reggaet[oó]n|ballet/i;
const SOFT_WORDS = /caminar|andar|paseo|estir|yoga|movilidad|respira|meditar/i;
/** Intensidad que se le supone a una actividad o rutina si no la has elegido. */
function guessIntensity(name, exNames = []) {
  const all = [name || '', ...exNames].join(' ');
  if (INTENSE_WORDS.test(all) && !/fuerza|press|sentadilla|peso muerto/i.test(all)) return 'fuerte';
  if (SOFT_WORDS.test(all) && !exNames.some(n => !SOFT_WORDS.test(n))) return 'suave';
  return 'media';
}
/** Minutos de una sesión: los que apuntaste, o una estimación por las series que hiciste. */
function sessionMinutes(se) {
  if (se.mins) return Math.min(180, se.mins);
  let m = 0;
  Object.entries(se.ex || {}).forEach(([id, sets]) => {
    const x = findExercise(id), k = x ? x.kind : 'reps';
    sets.forEach(st => { m += k === 'min' ? (st.t || 0) : k === 'run' ? (st.t || (st.km || 0) * 6) : k === 'seg' ? (st.t || 0) / 60 + 1.5 : 2.5; });
  });
  return Math.min(180, Math.round(m));
}
const sessionIntensity = se => se.int || guessIntensity(se.activity || se.rname, Object.keys(se.ex || {}).map(id => (findExercise(id) || {}).name || ''));
/** XP de una sesión: minutos (hasta 2 h) × intensidad. Como mínimo 2. Los récords suman aparte. */
// Sparring o combate: cada round es esfuerzo máximo, así que suma aparte de los minutos de la clase
const COMBAT_RE = /boxeo|\bbox|kick|muay|thai|mma|judo|jiu|bjj|lucha|karate|taekwondo|krav|sparring|combate/i;
const ROUND_XP = 4;
const sessionXP = se => Math.max(2, Math.round(Math.min(120, sessionMinutes(se)) * INTENSITY[sessionIntensity(se)].xpm)) + Math.min(12, se.rounds || 0) * ROUND_XP;
/** XP del día: lo que pasa de 60 cuenta la mitad, para que se pueda entrenar varias veces sin que se dispare. */
const dayXPfrom = raw => (raw <= 60 ? raw : 60 + Math.round((raw - 60) / 2));
function trainByDay() {
  const days = {};
  S.train.forEach(d => { days[d] = days[d] || { marked: true, ses: [] }; days[d].marked = true; });
  S.sessions.forEach(se => { (days[se.d] = days[se.d] || { marked: false, ses: [] }).ses.push(se); });
  const out = {};
  Object.entries(days).forEach(([d, v]) => {
    if (d < TRAIN_CUTOFF) { out[d] = v.marked ? XP.train : 0; return; }
    const raw = v.ses.reduce((a, se) => a + sessionXP(se), 0) + (v.ses.length ? 0 : (v.marked ? XP.train : 0));
    out[d] = dayXPfrom(raw);
  });
  return out;
}
const trainXP = () => Object.values(trainByDay()).reduce((a, n) => a + n, 0);
function levelOf(xp) { let L = 1; while (xpForLevel(L + 1) <= xp) L++; return L; }
/** Una sola racha para todo: días seguidos haciendo algo (entrenar, un hábito, una misión…). Los escudos la salvan. */
function streak() { return activeStreak(); }
/* ---------- Juego: diarias, cofres, monedas, ánimo del personaje y jefes ---------- */
const hash = str => [...str].reduce((h, ch) => (h * 31 + ch.charCodeAt(0)) >>> 0, 7);
const dayOf = (s, date = today()) => (s.daily[date] = s.daily[date] || {});
function chestTotals() {
  return Object.values(S.daily).reduce((t, d) => (d.chest ? { xp: t.xp + d.chest.xp, coins: t.coins + d.chest.coins } : t), { xp: 0, coins: 0 });
}
/** Apunta que hoy se ha avanzado (o deshecho) algo en una campaña: alimenta las diarias y el ánimo. */
function logActivity(s, cid, delta) {
  const day = (s.activity[logDate()] = s.activity[logDate()] || {});
  day[cid] = Math.max(0, (day[cid] || 0) + delta);
}

/** Las misiones de un día: 6 opciones (siempre las mismas para esa fecha) y con hacer 3 cualesquiera se abre el cofre.
 *  Las campañas en espera no salen, para que un día sin clase de prácticas no te deje sin cofre. */
const QUEST_NEED = 3, QUEST_OPTIONS = 6;
const normTxt = t => String(t || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const HABIT_WORDS = { agua: /agua|hidrat/, dormir: /dormir|duerm|sueno|acostar/, estirar: /estir|movilidad|yoga/, caminar: /camin|andar|paseo|pasos/, comida: /comida sana|comer sano|cocinar|verdura|ensalada/, pantalla: /movil|pantalla|redes/ };
function dailyQuests(date = today()) {
  const seed = hash(date), quests = S.dailyItems.map(i => ({ key: 'di:' + i.id, kind: 'item', id: i.id }));
  const body = S.campaigns.find(c => c.tracker === 'body');
  if (body) quests.push({ key: 'train', kind: 'train' });
  const open = seededShuffle(S.campaigns.filter(c => c.tracker !== 'body' && !c.paused && campaignProgress(c) < 1), seed);
  open.slice(0, 2).forEach(c => quests.push({ key: 'adv:' + c.id, kind: 'advance', cid: c.id }));
  // Un hábito genérico no sale si ya tienes uno tuyo parecido (nunca dos veces «beber agua»)
  const mine = S.dailyItems.map(i => normTxt(i.name)).join(' | ');
  const pool = HABITS.filter(h => !HABIT_WORDS[h.key] || !HABIT_WORDS[h.key].test(mine)).map(h => ({ key: h.key, kind: 'habit', label: h.label }));
  if (body && S.weight.goal != null && !/\bpes(ar|o)/.test(mine)) pool.unshift({ key: 'weigh', kind: 'weigh' });
  let n = seed;
  // Tus cosas de cada día van primero; los hábitos genéricos solo rellenan hasta 6
  while (quests.length < QUEST_OPTIONS && pool.length) { quests.push(pool.splice(n % pool.length, 1)[0]); n = Math.floor(n / 7) + 3; }
  return quests;
}
const questsDone = (date = today()) => dailyQuests(date).filter(q => questDone(q, date)).length;
const questsMet = (date = today()) => questsDone(date) >= QUEST_NEED;
function questDone(q, date = today()) {
  switch (q.kind) {
    case 'train': return S.train.includes(date);
    case 'advance': return ((S.activity[date] || {})[q.cid] || 0) > 0;
    case 'weigh': return S.weight.log.some(p => p.d === date);
    case 'item': return (S.dailyDone[date] || []).includes(q.id);
    default: return !!((S.daily[date] || {}).habits || {})[q.key];
  }
}
function questText(q) {
  if (q.kind === 'item') {
    const i = S.dailyItems.find(x => x.id === q.id) || {}, st = dailyItemStreak(q.id);
    return { title: `${i.emoji || '✅'} ${i.name || ''}`, sub: `${st > 1 ? `🔥 ${st} días seguidos` : 'Tuyo, de cada día'}${i.hour != null ? ` · aviso a las ${i.hour}:00` : ''}` };
  }
  if (q.kind === 'train') return ui.logDay ? { title: 'Entrenar', sub: 'Márcalo si entrenaste ese día' } : { title: 'Entrena hoy', sub: 'Una rutina, correr o comba: lo que te apetezca' };
  if (q.kind === 'weigh') return { title: 'Pésate', sub: 'Apúntalo en Físico' };
  if (q.kind === 'advance') {
    const c = findCampaign(q.cid), l = c && c.levels[currentLevelIndex(c)], next = l && l.missions.find(m => !isDone(m));
    return { title: `Avanza en ${c ? c.name : 'una campaña'}`, sub: next ? `Por ejemplo: ${next.name}` : 'Marca cualquier misión' };
  }
  return { title: q.label, sub: 'Márcalo tú cuando lo hagas' };
}

// Monedas: se ganan jugando y se gastan en la tienda
function coinsEarned() {
  const fromMissions = allMissions().reduce((a, m) => a + Math.round(missionXP(m) * (m.type === 'count' || (m.doneAt && m.doneAt >= COINS_CUTOFF_MS) ? COINS.missionShare : COINS_OLD.missionShare)), 0);
  const fromTrain = Object.entries(trainByDay()).reduce((a, [d, xp]) => a + (d < COINS_CUTOFF ? (xp ? COINS_OLD.train : 0) : d < TRAIN_CUTOFF ? (xp ? COINS.train : 0) : Math.max(xp ? 1 : 0, Math.round(xp * 0.15))), 0);
  return fromMissions + fromTrain + totalRecords() * COINS.record + chestTotals().coins + groupTotals().coins + S.coinLog.reduce((a, c) => a + c.amount, 0);
}
const chestReady = () => !(S.daily[today()] || {}).chest && questsMet();
const coinsSpent = () => S.purchases.reduce((a, p) => a + p.cost, 0);
const coins = () => Math.max(0, coinsEarned() - coinsSpent());

// Ánimo del personaje según lo que has hecho estos días
function activeDays() {
  const days = new Set([...S.train, ...S.weight.log.map(p => p.d), ...S.sessions.map(x => x.d), ...S.shielded]);
  Object.entries(S.activity).forEach(([d, v]) => { if (Object.values(v).some(n => n > 0)) days.add(d); });
  Object.entries(S.daily).forEach(([d, v]) => { if (v.chest || Object.values(v.habits || {}).some(Boolean)) days.add(d); });
  Object.entries(S.dailyDone || {}).forEach(([d, ids]) => { if (ids && ids.length) days.add(d); });
  return days;
}
function mood() {
  const days = activeDays(), t = today(), d = new Date();
  const activeToday = days.has(t);
  if (!activeToday) d.setDate(d.getDate() - 1);
  let run = 0; while (days.has(dateKey(d))) { run++; d.setDate(d.getDate() - 1); }
  const last = [...days].sort().pop();
  const idle = last ? Math.round((new Date(t + 'T12:00') - new Date(last + 'T12:00')) / 864e5) : null;
  const left = Math.max(0, QUEST_NEED - questsDone()), chest = (S.daily[t] || {}).chest;
  if (activeToday && chest) return { kind: 'proud', line: run >= 2 ? `Cofre abierto y ${run} días seguidos. Así sí.` : 'Cofre de hoy abierto. Mañana más.' };
  if (activeToday && run >= 3) return { kind: 'fire', line: `${run} días seguidos. ${left ? `Te ${left === 1 ? 'queda 1 misión' : 'quedan ' + left + ' misiones'} para el cofre.` : 'Abre el cofre.'}` };
  if (activeToday) return { kind: 'happy', line: left ? `Buen arranque. Te ${left === 1 ? 'queda 1 misión' : 'quedan ' + left + ' misiones'} para el cofre.` : '¡3 misiones hechas! Abre el cofre.' };
  if (idle != null && idle >= 2) return { kind: 'tired', line: `Llevamos ${idle} días parados… Una misión pequeña y arrancamos.` };
  if (run >= 2) return { kind: 'idle', line: `Racha de ${run} días en juego. Haz una misión hoy y la salvas.` };
  return { kind: 'idle', line: idle === 1 ? 'Ayer bien. ¿Seguimos hoy?' : '¿Empezamos? Tus misiones de hoy están aquí abajo.' };
}
/** Objetos que tienes: los que ya tenías por nivel cuando llegó la elección, y los que has elegido en cada nivel. */
function ensureItems() {
  if (S.itemsFrom != null) return;
  const L = levelOf(totalXP());
  S.itemsFrom = L; S.itemsBase = ITEMS.filter(i => i.level <= L).map(i => i.key); S.itemPicks = S.itemPicks || {};
}
const ownedItems = () => { ensureItems(); return new Set([...(S.itemsBase || []), ...Object.values(S.itemPicks || {})]); };
const seededShuffle = (arr, seed) => { const a = arr.slice(); let h = seed * 2654435761 >>> 0; for (let i = a.length - 1; i > 0; i--) { h = Math.imul(h ^ (h >>> 15), 2246822519) >>> 0; const j = h % (i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
/** Niveles en los que aún te toca elegir objeto, y las 3 opciones de cada uno. */
function pendingPicks() {
  ensureItems();
  const L = levelOf(totalXP()), own = ownedItems(), out = [];
  for (let l = S.itemsFrom + 1; l <= L; l++) if (!S.itemPicks[l]) out.push(l);
  return out.filter(() => ALL_ITEMS.some(i => !own.has(i.key)));
}
const pickOptions = l => { const own = ownedItems(); return seededShuffle(ALL_ITEMS.filter(i => !own.has(i.key)), l * 7919).slice(0, 3); };
// Cada mano lleva una sola cosa (y a los pies, una mascota o cosa): si hay dos, se queda la última conseguida
const wearing = () => {
  const own = ownedItems(), used = {};
  return ALL_ITEMS.filter(i => i.wearable && own.has(i.key) && !S.unequipped.includes(i.key)).map(i => i.key).slice(0, SHOW_MAX);
};

// Jefe final: el último nivel de cada campaña; los niveles anteriores le quitan vida
// Vida del jefe en puntos: la XP de todas las misiones de la campaña.
// Cada misión le quita lo que vale (las grandes pegan más) y, en Físico, cada entreno le pega además el doble de su XP.
// Antes era la media de misiones: un entreno apenas le quitaba 1 de 100.
function boss(c) {
  if (c.levels.length < 2) return null;
  const last = c.levels[c.levels.length - 1], all = c.levels.flatMap(l => l.missions), before = c.levels.slice(0, -1).flatMap(l => l.missions);
  if (!before.length) return null;
  const max = Math.max(1, Math.round(all.reduce((a, m) => a + missionMaxXP(m), 0)));
  const since = (c.past || []).length ? c.past[c.past.length - 1].at : '';
  const train = c.tracker === 'body' ? 2 * (S.sessions.filter(se => se.d >= since).reduce((a, se) => a + sessionXP(se), 0) + S.train.filter(d => d >= since && !S.sessions.some(se => se.d === d)).length * 10) : 0;   // el entreno pega doble
  const dmg = all.reduce((a, m) => a + progress(m) * missionMaxXP(m), 0) + train;
  const defeated = last.missions.length > 0 && levelProgress(last) >= 1;
  const pts = defeated ? 0 : Math.max(0, Math.round(max - dmg));
  const left = before.filter(m => !isDone(m)).length;
  return { level: last, hp: pts / max, pts, max, defeated, left, target: (last.missions.find(m => !isDone(m)) || last.missions[0] || {}).name };
}
const bossPts = c => { const b = boss(c); return b && !b.defeated ? b.pts : null; };

// Liga semanal: XP ganada desde el lunes, a partir de la XP guardada cada día
function mondayKey(date = new Date()) { const d = new Date(date); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return dateKey(d); }
/** Récords de fuerza conseguidos desde una fecha (cada uno da XP). */
function recordsSince(date) {
  const best = {}; let n = 0;
  S.sessions.slice().sort((a, b) => (a.d < b.d ? -1 : a.d > b.d ? 1 : 0)).forEach(se => Object.entries(se.ex).forEach(([id, sets]) => {
    if (!sets || !sets.length) return;
    const top = Math.max(...sets.map(setScore));
    if (best[id] != null && top > best[id] + 0.001 && se.d >= date) n++;
    if (best[id] == null || top > best[id]) best[id] = top;
  }));
  return n;
}
/** XP ganada desde una fecha, sumando cada cosa por el día en que se hizo.
 *  (Antes se restaban fotos del total y, al cambiar cómo se cuenta la XP, la semana se quedaba en 0.) */
function xpSince(date, until) { return Object.values(xpParts(date, until)).reduce((a, n) => a + n, 0); }
/** Lo mismo que xpSince pero separado por de dónde sale: cada campaña, entrenos, cofres, diarias y récords. */
function xpParts(date, until) {
  const from = new Date(date + 'T00:00').getTime(), to = until ? new Date(until + 'T00:00').getTime() : Infinity;
  const inRange = d => d >= date && (!until || d < until);
  const out = {}, add = (k, v) => { if (v) out[k] = (out[k] || 0) + v; };
  S.campaigns.forEach(c => {
    const name = c.name || 'Campaña';
    levelsAll(c).forEach(l => l.missions.forEach(m => {
      if (m.type === 'count') { Object.entries(m.log || {}).forEach(([d, n]) => { if (inRange(d)) add(name, n * unitAt(m, d)); }); return; }
      if (m.type !== 'auto' && isDone(m) && m.doneAt && m.doneAt >= from && m.doneAt < to) add(name, m.xp);
    }));
  });
  Object.entries(trainByDay()).forEach(([d, v]) => { if (inRange(d)) add('Entrenos', v); });
  Object.entries(S.daily).forEach(([d, v]) => { if (v.chest && inRange(d)) add('Cofres', v.chest.xp); });
  Object.entries(S.dailyDone).forEach(([d, ids]) => { if (inRange(d)) add('Diarias', Math.min(5, ids.length) * XP.daily); });
  add('Récords', (recordsSince(date) - (until ? recordsSince(until) : 0)) * XP.record);
  Object.entries(S.groupWins || {}).forEach(([d, v]) => { if (inRange(d)) add('Reto de grupo', v.xp); });
  return out;
}
/** De dónde ha sacado la XP de esta semana alguien del ranking (lo publica cada uno en su perfil). */
const weekPartsOf = r => {
  if (r.me) return Object.entries(xpParts(mondayKey())).sort((a, b) => b[1] - a[1]);
  const wx = r.look && r.look.wx;
  return wx && wx.w === mondayKey() && Array.isArray(wx.p) ? wx.p : [];
};
function weekXP() {
  return xpSince(mondayKey());
}
const chestsThisWeek = () => Object.entries(S.daily).filter(([d, v]) => d >= mondayKey() && v.chest).length;
function activeStreak() {
  const days = activeDays(), d = new Date();
  if (!days.has(today())) d.setDate(d.getDate() - 1);
  let n = 0; while (days.has(dateKey(d))) { n++; d.setDate(d.getDate() - 1); }
  return n;
}
/** ¿Está desbloqueada una prenda especial? Devuelve también cómo se consigue. */
function unlockState(key) {
  const def = Character.PREMIUM[key];
  if (!def) return { ok: true };
  if (def.level) return { ok: levelOf(totalXP()) >= def.level, how: `Sale en el nivel ${def.level}`, short: `Nv ${def.level}` };
  if (def.cost) return { ok: S.wardrobe.includes(key), how: `Se compra en la tienda por ${def.cost} monedas`, short: `${def.cost}`, cost: def.cost };
  if (def.streak) return { ok: S.wardrobe.includes(key) || activeStreak() >= def.streak, how: `Se gana con una racha de ${def.streak} días`, short: `Racha ${def.streak}` };
  if (def.how === 'duel') return { ok: S.wardrobe.includes(key) || Object.values(S.duelsSettled).includes('win'), how: 'Se gana ganando un duelo', short: 'Duelo' };
  return { ok: S.wins.length > 0, how: 'Se gana quedando primero en una liga semanal', short: 'Gana' };
}
const lastMondayKey = () => { const d = new Date(); d.setDate(d.getDate() - 7); return mondayKey(d); };
const xpBefore = date => { const k = Object.keys(S.xpDays).filter(d => d < date).sort().pop(); return k ? S.xpDays[k] : 0; };
const myPrevWeekXP = () => xpSince(lastMondayKey(), mondayKey());
function daysLeftInWeek() { return 7 - ((new Date().getDay() + 6) % 7); }

function weekDays() {
  const now = new Date(), dow = (now.getDay() + 6) % 7, monday = new Date(now);
  monday.setDate(now.getDate() - dow);
  return Array.from({ length: 7 }, (_, i) => { const d = new Date(monday); d.setDate(monday.getDate() + i); return { date: d, key: dateKey(d), isToday: i === dow }; });
}

// Progresión de ejercicios
const KIND_LABEL = { seg: 's', min: 'min' };
function setText(s) {
  if (s.km != null) return `${fmt(s.km)} km en ${fmt(s.t)} min`;
  if (s.t != null) return `${fmt(s.t)} ${KIND_LABEL[s.u] || 's'}`;
  if ((+s.kg || 0) > 0) return `${s.r} repes con ${fmt(s.kg)} kg`;
  return `${s.r} repes sin peso`;
}
function scheme(x) {
  if (x.kind === 'peso' || x.kind === 'reps') return `${x.sets}×${x.repMin}-${x.repMax}${x.kind === 'reps' ? ' repes' : ''}`;
  if (x.kind === 'run') return 'carrera';
  return `${x.sets} series en ${x.kind === 'seg' ? 'segundos' : 'minutos'}`;
}
const blankSet = x => ({ peso: { kg: '', r: '' }, reps: { r: '', kg: '' }, run: { km: '', t: '' } }[x.kind] || { t: '', u: x.kind });
const FIRST_TIME = {
  peso: x => `Primera vez: busca un peso con el que hagas ${x.repMin}-${x.repMax} repes con buena técnica`,
  reps: x => `Primera vez: haz las que puedas con buena técnica, objetivo ${x.repMax}`,
  seg: () => 'Primera vez: aguanta lo que puedas y apúntalo',
  min: () => 'Primera vez: apunta cuánto aguantas en cada ronda',
  run: () => 'Primera vez: apunta distancia y tiempo, sin pasarte',
};
/** Qué toca hoy en un ejercicio: series prerrellenadas y consejo de progresión. */
function nextSession(x) {
  const last = exerciseStats(x.id).last, sets = Math.max(1, x.sets || 1);
  if (!last) return { rows: Array.from({ length: sets }, () => (x.kind === 'peso' && x.startKg ? { kg: String(x.startKg), r: '' } : blankSet(x))), tip: FIRST_TIME[x.kind](x), levelUp: false };
  const copy = () => last.sets.map(s => Object.assign({}, s));
  const allAtTop = last.sets.length >= x.sets && last.sets.every(s => s.r >= x.repMax);
  switch (x.kind) {
    case 'peso': {
      if (!allAtTop) return { rows: copy(), tip: `Mismo peso, intenta sumar repes hasta ${x.repMax}`, levelUp: false };
      const kg = Math.round((Math.max(...last.sets.map(s => +s.kg || 0)) + x.step) * 100) / 100;
      return { rows: Array.from({ length: sets }, () => ({ kg, r: x.repMin })), tip: `Toca subir: ${fmt(kg)} kg`, levelUp: true };
    }
    case 'reps':
      return allAtTop
        ? { rows: copy(), tip: `Ya llegas a ${x.repMax}: añade algo de peso, una serie más o una variante más difícil`, levelUp: true }
        : { rows: copy(), tip: 'Intenta 1 repe más en cada serie', levelUp: false };
    case 'seg': case 'min': {
      const best = Math.max(...last.sets.map(s => +s.t || 0));
      const goal = x.kind === 'seg' ? Math.ceil(best * 1.1 / 5) * 5 : Math.ceil(best * 1.1 * 2) / 2;
      return { rows: copy(), tip: `Objetivo: ${fmt(goal)} ${KIND_LABEL[x.kind]} en alguna serie`, levelUp: false };
    }
    default:
      return { rows: copy(), tip: `Última: ${setText(last.sets[0])}. Un poco más de distancia o lo mismo más rápido`, levelUp: false };
  }
}
/** Convierte lo escrito en la sesión en series válidas, descartando las vacías. */
function parseSet(kind, s) {
  if (kind === 'peso') { const r = parseInt(s.r, 10); return r > 0 ? { kg: num(s.kg) || 0, r } : null; }
  if (kind === 'reps') { const r = parseInt(s.r, 10), kg = num(s.kg); return r > 0 ? (kg > 0 ? { r, kg } : { r }) : null; }
  if (kind === 'run') { const km = num(s.km); return km > 0 ? { km, t: num(s.t) || 0 } : null; }
  const t = num(s.t); return t > 0 ? { t, u: kind } : null;
}

/* =========================================================
   6. Guardado: local + nube
   ========================================================= */
const CONFIG = window.APP_CONFIG || {};
const cloud = { client: null, user: null, timer: null, pending: false, queued: null, channel: null };

function setSync(state) {
  ui.sync = state;
  const el = document.getElementById('sync');
  if (el) { el.dataset.s = state; el.title = SYNC_LABEL[state]; el.setAttribute('aria-label', SYNC_LABEL[state]); }
}
const isTyping = () => { const a = document.activeElement; return !!a && (a.tagName === 'INPUT' || a.tagName === 'SELECT'); };
const stamp = s => s.updatedAt || 0;

/** Guarda en el dispositivo y, si hay sesión, sube a Supabase poco después. */
/** Lo que se gana por racha o duelo se queda para siempre aunque luego pierdas la racha. */
function grantUnlocks() {
  Object.entries(Character.PREMIUM).forEach(([key, def]) => {
    if ((def.streak || def.how === 'duel') && !S.wardrobe.includes(key) && unlockState(key).ok) { S.wardrobe.push(key); setTimeout(() => toast(`🎁 Nueva prenda desbloqueada: ${def.name}`), 1500); }
  });
}
let duelSyncTimer = null;
function persist() {
  grantUnlocks();
  if (avisos.endpoint) { clearTimeout(pushTimer); pushTimer = setTimeout(pushSync, 2000); }
  if (ui.duels) { clearTimeout(duelSyncTimer); duelSyncTimer = setTimeout(syncDuels, 1500); }
  S.updatedAt = Date.now();
  S.xpDays[today()] = totalXP();
  storage.set(STORAGE.state, S);
  if (cloud.user) schedulePush();
}
function schedulePush(delay = 800) {
  cloud.pending = true; setSync('saving');
  clearTimeout(cloud.timer);
  cloud.timer = setTimeout(push, delay);
}
async function push() {
  const { error } = await cloud.client.from('saves').upsert({ user_id: cloud.user.id, state: S, updated_at: new Date(stamp(S) || Date.now()).toISOString() });
  cloud.pending = false;
  if (error) { ui.syncErr = error.message || String(error.code || 'error'); setSync('error'); setTimeout(() => cloud.user && schedulePush(0), 15000); } else { ui.syncErr = null; setSync('cloud'); publishProfile(); }
}

/* ---------- Ranking: cada uno publica su perfil y todos ven la tabla ---------- */
const missingColumn = e => e && (e.code === 'PGRST204' || e.code === '42703' || /column/i.test(e.message || ''));
const missingTable = e => e && (e.code === '42P01' || e.code === 'PGRST205' || /does not exist|schema cache/i.test(e.message || ''));
async function publishProfile() {
  if (!cloud.user || !S.onboarded || !S.name) return;
  const xp = totalXP();
  const row = { user_id: cloud.user.id, name: S.name.slice(0, 24), color: S.color, level: levelOf(xp), xp,
    week: mondayKey(), week_xp: weekXP(), streak: activeStreak(), chests_week: chestsThisWeek(), updated_at: new Date().toISOString() };
  const extras = { photo: S.photo, look: Object.assign({}, S.look, { items: wearing(), avatar: S.avatarUrl || null, wx: { w: mondayKey(), p: Object.entries(xpParts(mondayKey())).sort((a, b) => b[1] - a[1]).slice(0, 8) }, wk: groupMine(), gw: Object.keys(S.groupWins || {}).slice(-30), np: npPub(), td: { d: today(), left: Math.max(0, QUEST_NEED - questsDone()), chest: !!(S.daily[today()] || {}).chest, active: activeDays().has(today()) } }) }, prev = { prev_week: lastMondayKey(), prev_week_xp: myPrevWeekXP() };
  // Si a la tabla le faltan columnas (SQL sin ejecutar), se publica lo que se pueda
  const tries = [[ui.profileExtras, ui.prevCols], [ui.profileExtras, false], [false, false]].filter(([e, p], i, a) => i === 0 || (e !== a[0][0] || p !== a[0][1]));
  let error = null;
  for (const [withExtras, withPrev] of tries) {
    ({ error } = await cloud.client.from('profiles').upsert(Object.assign({}, row, withExtras ? extras : {}, withPrev ? prev : {})));
    if (!error || !missingColumn(error)) { if (!error && (ui.profileExtras !== withExtras || ui.prevCols !== withPrev)) { ui.profileExtras = withExtras; ui.prevCols = withPrev; render(); } break; }
  }
  if (missingTable(error)) { ui.rankingState = 'missing'; render(); }
  if (!error) publishRoutines();
}
// Rutinas compartidas: cada uno publica las suyas (sin «Otros ejercicios») para que los demás puedan copiarlas
const routineSig = r => r.name + '|' + r.exercises.map(x => x.name + x.sets + x.repMin + x.repMax).join(',');
const DEFAULT_SIGS = new Set(defaultRoutines().map(routineSig));   // las que trae la app sin tocar no se comparten (las tiene todo el mundo)
const shareableRoutines = () => S.shareRoutines === false ? [] : S.routines.filter(r => !r.other && r.exercises.length && !DEFAULT_SIGS.has(routineSig(r))).slice(0, 15)
  .map(r => ({ name: r.name.slice(0, 40), ex: r.exercises.slice(0, 15).map(x => ({ name: x.name, kind: x.kind, sets: x.sets, repMin: x.repMin, repMax: x.repMax, step: x.step, startKg: x.startKg || null })) }));
let routinesSent = '';
async function publishRoutines() {
  if (!cloud.user || ui.routinesCol === false) return;
  const list = shareableRoutines(), key = JSON.stringify(list);
  if (key === routinesSent) return;
  const { error } = await cloud.client.from('profiles').update({ routines: list }).eq('user_id', cloud.user.id);
  if (error && missingColumn(error)) ui.routinesCol = false; else if (!error) routinesSent = key;
}
async function loadSharedRoutines() {
  if (!cloud.user || ui.routinesCol === false || ui.sharedLoading) return;
  ui.sharedLoading = true;
  const { data, error } = await cloud.client.from('profiles').select('user_id,name,color,routines').limit(200);
  ui.sharedLoading = false;
  if (error) { if (missingColumn(error)) { ui.routinesCol = false; render(); } return; }
  ui.sharedRoutines = data || []; render();
}
let rankingTimer = null;
async function loadRanking() {
  if (!cloud.user) return;
  const cols = 'user_id,name,color,level,xp,week,week_xp,streak,chests_week';
  const tries = [[ui.profileExtras, ui.prevCols], [ui.profileExtras, false], [false, false]];
  let data = null, error = null;
  for (const [withExtras, withPrev] of tries) {
    ({ data, error } = await cloud.client.from('profiles').select(cols + (withExtras ? ',photo,look' : '') + (withPrev ? ',prev_week,prev_week_xp' : '')).limit(200));
    if (!error || !missingColumn(error)) { ui.profileExtras = withExtras; ui.prevCols = withPrev; break; }
  }
  if (error) { ui.rankingState = missingTable(error) ? 'missing' : 'error'; render(); return; }
  ui.ranking = data; ui.rankingState = 'ok';
  npScheduleNotify();
  if (!isTyping()) render();
  maybeShowRecap();
}
function listenRanking() {
  if (cloud.rankChannel) cloud.client.removeChannel(cloud.rankChannel);
  cloud.rankChannel = cloud.client.channel('ranking')
    .on('postgres_changes', { event: '*', schema: 'public', table: 'profiles' }, () => { clearTimeout(rankingTimer); rankingTimer = setTimeout(loadRanking, 400); })
    .subscribe();
}
/* ---------- Escudo de racha: si un día fallas, se gasta solo y tu racha sigue ---------- */
const SHIELD_COST = 250, SHIELD_MAX = 3;
function useShields() {
  if (!S.onboarded || !S.shields) return;
  const days = activeDays(), d = new Date(), gap = [];
  d.setDate(d.getDate() - 1);
  while (!days.has(dateKey(d)) && gap.length < 7) { gap.push(dateKey(d)); d.setDate(d.getDate() - 1); }
  if (!gap.length || gap.length > S.shields || !days.has(dateKey(d))) return;
  const kept = (() => { let n = 0; const k = new Date(d); while (days.has(dateKey(k))) { n++; k.setDate(k.getDate() - 1); } return n; })();
  update(s => { s.shielded.push(...gap); s.shields -= gap.length; }, { reward: false });
  setTimeout(() => toast(`🛡️ ${gap.length === 1 ? 'Un escudo ha salvado' : gap.length + ' escudos han salvado'} tu racha de ${kept} ${kept === 1 ? 'día' : 'días'}`), 900);
}

/* ---------- Campañas dobles: una campaña entre dos, con las mismas misiones y el mismo jefe ---------- */
// Cada uno guarda su copia (para la XP, que se llevan los dos) y se sincroniza con la tabla shared_campaigns,
// que solo pueden leer sus dos miembros. Al juntar copias gana lo último que se tocó de cada misión.
const LOCAL_KEYS = ['shared', 'panels', 'paused', 'checkDays'];
// Supabase (jsonb) devuelve las claves en otro orden: para comparar hay que ordenarlas, o parece que siempre cambia
const stable = v => JSON.stringify(v, (k, x) => (x && typeof x === 'object' && !Array.isArray(x) ? Object.keys(x).sort().reduce((o, key) => (o[key] = x[key], o), {}) : x));
const sharedPayload = c => { const o = {}; Object.keys(c).forEach(k => { if (!LOCAL_KEYS.includes(k)) o[k] = c[k]; }); return JSON.parse(JSON.stringify(o)); };
function mergeShared(a, b) {
  if (!b || !b.levels) return a;
  const base = (b.structAt || 0) > (a.structAt || 0) ? b : a, other = base === a ? b : a;
  const om = new Map(other.levels.flatMap(l => l.missions).map(m => [m.id, m]));
  const out = Object.assign({}, base, { levels: base.levels.map(l => Object.assign({}, l, { missions: l.missions.map(m => { const o = om.get(m.id); return o && (o.at || 0) > (m.at || 0) ? o : m; }) })) });
  if (a.bank || b.bank) {
    const ba = a.bank || { entries: [] }, bb = b.bank || { entries: [] }, ents = new Map();
    [...ba.entries, ...bb.entries].forEach(e => { const k = ents.get(e.id); if (!k || (e.at || 0) > (k.at || 0)) ents.set(e.id, e); });
    const g = (bb.goalAt || 0) > (ba.goalAt || 0) ? bb : ba;
    out.bank = { goal: g.goal || ba.goal || bb.goal || null, goalAt: g.goalAt || 0, entries: [...ents.values()].sort((x, y) => (x.at || 0) - (y.at || 0)) };
  }
  return JSON.parse(JSON.stringify(out));
}
function applySharedLocal(c, data) {
  const keep = {}; LOCAL_KEYS.forEach(k => { if (c[k] !== undefined) keep[k] = c[k]; });
  Object.keys(c).forEach(k => delete c[k]);
  Object.assign(c, data, keep);
}
const sharedSig = c => JSON.stringify([c.name, c.color, c.icon, c.goal, (c.past || []).length, c.levels.map(l => [l.id, l.name, l.missions.map(m => [m.id, m.name, m.target, m.xp])])]);
const sharedSnap = () => new Map(S.campaigns.filter(c => c.shared).map(c => [c.id, { s: sharedSig(c), b: JSON.stringify(c.bank || null), m: new Map(c.levels.flatMap(l => l.missions).map(m => [m.id, JSON.stringify(m)])) }]));
/** Tras un cambio mío: marca qué misiones he tocado y lo sube. */
function stampShared(snap) {
  const now = Date.now();
  S.campaigns.forEach(c => {
    const b = c.shared && snap.get(c.id); if (!b) return;
    let dirty = false;
    c.levels.forEach(l => l.missions.forEach(m => { if (b.m.get(m.id) !== JSON.stringify(m)) { m.at = now; dirty = true; } }));
    if (sharedSig(c) !== b.s) { c.structAt = now; dirty = true; }
    if (JSON.stringify(c.bank || null) !== b.b) dirty = true;
    if (dirty) queuePush(c.id);
  });
}
const pushTimers = {};
function queuePush(id) { clearTimeout(pushTimers[id]); pushTimers[id] = setTimeout(() => pushShared(id), 700); }
async function pushShared(id) {
  const c = S.campaigns.find(x => x.id === id);
  if (!c || !c.shared || !cloud.user || !cloud.client) return;
  const { data: row, error } = await cloud.client.from('shared_campaigns').select('data').eq('id', c.shared.id).maybeSingle();
  if (error || !row) return;
  const merged = mergeShared(sharedPayload(c), row.data);
  applySharedLocal(c, merged); persist();
  if (stable(merged) === stable(row.data)) return;   // ya estaba igual: no reescribir (si no, los dos móviles se contestan sin fin)
  await cloud.client.from('shared_campaigns').update({ data: merged, updated_at: new Date().toISOString() }).eq('id', c.shared.id);
}
async function loadShared() {
  if (!cloud.user) return;
  const { data, error } = await cloud.client.from('shared_campaigns').select('*').order('created_at');
  if (error) { ui.sharedState = missingTable(error) ? 'missing' : 'error'; return; }
  ui.sharedState = 'ok';
  const me = cloud.user.id, rows = data || [];
  let changed = false;
  ui.coopInvites = rows.filter(r => r.status === 'pending' && r.created_by !== me);
  rows.forEach(r => {
    if (r.status === 'pending' && r.created_by !== me) return;
    const other = (r.members || []).find(x => x !== me), withName = (r.names || {})[other] || 'tu compi';
    let local = S.campaigns.find(c => c.shared && c.shared.id === r.id);
    if (r.status === 'declined') {   // no se ha unido: te la quedas tú sola
      if (local) { toast(`${withName} no se ha unido a «${local.name}». Sigue siendo tuya`); delete local.shared; changed = true; cloud.client.from('shared_campaigns').delete().eq('id', r.id).then(() => {}); }
      return;
    }
    if (!local) { S.campaigns.push(Object.assign(JSON.parse(JSON.stringify(r.data)), { shared: { id: r.id, with: other, withName, status: r.status } })); changed = true; return; }
    const before = stable(sharedPayload(local)), doneBefore = local.levels.flatMap(l => l.missions).filter(isDone).length;
    if (local.shared.status !== r.status) { if (r.status === 'active' && r.created_by === me) setTimeout(() => toast(`🤝 ${withName} se ha unido a «${local.name}»`), 600); local.shared.status = r.status; changed = true; }
    local.shared.withName = withName;
    const merged = mergeShared(sharedPayload(local), r.data);
    if (stable(merged) !== before) {
      applySharedLocal(local, merged); changed = true;
      if (local.levels.flatMap(l => l.missions).filter(isDone).length > doneBefore) setTimeout(() => toast(`🤝 ${withName} ha avanzado en «${local.name}»`), 800);
    }
    if (stable(merged) !== stable(r.data)) queuePush(local.id);   // yo tenía algo que el otro no
  });
  // Si el otro dejó la campaña (ya no existe), te la quedas tú sola
  S.campaigns.forEach(c => { if (c.shared && c.shared.status === 'active' && !rows.some(r => r.id === c.shared.id)) { toast(`${c.shared.withName} ha dejado «${c.name}». Sigue siendo tuya`); delete c.shared; changed = true; } });
  if (changed) { persist(); if (!isTyping()) render(); }
  else if (ui.coopInvites.length && !isTyping()) render();
}
let sharedTimer = null;
function listenShared() {
  if (cloud.sharedChannel) cloud.client.removeChannel(cloud.sharedChannel);
  cloud.sharedChannel = cloud.client.channel('shared')
    .on('postgres_changes', { event: '*', schema: 'public', table: 'shared_campaigns' }, () => { clearTimeout(sharedTimer); sharedTimer = setTimeout(loadShared, 500); })
    .subscribe();
}
/** Crea la campaña doble y le llega la invitación al otro (hasta que acepta, solo la ves tú). */
async function startShared(c, partnerId) {
  const r = (ui.ranking || []).find(x => x.user_id === partnerId);
  if (!r || !cloud.user) return;
  const id = (crypto.randomUUID && crypto.randomUUID()) || ([1e7] + -1e3 + -4e3 + -8e3 + -1e11).replace(/[018]/g, x => (x ^ crypto.getRandomValues(new Uint8Array(1))[0] & 15 >> x / 4).toString(16));
  c.id = 'sh_' + id; c.structAt = Date.now();
  const { error } = await cloud.client.from('shared_campaigns').insert({ id, members: [cloud.user.id, r.user_id], names: { [cloud.user.id]: S.name || 'Yo', [r.user_id]: r.name }, data: JSON.parse(JSON.stringify(c)), created_by: cloud.user.id, status: 'pending' });
  if (error) { toast(missingTable(error) ? 'Falta preparar las campañas dobles en Supabase' : 'No se pudo crear la campaña doble'); return; }
  Object.assign(ui, { coopWith: null, addingCampaign: false, view: c.id, editing: false });
  update(s => s.campaigns.push(Object.assign(c, { shared: { id, with: r.user_id, withName: r.name, status: 'pending' } })), { reward: false });
  notify(r.user_id, 'invite', '🤝 Campaña doble', `${S.name} te invita a «${c.name}» juntos`);
  scrollTop0(); toast(`🤝 Invitación enviada a ${r.name}`);
}
/** Aviso al entrar: una vez la novedad de las campañas dobles, y cada invitación nueva que te llegue. */
function viewCoopSheet() {
  if (!S.onboarded || !cloud.user || ui.sharedState !== 'ok' || ui.qmark || ui.qlog || ui.startPick) return '';
  const seen = S.coopSeen || [], inv = (ui.coopInvites || []).find(r => !seen.includes(r.id));
  if (inv) { const from = (inv.names || {})[inv.created_by] || 'Alguien';
    return html`<div class="sheet-bg" data-act="coopSheetClose" data-id="${inv.id}"></div><section class="sheet coop-sheet" role="dialog" aria-label="Invitación a una campaña doble"><div class="sheet-grip"></div>
      <div class="coop-hero">${ic('doble', 'huge')}</div><h3>${esc(from)} quiere hacer una campaña contigo</h3>
      <p class="coop-camp">«${esc(inv.data.name)}»</p>
      <p class="hint">Tendréis las mismas misiones y el mismo jefe. Cualquiera de los dos puede marcar, lo veis al momento y la XP os la lleváis los dos.</p>
      <div class="edit-row"><button class="btn primary wide" data-act="coopAccept" data-id="${inv.id}">Unirme</button><button class="btn ghost" data-act="coopDecline" data-id="${inv.id}">No, gracias</button></div>
      <button class="btn ghost sm" data-act="coopSheetClose" data-id="${inv.id}">Decidirlo luego</button></section>`; }
  const mates = (ui.ranking || []).filter(r => r.user_id !== cloud.user.id);
  if (S.coopNews || !mates.length) return '';
  return html`<div class="sheet-bg" data-act="coopSheetClose"></div><section class="sheet coop-sheet" role="dialog" aria-label="Novedad: campañas dobles"><div class="sheet-grip"></div>
    <div class="coop-hero">${ic('doble', 'huge')}</div><span class="label">Novedad</span><h3>Campañas dobles</h3>
    <p>Ahora puedes hacer una campaña con quien quieras del grupo: las mismas misiones, el mismo jefe y la XP para los dos.</p>
    <p class="hint">Por ejemplo: ahorrar para algo juntos, preparar una carrera, aprender un idioma o captar clientes. Al crear una campaña, elige con quién en «¿Con quién?».</p>
    <div class="edit-row"><button class="btn primary wide" data-act="coopTry">Crear una</button><button class="btn ghost" data-act="coopSheetClose">Luego</button></div></section>`;
}
function viewCoopInvites() {
  const list = ui.coopInvites || [];
  if (!list.length) return '';
  return list.map(r => { const from = (r.names || {})[r.created_by] || 'Alguien';
    return html`<section class="panel coop-inv"><b>${ic('doble')} ${esc(from)} te invita a una campaña doble</b><small>«${esc(r.data.name)}»: mismas misiones y mismo jefe para los dos. La XP os la lleváis los dos.</small>
      <div class="edit-row"><button class="btn primary" data-act="coopAccept" data-id="${r.id}">Unirme</button><button class="btn ghost" data-act="coopDecline" data-id="${r.id}">No, gracias</button></div></section>`; }).join('');
}
/* ---------- Duelos 1 contra 1: una semana, quien más XP o más entrenos, con monedas en juego ---------- */
const DUEL_METRIC = { xp: { name: 'Más XP', desc: 'más XP', unit: 'XP' }, entrenos: { name: 'Más días entrenados', desc: 'más días entrenados', unit: 'entrenos' }, forma: { name: 'Reto de forma', desc: 'quién se pone más en forma', unit: 'pts' } };
/* ---------- Reto de forma: gana quien más % de SUS objetivos cumpla ---------- */
// Cada uno pone sus objetivos (peso, grasa, músculo, entrenos, cardio). Se compara el % del camino hecho por cada uno,
// así es justo aunque uno pese 92 y tenga que bajar 15 kg y otro pese 80 y solo quiera recomponer.
const FIT_PARTS = {
  peso: { name: 'Peso', how: 'Cuánto del camino hacia tu peso objetivo llevas. Si ya empiezas dentro de tu rango, no cuenta (solo resta si te sales).' },
  grasa: { name: '% de grasa', how: 'Cuánto has bajado de lo que te propusiste bajar.' },
  musculo: { name: '% de músculo', how: 'Cuánto has subido de lo que te propusiste subir.' },
  entrenos: { name: 'Entrenos', how: 'Días entrenados frente a los que te propusiste en todo el reto.' },
  cardio: { name: 'Cardio', how: 'Días con cardio (correr, boxeo, CrossFit, bici, comba…) frente a los que te propusiste.' },
};
const FIT_WEEKS = [4, 8, 12];
const isFit = d => d && d.metric === 'forma';
const fitCfg = d => Object.assign({ weeks: 8, parts: ['peso', 'grasa', 'musculo', 'entrenos', 'cardio'], bet: '' }, (d && d.config) || {});
const fitEndFor = (cfg, start) => cfg.end && cfg.end > addDays(start, 6) ? addDays(cfg.end, 1) : addDays(start, (cfg.weeks || 8) * 7);
const fitGoal = d => (S.fitGoals || {})[d.id] || null;
const fitGoalEditable = d => !fitGoal(d) || d.status === 'pending' || today() < addDays(d.start_day || today(), 7);
const CARDIO_TYPES = ['cardio', 'correr', 'boxeo', 'crossfit', 'natacion', 'futbol', 'baloncesto', 'artes', 'baile', 'bici'];
const isCardio = se => se.int === 'fuerte' || CARDIO_TYPES.includes(se.qtype) || INTENSE_WORDS.test((se.rname || '') + ' ' + (se.activity || ''));
/** Medición de partida: la última de los 14 días antes de empezar, o si no la primera después. */
function fitBase(field, start, end) {
  const log = S.weight.log.filter(p => p[field] != null);
  const before = log.filter(p => p.d <= start && p.d >= addDays(start, -14)).pop();
  return before || log.find(p => p.d >= start && p.d < end) || null;
}
const clamp01 = x => Math.max(0, Math.min(1, x));
function fitScore(d, until) {
  const c = fitCfg(d), g = fitGoal(d), start = d.start_day, end = d.end_day, upto = until || today();
  const weeks = Math.max(1, (dayNum(end) - dayNum(start)) / 7);
  const lastIn = field => S.weight.log.filter(p => p[field] != null && p.d <= upto && p.d < end).pop() || null;
  const parts = {};
  c.parts.forEach(k => {
    if (!g) { parts[k] = { pct: 0, ok: false }; return; }
    if (k === 'peso') {
      const a = fitBase('kg', start, end), b = lastIn('kg') || a; if (!a || g.wMin == null) { parts[k] = { pct: 0, ok: false }; return; }
      const lo = Math.min(g.wMin, g.wMax ?? g.wMin), hi = Math.max(g.wMin, g.wMax ?? g.wMin);
      let pct, skip = false;
      // Si ya empiezas dentro de tu rango, el peso no cuenta (solo resta si te sales): si no, sería un 100% regalado
      if (a.kg >= lo && a.kg <= hi) { skip = b.kg >= lo && b.kg <= hi; pct = skip ? 1 : clamp01(1 - Math.min(Math.abs(b.kg - lo), Math.abs(b.kg - hi)) / 2); }
      else { const t = a.kg > hi ? hi : lo; pct = clamp01((a.kg - b.kg) / (a.kg - t)); }
      parts[k] = { pct, ok: true, skip, txt: `${b.kg - a.kg > 0 ? '+' : b.kg - a.kg < 0 ? '−' : ''}${fmt(Math.abs(b.kg - a.kg))} kg`, goal: a.kg >= lo && a.kg <= hi ? `mantenerse en ${fmt(lo)}–${fmt(hi)} kg` : `${a.kg > hi ? 'bajar' : 'subir'} ${fmt(Math.abs((a.kg > hi ? hi : lo) - a.kg))} kg` };
      return;
    }
    if (k === 'grasa' || k === 'musculo') {
      const f = k === 'grasa' ? 'fat' : 'mus', tgt = k === 'grasa' ? g.fat : g.mus, a = fitBase(f, start, end), b = lastIn(f) || a;
      if (!a || tgt == null) { parts[k] = { pct: 0, ok: false }; return; }
      const want = k === 'grasa' ? a[f] - tgt : tgt - a[f], got = k === 'grasa' ? a[f] - b[f] : b[f] - a[f];
      const pct = want <= 0.05 ? (got >= 0 ? 1 : clamp01(1 + got / 2)) : clamp01(got / want);
      parts[k] = { pct, ok: true, txt: `${fmt(a[f])}% → ${fmt(b[f])}%`, goal: `${fmt(a[f])}% → ${fmt(tgt)}%` };
      return;
    }
    if (k === 'entrenos') {
      const n = S.train.filter(x => x >= start && x < end && x <= upto).length, need = Math.max(1, Math.round((g.tpw || 3) * weeks));
      parts[k] = { pct: clamp01(n / need), ok: true, txt: `${n} de ${need} días`, goal: `${g.tpw || 3} días/semana` };
      return;
    }
    if (k === 'cardio') {
      const days = new Set(S.sessions.filter(se => se.d >= start && se.d < end && se.d <= upto && isCardio(se)).map(se => se.d)), need = Math.max(1, Math.round((g.cpw || 2) * weeks));
      parts[k] = { pct: clamp01(days.size / need), ok: true, txt: `${days.size} de ${need} días`, goal: `${g.cpw || 2} días/semana` };
    }
  });
  const vals = Object.values(parts).filter(p => !p.skip);
  const pts = vals.length ? Math.round(vals.reduce((x, p) => x + p.pct, 0) / vals.length * 100) : 0;
  return { pts, parts };
}
/** Lo que ve el rival: % de cada objetivo y los cambios, nunca los kilos. */
function fitPublic(d) {
  const sc = fitScore(d), days = [], start = d.start_day, last = today() < d.end_day ? today() : addDays(d.end_day, -1);
  const span = Math.max(1, dayNum(last) - dayNum(start)), step = Math.max(1, Math.ceil(span / 24));
  for (let i = 0; i <= span; i += step) days.push(addDays(start, i));
  if (days[days.length - 1] !== last) days.push(last);
  const parts = {}; Object.entries(sc.parts).forEach(([k, p]) => { parts[k] = { pct: Math.round(p.pct * 100), ok: p.ok, skip: !!p.skip, txt: k === 'peso' ? undefined : p.txt, goal: p.goal }; if (k === 'peso' && p.ok) { parts[k].txt = p.txt; } });
  return { pts: sc.pts, set: !!fitGoal(d), parts, s: days.map(k => [k, fitScore(d, k).pts]) };
}

const DUEL_STAKES = [0, 50, 100, 200];
const addDays = (key, n) => { const d = new Date(key + 'T12:00'); d.setDate(d.getDate() + n); return dateKey(d); };
/** Los duelos van de lunes a domingo y siempre empiezan la semana siguiente, para que nadie salga con ventaja. */
const nextMonday = () => addDays(mondayKey(), 7);
const iAmChallenger = d => cloud.user && d.challenger === cloud.user.id;
const duelRival = d => (iAmChallenger(d) ? { id: d.opponent, name: d.opponent_name } : { id: d.challenger, name: d.challenger_name });
/** Mi marcador en un duelo: lo que he sumado entre el día de inicio y el de fin. */
function myDuelScore(d) {
  if (!d.start_day || today() < d.start_day) return 0;
  const end = d.end_day, now = today(), until = now < end ? null : end;
  if (d.metric === 'entrenos') return S.train.filter(k => k >= d.start_day && k < end).length;
  if (isFit(d)) return fitScore(d, until || undefined).pts;
  return xpSince(d.start_day, until);
}
const duelScores = d => { const mine = myDuelScore(d), theirs = iAmChallenger(d) ? d.opponent_score : d.challenger_score; return { mine, theirs: theirs || 0 }; };
async function loadDuels() {
  if (!cloud.user) return;
  const { data, error } = await cloud.client.from('duels').select('*').order('created_at', { ascending: false }).limit(30);
  if (error) { ui.duelsState = missingTable(error) ? 'missing' : 'error'; return; }
  ui.duels = (data || []).filter(d => d.challenger === cloud.user.id || d.opponent === cloud.user.id); ui.duelsState = 'ok';
  syncDuels();
  if (!isTyping()) render();
}
let duelsTimer = null;
function listenDuels() {
  if (cloud.duelChannel) cloud.client.removeChannel(cloud.duelChannel);
  cloud.duelChannel = cloud.client.channel('duels')
    .on('postgres_changes', { event: '*', schema: 'public', table: 'duels' }, () => { clearTimeout(duelsTimer); duelsTimer = setTimeout(loadDuels, 400); })
    .subscribe();
}
/** Sube mi marcador a los duelos activos y reparte las monedas de los que han terminado. */
function syncDuels() {
  if (!cloud.user || !ui.duels) return;
  ui.duels.forEach(d => {
    if (d.status !== 'active' && d.status !== 'finished') return;
    // Punto de partida de mi XP: lo que tenía al empezar el duelo (si lo veo el mismo día, lo que tengo ahora)
    if (d.metric === 'xp' && d.start_day && today() >= d.start_day && S.duelBase[d.id] == null) { S.duelBase[d.id] = today() === d.start_day ? totalXP() : xpBefore(d.start_day); persist(); }
    const field = iAmChallenger(d) ? 'challenger_score' : 'opponent_score', mine = myDuelScore(d);
    if (d.status === 'active' && isFit(d) && today() >= d.start_day) {
      const dk = iAmChallenger(d) ? 'challenger_data' : 'opponent_data', pub = fitPublic(d), was = JSON.stringify(d[dk] || {});
      if (d[field] !== mine || JSON.stringify(pub) !== was) { d[field] = mine; d[dk] = pub; cloud.client.from('duels').update({ [field]: mine, [dk]: pub }).eq('id', d.id).then(() => {}); }
    } else if (d.status === 'active' && d[field] !== mine) { d[field] = mine; cloud.client.from('duels').update({ [field]: mine }).eq('id', d.id).then(() => {}); }
    if (today() >= d.end_day && !S.duelsSettled[d.id]) {
      const { theirs } = duelScores(d), rival = duelRival(d);
      const won = mine > theirs, lost = mine < theirs;
      S.duelsSettled[d.id] = won ? 'win' : lost ? 'loss' : 'tie';
      if (d.stake && (won || lost)) S.coinLog.push({ id: uid(), d: today(), amount: won ? d.stake : -d.stake, note: `Duelo ${won ? 'ganado a' : 'perdido contra'} ${rival.name}` });
      persist();
      if (d.status === 'active') cloud.client.from('duels').update({ status: 'finished' }).eq('id', d.id).then(() => {});
      const bet = isFit(d) && fitCfg(d).bet ? ` Apuesta: ${fitCfg(d).bet}` : '';
      setTimeout(() => toast((won ? `¡Has ganado ${isFit(d) ? 'el reto de forma' : 'el duelo'} contra ${rival.name}!${d.stake ? ' +' + d.stake + ' monedas' : ''}` : lost ? `${rival.name} te ha ganado ${isFit(d) ? 'el reto de forma' : 'el duelo'}${d.stake ? ' (−' + d.stake + ' monedas)' : ''}` : `Empate con ${rival.name}`) + bet), 1200);
      if (won) postFeed('duel', isFit(d) ? `ha ganado el reto de forma contra ${rival.name} (${mine}% a ${theirs}% de sus objetivos)${fitCfg(d).bet ? ` · ${fitCfg(d).bet}` : ''}` : `ha ganado el duelo contra ${rival.name} (${mine} a ${theirs} ${DUEL_METRIC[d.metric].unit})`, 'duel:' + d.id);
    }
  });
}

/* ---------- Retos de forma en grupo: varios a la vez, cada uno con sus objetivos ---------- */
const FG_COLORS = ['#CDE59A', '#F27A2E', '#8FC7E8', '#F2C14E', '#E58FD0', '#9DE0C8', '#FF9A7A', '#B7A6FF', '#E8E3D5', '#7FD67F', '#F5B2B2', '#6FB5FF'];
const fgShim = g => ({ id: g.id, start_day: g.start_day, end_day: g.end_day, config: g.config, status: 'active' });
const fgMine = G => cloud.user && G.entries.find(e => e.user_id === cloud.user.id);
const fgIn = G => G.entries.filter(e => e.status === 'in');
const fgJoinOpen = g => g.status === 'active' && today() < addDays(g.start_day, 14) && today() < g.end_day;
async function loadFitGroups() {
  if (!cloud.user) return;
  const { data: gs, error } = await cloud.client.from('fit_groups').select('*').order('created_at', { ascending: false }).limit(20);
  if (error) { ui.fitGroupsState = missingTable(error) ? 'missing' : 'error'; return; }
  const ids = (gs || []).map(g => g.id); let ents = [];
  if (ids.length) { const r = await cloud.client.from('fit_entries').select('*').in('group_id', ids); ents = r.data || []; }
  ui.fitGroups = (gs || []).map(g => ({ g, entries: ents.filter(e => e.group_id === g.id) })); ui.fitGroupsState = 'ok';
  syncFitGroups();
  if (!isTyping()) render();
}
let fgTimer = null;
function listenFitGroups() {
  if (cloud.fgChannel) cloud.client.removeChannel(cloud.fgChannel);
  const again = () => { clearTimeout(fgTimer); fgTimer = setTimeout(loadFitGroups, 500); };
  cloud.fgChannel = cloud.client.channel('fitgroups')
    .on('postgres_changes', { event: '*', schema: 'public', table: 'fit_groups' }, again)
    .on('postgres_changes', { event: '*', schema: 'public', table: 'fit_entries' }, again).subscribe();
}
function syncFitGroups() {
  if (!cloud.user || !ui.fitGroups) return;
  ui.fitGroups.forEach(G => {
    const g = G.g, me = fgMine(G);
    if (!me || me.status !== 'in' || g.status === 'cancelled' || today() < g.start_day) return;
    const d = fgShim(g), pub = fitPublic(d);
    if (today() < g.end_day && (me.score !== pub.pts || JSON.stringify(me.data || {}) !== JSON.stringify(pub))) {
      me.score = pub.pts; me.data = pub;
      cloud.client.from('fit_entries').update({ score: pub.pts, data: pub, updated_at: new Date().toISOString() }).eq('group_id', g.id).eq('user_id', cloud.user.id).then(() => {});
    }
    if (today() >= g.end_day && !(S.fitSettled || {})[g.id]) {
      const ins = fgIn(G), top = Math.max(...ins.map(e => e.score)), winners = ins.filter(e => e.score === top);
      const won = winners.length === 1 && winners[0].user_id === cloud.user.id, lost = me.score < top;
      const place = 1 + ins.filter(e => e.score > me.score).length;
      S.fitSettled = Object.assign({}, S.fitSettled, { [g.id]: place });
      if (g.stake && (won || lost)) S.coinLog.push({ id: uid(), d: today(), amount: won ? g.stake * (ins.length - 1) : -g.stake, note: `Reto «${g.config.name || 'de forma'}»` });
      persist();
      if (g.status === 'active') cloud.client.from('fit_groups').update({ status: 'finished' }).eq('id', g.id).then(() => {});
      const bet = g.config.bet ? ` · ${g.config.bet}` : '';
      setTimeout(() => toast(won ? `🏆 ¡Has ganado el reto «${g.config.name || 'de forma'}»!${g.stake ? ` +${g.stake * (ins.length - 1)} monedas` : ''}` : `Reto «${g.config.name || 'de forma'}» acabado: has quedado ${place}º${bet}`), 1500);
      if (won) postFeed('duel', `ha ganado el reto «${g.config.name || 'de forma'}» entre ${ins.length} (${me.score}% de sus objetivos)${bet}`, 'fg:' + g.id);
    }
  });
}
function fitChartMulti(list) {
  const all = list.flatMap(x => x.s || []); if (all.length < 2) return '';
  const days = all.map(p => dayNum(p[0])), d0 = Math.min(...days), d1 = Math.max(d0 + 1, ...days);
  const hi = Math.max(10, ...all.map(p => p[1])), W = 300, H = 100;
  const X = k => 6 + (dayNum(k) - d0) / (d1 - d0) * (W - 12), Y = y => H - 8 - y / hi * (H - 16);
  return `<svg class="fit-chart" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true"><line class="zero" x1="0" x2="${W}" y1="${Y(0)}" y2="${Y(0)}"/>${list.map(x => x.s && x.s.length ? `<polyline style="stroke:${x.color};${x.me ? 'stroke-width:4' : 'opacity:.85'}" points="${x.s.map(p => `${X(p[0]).toFixed(1)},${Y(p[1]).toFixed(1)}`).join(' ')}"/>` : '').join('')}</svg>`;
}
function fgPartsTable(parts, partsData, mine) {
  return `<table class="fit-table one"><tbody>${parts.map(k => { const p = (partsData || {})[k];
    const pctv = p ? (mine ? Math.round(p.pct * 100) : p.pct) : 0;
    const cell = !p ? '–' : p.skip ? `<span class="sin">No cuenta</span><small class="fg">Ya ${mine ? 'estás' : 'está'} en su rango de peso</small>` : p.ok ? `${pctv}%<small>${esc(p.txt || '')}</small><small class="fg">Meta: ${esc(p.goal || '')}</small><div class="mini"><i style="width:${pctv}%"></i></div>` : '<span class="sin">sin medir</span>';
    return `<tr><th>${FIT_PARTS[k].name}</th><td>${cell}</td></tr>`; }).join('')}</tbody></table>`;
}
function viewFitGroupCard(G) {
  const g = G.g, c = fitCfg(g), parts = c.parts, me = fgMine(G), meId = cloud.user.id;
  const who = id => (ui.ranking || []).find(r => r.user_id === id) || { user_id: id, name: (g.names || {})[id] || '?', color: '#C7B5FF' };
  const dur = `del ${shortDate(g.start_day)} al ${shortDate(addDays(g.end_day, -1))}`;
  const title = esc(c.name || 'Reto de forma');
  const bet = c.bet ? `<p class="fit-bet">🍽️ El que pierda: <b>${esc(c.bet)}</b></p>` : '';
  const stake = g.stake ? `${coinBadge(g.stake)} cada uno · el que gane se lo lleva todo` : 'Sin monedas, solo el orgullo';
  if (g.status === 'cancelled') return '';
  if ((!me || me.status === 'out') && fgJoinOpen(g) && (!me || ui.fgRejoin === g.id)) {
    const from = who(g.created_by).name, others = g.members.filter(id => id !== meId).map(id => who(id).name);
    return html`<li class="duel pending fit"><div class="duel-h"><span class="pill">💪 Reto en grupo</span><small>${g.members.length} personas</small></div>
      <h4 class="fg-t">${title}</h4><p><b>${esc(from)}</b> te invita a un reto de forma con ${esc(others.join(', '))}, ${dur}. Cada uno con sus objetivos: <b>${parts.map(k => FIT_PARTS[k].name.toLowerCase()).join(', ')}</b>. Gana quien cumpla más % de los suyos.</p>
      <span class="label">Tus objetivos</span>${fitGoalForm(parts, (S.fitGoals || {})[g.id])}${bet}<small class="hint">${stake}</small>
      <div class="edit-row"><button class="btn primary" data-act="fgJoin" data-id="${g.id}">Me apunto</button><button class="btn ghost" data-act="fgOut" data-id="${g.id}">No, gracias</button></div></li>`;
  }
  if (!me || me.status === 'out') return '';
  const d = fgShim(g), mySc = fitScore(d), myPub = fitPublic(d), over = today() >= g.end_day;
  const rows = g.members.map((id, i) => { const e = G.entries.find(x => x.user_id === id), isMe = id === meId;
    return { id, i, isMe, e, score: isMe ? mySc.pts : e && e.status === 'in' ? e.score : null, data: isMe ? myPub : e && e.data, status: e ? e.status : 'invited' }; })
    .filter(r => r.status !== 'out').sort((a, b) => (b.score ?? -1) - (a.score ?? -1));
  const colorOf = r => FG_COLORS[r.i % FG_COLORS.length];
  const elapsed = clamp01((dayNum(today()) - dayNum(g.start_day)) / Math.max(1, dayNum(g.end_day) - dayNum(g.start_day)));
  const left = Math.max(0, dayNum(g.end_day) - dayNum(today()));
  const status = over ? 'Acabado' : left <= 1 ? 'Último día' : left > 60 ? `Quedan ${Math.round(left / 7)} semanas` : `Quedan ${left} días`;
  const goal = fitGoal(d), open = ui.fgOpen && ui.fgOpen[g.id];
  const board = rows.map((r, n) => { const p = who(r.id), joined = r.status === 'in';
    return `<li class="fg-row ${r.isMe ? 'me' : ''}"><button class="fg-line" data-act="fgOpen" data-id="${g.id}" data-k="${r.id}" ${joined ? '' : 'disabled'}><span class="fg-pos num">${joined ? n + 1 : '·'}</span>${avatar(p)}<span class="fg-name"><b>${r.isMe ? 'Tú' : esc(p.name)}</b>${joined ? `<div class="mini"><i style="width:${r.score || 0}%;background:${colorOf(r)}"></i></div>` : '<small>Aún no se ha apuntado</small>'}</span><b class="num fg-pct">${joined ? (r.score || 0) + '%' : ''}</b></button>
      ${open === r.id && joined ? fgPartsTable(parts, r.isMe ? mySc.parts : (r.data || {}).parts, r.isMe) : ''}</li>`; }).join('');
  const logForm = ui.fitLog === String(g.id) ? html`<div class="fit-log"><div class="inrow"><input data-m="kg" type="number" inputmode="decimal" step="0.1" min="30" max="250" placeholder="Peso hoy (kg)" value="${lastKg() ?? ''}">${parts.includes('grasa') ? `<input data-m="fatp" type="number" inputmode="decimal" step="0.1" placeholder="% grasa">` : ''}${parts.includes('musculo') ? `<input data-m="musp" type="number" inputmode="decimal" step="0.1" placeholder="% músculo">` : ''}</div>
      <button class="btn primary wide" data-act="logWeight">Guardar medición</button><small class="hint">Mídete siempre igual (misma báscula, por la mañana y en ayunas).</small></div>` : '';
  const needMeasure = !over && goal && parts.some(k => ['peso', 'grasa', 'musculo'].includes(k) && mySc.parts[k] && !mySc.parts[k].ok);
  const goalForm = (!goal || ui.fitGoalEdit === String(g.id)) && fitGoalEditable(d) ? html`<div class="fit-goalbox"><span class="label">Tus objetivos</span>${fitGoalForm(parts, goal)}<button class="btn primary wide" data-act="fgGoalSave" data-id="${g.id}">Guardar objetivos</button></div>` : '';
  return html`<li class="duel fit fg ${over ? 'over' : ''}"><div class="duel-h"><span class="pill">💪 Reto en grupo</span><small>${status}</small></div>
    <h4 class="fg-t">${title}</h4>
    <div class="fit-time"><div class="mini"><i style="width:${elapsed * 100}%"></i></div><small>Llevas el ${Math.round(elapsed * 100)}% del tiempo · ${dur}</small></div>
    ${fitChartMulti(rows.filter(r => r.status === 'in').map(r => ({ s: (r.data || {}).s, color: colorOf(r), me: r.isMe })))}
    <ul class="fg-board">${board}</ul><small class="hint">Toca a alguien para ver cómo va en cada apartado.</small>
    ${goalForm}
    ${needMeasure ? `<p class="fit-warn">Te falta la medición de partida. Apúntala cuanto antes.</p>` : ''}
    ${over ? '' : `<div class="edit-row"><button class="btn ${needMeasure ? 'primary' : 'ghost'}" data-act="fitLogOpen" data-id="${g.id}">${ui.fitLog === String(g.id) ? 'Cerrar' : '📏 Apuntar medición'}</button>${goal && fitGoalEditable(d) ? `<button class="btn ghost" data-act="fitGoalOpen" data-id="${g.id}">${ui.fitGoalEdit === String(g.id) ? 'Cerrar' : 'Cambiar objetivos'}</button>` : ''}</div>`}${logForm}
    <details class="fit-rules"><summary>¿Cómo se puntúa?</summary><ul class="fit-how">${parts.map(k => `<li><b>${FIT_PARTS[k].name}:</b> ${FIT_PARTS[k].how}</li>`).join('')}</ul><small class="hint">Cada apartado va de 0 a 100% de tus objetivos y la nota es la media. Pasarte no da más. Los objetivos se pueden ajustar la primera semana y te puedes apuntar durante las dos primeras.</small></details>
    ${bet}<small class="hint">${stake} · solo se comparten los cambios, no los kilos</small>
    ${g.created_by === meId && !over ? `<button class="btn ghost sm" data-act="deleteFitGroup" data-id="${g.id}">${ui.armed === 'fg:' + g.id ? '¿Cancelar el reto para todos?' : 'Cancelar reto'}</button>` : ''}</li>`;
}
function viewFitNew() {
  const f = ui.fitNew = Object.assign(FIT_DEF(), { name: '', members: [], stake: 0 }, ui.fitNew), have = coins();
  const mates = (ui.ranking || []).filter(r => r.user_id !== cloud.user.id);
  return html`<section class="panel duel-form fg-new"><div class="edit-row spread"><h3>💪 Reto de forma en grupo</h3><button class="btn ghost" data-act="fgNewClose">Cerrar</button></div>
    <label class="fld"><span>Nombre del reto</span><input id="fg-name" maxlength="40" value="${esc(f.name)}" placeholder="Ej: Operación verano"></label>
    <span class="label">¿Quién se apunta?</span><div class="chips">${mates.map(r => `<button class="chip-btn" data-act="fgMember" data-k="${esc(r.user_id)}" aria-pressed="${f.members.includes(r.user_id)}">${avatar(r)} ${esc(r.name)}</button>`).join('')}</div>
    <span class="label">Duración</span><div class="chips">${FIT_WEEKS.map(w => `<button class="chip-btn" data-act="fgWeeks" data-k="${w}" aria-pressed="${!f.end && f.weeks === w}">${w} semanas</button>`).join('')}</div>
    <label class="fld"><span>O hasta una fecha</span><input id="fit-end" type="date" min="${addDays(today(), 14)}" max="${addDays(today(), 366)}" value="${esc(f.end || '')}"></label>
    <span class="label">Qué cuenta</span><div class="chips">${Object.entries(FIT_PARTS).map(([k, p]) => `<button class="chip-btn" data-act="fgPart" data-k="${k}" aria-pressed="${f.parts.includes(k)}">${p.name}</button>`).join('')}</div>
    <span class="label">Tus objetivos</span>${fitGoalForm(f.parts, f.g)}<small class="hint">Los demás ponen los suyos al apuntarse.</small>
    <label class="fld"><span>El que pierda… (opcional)</span><input id="fit-bet" maxlength="60" value="${esc(f.bet)}" placeholder="Ej: paga la cena"></label>
    <span class="label">Monedas que pone cada uno</span><div class="chips">${DUEL_STAKES.map(v => `<button class="chip-btn" data-act="fgStake" data-k="${v}" aria-pressed="${f.stake === v}" ${v > have ? 'disabled' : ''}>${v ? v + ' monedas' : 'Nada'}</button>`).join('')}</div>
    <button class="btn primary wide" data-act="fgCreate">Crear reto${f.members.length ? ` con ${f.members.length + 1} personas` : ''}</button></section>`;
}
function fgCapture() {
  const f = ui.fitNew = Object.assign(FIT_DEF(), { name: '', members: [], stake: 0 }, ui.fitNew), box = document.querySelector('.fg-new');
  if (!box) return f;
  const v = sel => { const i = box.querySelector(sel); return i ? i.value : null; };
  const n = v('#fg-name'), b = v('#fit-bet'), e = v('#fit-end'); if (n != null) f.name = n; if (b != null) f.bet = b; if (e != null) f.end = e;
  box.querySelectorAll('[data-g]').forEach(i => { f.g[i.dataset.g] = i.value; });
  return f;
}
/* ---------- Invitaciones: gastas monedas y un amigo te invita a algo de verdad ---------- */
const INVITES = [
  { key: 'cafe', ico: '☕', name: 'Un café', verb: 'a un café', cost: 500 },
  { key: 'desayuno', ico: '🥐', name: 'Desayunar', verb: 'a desayunar', cost: 1200 },
  { key: 'cine', ico: '🎬', name: 'Ir al cine', verb: 'al cine', cost: 2000 },
  { key: 'plan', ico: '🎳', name: 'Una tarde de plan', verb: 'a una tarde de plan (bolos, karting…)', cost: 3000 },
  { key: 'cena', ico: '🍕', name: 'Cenar', verb: 'a cenar', cost: 3500 },
  { key: 'montana', ico: '⛰️', name: 'Plan de 1 día a elegir', verb: 'a un plan de un día (montaña, playa, excursión…)', cost: 5000 },
  { key: 'finde', ico: '🏕️', name: 'Plan de 2 días a elegir', verb: 'a una escapada de dos días', cost: 9000 },
];
const THANKS = 0.2;   // quien invita recupera un 20% en monedas al cumplir
const inviteOf = k => INVITES.find(i => i.key === k) || { ico: '🎁', name: k, verb: 'a algo', cost: 0 };
async function loadVouchers() {
  if (!cloud.user) return;
  const { data, error } = await cloud.client.from('vouchers').select('*').order('created_at', { ascending: false }).limit(40);
  if (error) { ui.vouchersState = missingTable(error) ? 'missing' : 'error'; return; }
  ui.vouchers = (data || []).filter(v => v.from_id === cloud.user.id || v.to_id === cloud.user.id); ui.vouchersState = 'ok';
  settleVouchers();
  if (!isTyping()) render();
}
let vouchersTimer = null;
function listenVouchers() {
  if (cloud.voucherChannel) cloud.client.removeChannel(cloud.voucherChannel);
  cloud.voucherChannel = cloud.client.channel('vouchers')
    .on('postgres_changes', { event: '*', schema: 'public', table: 'vouchers' }, () => { clearTimeout(vouchersTimer); vouchersTimer = setTimeout(loadVouchers, 400); })
    .subscribe();
}
/** Devuelve las monedas si te rechazan una invitación (una sola vez). */
function settleVouchers() {
  (ui.vouchers || []).forEach(v => {
    if (v.from_id === cloud.user.id && v.status === 'declined' && !S.vouchersDone[v.id]) {
      S.vouchersDone[v.id] = 'refund';
      S.coinLog.push({ id: uid(), d: today(), amount: v.cost, note: `Devuelto: ${v.to_name} no puede invitarte ${inviteOf(v.reward).verb}` });
      persist(); setTimeout(() => toast(`${v.to_name} no puede ahora. Te devolvemos ${v.cost} monedas`), 800);
    }
  });
}

/* ---------- Avisos al móvil (push): recordatorio diario y avisos de amigos ---------- */
const PUSH_KEY = 'modo-campana-avisos';   // de este dispositivo, no se sincroniza
const PUSH_KINDS = { reminder: 'Recordatorio diario', nudge: 'Cuando te dan caña', overtake: 'Cuando te pasan en la liga', duel: 'Duelos', invite: 'Invitaciones', react: 'Reacciones a tus logros' };
let avisos = { endpoint: null, hour: 20, hour2: 13, kinds: Object.keys(PUSH_KINDS) };
try { avisos = Object.assign(avisos, JSON.parse(localStorage.getItem(PUSH_KEY) || '{}')); } catch (e) { /* sin almacenamiento */ }
const savePushLocal = () => { try { localStorage.setItem(PUSH_KEY, JSON.stringify(avisos)); } catch (e) { /* sin almacenamiento */ } };
const pushSupported = () => 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window && !!CONFIG.vapidPublicKey;
const isStandalone = () => (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true;
const isIOS = () => /iPhone|iPad|iPod/.test(navigator.userAgent);
const b64ToBytes = b64 => { const s = atob((b64 + '='.repeat((4 - b64.length % 4) % 4)).replace(/-/g, '+').replace(/_/g, '/')); return Uint8Array.from(s, ch => ch.charCodeAt(0)); };
const allDailyDone = () => questsMet();
function pushRow() {
  const row = { endpoint: avisos.endpoint, user_id: cloud.user.id, items: S.dailyItems.filter(i => i.hour != null).map(i => ({ n: `${i.emoji} ${i.name}`, h: i.hour, d: (S.dailyDone[today()] || []).includes(i.id) ? today() : null })), hour: avisos.hour, hour2: avisos.hour2 === avisos.hour ? null : avisos.hour2, kinds: avisos.kinds, rivals: S.rivals, done_day: allDailyDone() ? today() : null, updated_at: new Date().toISOString() };
  if (ui.pushItemsCol === false) delete row.items;   // tabla sin la columna nueva
  return row;
}
async function enablePush() {
  if (!cloud.user) { toast('Entra con tu cuenta para activar los avisos'); return; }
  if (!pushSupported()) { toast('Este navegador no permite avisos'); return; }
  const perm = await Notification.requestPermission();
  if (perm !== 'granted') { toast('Sin permiso no te puedo avisar. Actívalo en los ajustes del móvil'); render(); return; }
  try {
    const reg = await navigator.serviceWorker.ready;
    const sub = (await reg.pushManager.getSubscription()) || await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64ToBytes(CONFIG.vapidPublicKey) });
    const j = sub.toJSON();
    avisos.endpoint = sub.endpoint; savePushLocal();
    let { error } = await cloud.client.from('push_subs').upsert(Object.assign(pushRow(), { p256dh: j.keys.p256dh, auth: j.keys.auth }));
    if (error && missingColumn(error) && ui.pushItemsCol !== false) { ui.pushItemsCol = false; ({ error } = await cloud.client.from('push_subs').upsert(Object.assign(pushRow(), { p256dh: j.keys.p256dh, auth: j.keys.auth }))); }
    if (error) { toast(missingTable(error) ? 'Falta activar los avisos en Supabase' : 'No se pudieron guardar los avisos'); return; }
    toast('🔔 Avisos activados en este móvil'); render();
  } catch (e) { toast('No se pudieron activar los avisos'); }
}
async function disablePush() {
  try { const reg = await navigator.serviceWorker.ready, sub = await reg.pushManager.getSubscription(); if (sub) await sub.unsubscribe(); } catch (e) { /* ya no estaba */ }
  if (avisos.endpoint && cloud.user) await cloud.client.from('push_subs').delete().eq('endpoint', avisos.endpoint);
  avisos.endpoint = null; savePushLocal(); render(); toast('Avisos desactivados en este móvil');
}
let pushSent = '', pushTimer = null;
/** Mantiene al día lo que el servidor necesita: si ya has hecho las misiones de hoy, tus rivales y tus preferencias. */
function pushSync(force) {
  if (!avisos.endpoint || !cloud.user) return;
  const row = pushRow(), key = JSON.stringify([row.items, row.hour, row.hour2, row.kinds, row.rivals, row.done_day]);
  if (!force && key === pushSent) return;
  pushSent = key;
  cloud.client.from('push_subs').update(row).eq('endpoint', avisos.endpoint).then(({ error }) => { if (error && missingColumn(error) && ui.pushItemsCol !== false) { ui.pushItemsCol = false; pushSent = ''; pushSync(true); } });
}
/** Avisa a otro jugador en su móvil (si lo tiene activado y quiere ese tipo de aviso). */
function notify(to, kind, title, text) {
  if (!cloud.user || !to || to === cloud.user.id || !cloud.client.functions) return;
  cloud.client.functions.invoke('push', { body: { to, kind, title, text } }).catch(() => {});
}
/** Si con lo que acabas de hacer pasas a alguien en la liga semanal, le llega un aviso (una vez por semana y persona). */
function checkOvertakes(weekBefore, weekAfter) {
  if (!cloud.user || !ui.ranking || weekAfter <= weekBefore) return;
  const monday = mondayKey(), done = (S.passed[monday] = S.passed[monday] || []);
  ui.ranking.forEach(r => {
    if (r.user_id === cloud.user.id || r.week !== monday || done.includes(r.user_id)) return;
    if (r.week_xp >= weekBefore && r.week_xp < weekAfter && r.week_xp > 0) {
      done.push(r.user_id);
      notify(r.user_id, 'overtake', `🏃 ${S.name} te ha pasado en la liga`, `Ahora va por delante con ${weekAfter} XP esta semana. ¡Recupera tu puesto!`);
    }
  });
  Object.keys(S.passed).forEach(k => { if (k !== monday) delete S.passed[k]; });
}

/* ---------- Muro de actividad: lo que va consiguiendo cada uno, con reacciones ---------- */
const REACTIONS = ['🔥', '💪', '👏'];
const FEED_ICON = { invite: 'regalo', duel: 'duelo', level: 'xp', campaign: 'diana', boss: 'jefe', workout: 'pesa', record: 'trofeo', chest: 'hucha', player: 'xp' };
/** Publica un logro en el muro (una sola vez por clave, para no repetir si desmarcas y vuelves a marcar). */
function postFeed(kind, text, key) {
  if (!cloud.user || ui.feedState === 'missing') return;
  if (key) { if (S.feedSent[key]) return; S.feedSent[key] = Date.now(); persist(); }
  cloud.client.from('feed').insert({ user_id: cloud.user.id, name: S.name || '', kind, text: text.slice(0, 200) })
    .then(({ error }) => { if (error && missingTable(error)) ui.feedState = 'missing'; else if (!error) setTimeout(loadFeed, 300); });
}
let feedTimer = null;
async function loadFeed() {
  if (!cloud.user) return;
  const { data, error } = await cloud.client.from('feed').select('id,user_id,name,kind,text,created_at,feed_reactions(user_id,emoji)').order('created_at', { ascending: false }).limit(40);
  if (error) { ui.feedState = missingTable(error) ? 'missing' : 'error'; return; }
  ui.feed = data || []; ui.feedState = 'ok';
  if (!isTyping()) render();
}
function listenFeed() {
  if (cloud.feedChannel) cloud.client.removeChannel(cloud.feedChannel);
  cloud.feedChannel = cloud.client.channel('feed')
    .on('postgres_changes', { event: '*', schema: 'public', table: 'feed' }, () => { clearTimeout(feedTimer); feedTimer = setTimeout(loadFeed, 400); })
    .on('postgres_changes', { event: '*', schema: 'public', table: 'feed_reactions' }, () => { clearTimeout(feedTimer); feedTimer = setTimeout(loadFeed, 400); })
    .subscribe();
}
/** Niveles de campaña superados ahora mismo (para saber cuáles se acaban de superar). */
const clearedLevels = () => new Set(S.campaigns.flatMap(c => c.levels.filter(l => l.missions.length && levelProgress(l) >= 1).map(l => c.id + ':' + l.id)));
function announceProgress(levelsBefore, xpBefore) {
  if (!cloud.user) return;
  clearedLevels().forEach(k => {
    if (levelsBefore.has(k)) return;
    const [cid, lid] = k.split(':'), c = S.campaigns.find(x => x.id === cid), l = c && c.levels.find(x => x.id === lid);
    if (!l) return;
    const b = boss(c), last = c.levels[c.levels.length - 1] === l;
    if (c.shared) { const w = c.shared.withName; postFeed(b && b.level === l ? 'boss' : last ? 'campaign' : 'level', b && b.level === l ? `y ${w} han derrotado al jefe de ${c.name}` : `y ${w} han superado «${l.name}» en ${c.name}`, 'sh:' + k); return; }
    if (b && b.level === l) postFeed('boss', `ha derrotado al jefe de ${c.name}${b.target ? ': ' + b.target : ''}`, 'boss:' + k);
    else if (last) postFeed('campaign', `ha completado la campaña ${c.name}`, 'camp:' + k);
    else postFeed('level', `ha superado «${l.name}» en ${c.name}`, 'lvl:' + k);
  });
  const L0 = levelOf(xpBefore), L1 = levelOf(totalXP());
  if (L1 > L0) postFeed('player', `ha subido al nivel ${L1}: ${rankFor(L1)}`, 'player:' + L1);
}

/* ---------- Darse caña: un aviso de ánimo entre amigos ---------- */
// ---------- Buzón de ideas: los jugadores sugieren y quien lleva la app decide ----------
const IDEA_KINDS = { campana: 'Campaña nueva', ejercicio: 'Ejercicio o deporte', funcion: 'Algo de la app', otro: 'Otra cosa' };
const IDEA_STATUS = { pendiente: 'Pendiente', aceptada: 'Aceptada', rechazada: 'Descartada', hecha: 'Ya está en la app' };
async function loadIdeas() {
  if (!cloud.user) return;
  ui.ideasState = 'loading';
  const [list, admin] = await Promise.all([
    cloud.client.from('suggestions').select('id,user_id,name,kind,text,status,reply,created_at').order('created_at', { ascending: false }).limit(150),
    cloud.client.rpc('is_admin'),
  ]);
  if (list.error) { ui.ideasState = /does not exist|schema cache|relation/i.test(list.error.message || '') ? 'missing' : 'error'; ui.ideas = []; }
  else { ui.ideas = list.data || []; ui.ideasState = 'ok'; }
  ui.isAdmin = !admin.error && admin.data === true;
  render();
}
const pendingIdeas = () => (ui.isAdmin && ui.ideas ? ui.ideas.filter(i => i.status === 'pendiente').length : 0);
/** Texto listo para pegar en el chat con Claude con todo lo aceptado y aún sin hacer. */
function ideasForClaude() {
  const list = (ui.ideas || []).filter(i => i.status === 'aceptada');
  if (!list.length) return '';
  return 'Sugerencias aceptadas del buzón de Modo Campaña. Impleméntalas en la app:\n\n'
    + list.map((i, k) => `${k + 1}. [${IDEA_KINDS[i.kind] || i.kind}] ${i.text.trim()} (de ${i.name || 'alguien'}${i.reply ? `; nota mía: ${i.reply.trim()}` : ''})`).join('\n')
    + '\n\nCuando estén, márcalas como hechas en el buzón.';
}
async function loadNudges() {
  if (!cloud.user) return;
  const { data, error } = await cloud.client.from('nudges').select('id,from_id,created_at').eq('to_id', cloud.user.id).eq('seen', false).limit(20);
  if (!error && data && data.length) queueNudges(data);
}
function listenNudges() {
  if (cloud.nudgeChannel) cloud.client.removeChannel(cloud.nudgeChannel);
  cloud.nudgeChannel = cloud.client.channel('nudges-' + cloud.user.id)
    .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'nudges', filter: `to_id=eq.${cloud.user.id}` }, p => p.new && queueNudges([p.new]))
    .subscribe();
}
function queueNudges(rows) {
  const known = new Set(ui.nudgeQueue.map(n => n.id));
  ui.nudgeQueue.push(...rows.filter(r => !known.has(r.id) && isRival(r.from_id)));
  if (!document.querySelector('.nudge-pop')) showNextNudge();
}
async function showNextNudge() {
  const n = ui.nudgeQueue[0];
  if (!n) return;
  if (!ui.ranking) await loadRanking();
  const from = (ui.ranking || []).find(r => r.user_id === n.from_id) || { name: 'Alguien', color: '#C7B5FF' };
  const el = document.createElement('div');
  el.className = 'lvlup nudge-pop';
  el.innerHTML = html`<div style="background:${colorHex(from.color)};color:${inkFor(colorHex(from.color))}"><span class="pill">${GLYPH.star}¡Te dan caña!</span>
    ${from.look ? (illOf(from) ? illImg(illOf(from), Character.image(from.look, { items: from.look.items || [], mood: 'fire' }), 'nudge-char ill-img', from.look.items) : `<img class="nudge-char" src="${Character.image(from.look, { items: from.look.items || [], mood: 'fire' })}" alt="">`) : ''}
    <h2>${esc(from.name)} te dice: ¡vamos!</h2><p class="hint" style="color:inherit">Haz una misión hoy y no te quedes atrás.</p>
    <button class="btn dark wide">¡Voy!</button></div>`;
  el.addEventListener('click', async () => {
    el.remove();
    const done = ui.nudgeQueue.shift();
    if (done && cloud.user) await cloud.client.from('nudges').update({ seen: true }).eq('id', done.id);
    showNextNudge();
  });
  document.body.appendChild(el);
}

/* ---------- Cierre del lunes: resultados de la semana pasada, una vez ---------- */
function lastWeekRows() {
  const lastMonday = lastMondayKey();
  return (ui.ranking || []).map(r => {
    const me = cloud.user && r.user_id === cloud.user.id;
    const xp = me ? myPrevWeekXP() : r.prev_week === lastMonday ? r.prev_week_xp : r.week === lastMonday ? r.week_xp : 0;
    return Object.assign({}, r, me ? { name: S.name, color: S.color, look: Object.assign({}, S.look, { items: wearing() }), me: true } : {}, { last_xp: xp || 0 });
  }).filter(r => r.last_xp > 0).sort((a, b) => b.last_xp - a.last_xp);
}
function maybeShowRecap() {
  const lastMonday = lastMondayKey();
  if (!S.onboarded || !cloud.user || S.recapSeen === lastMonday || document.querySelector('.recap-pop')) return;
  const rows = lastWeekRows();
  if (rows.length < 2) return;
  const pos = rows.findIndex(r => r.me), won = pos === 0;
  update(s => { s.recapSeen = lastMonday; if (won && !s.wins.includes(lastMonday)) s.wins.push(lastMonday); }, { reward: false });
  const top = rows.slice(0, 3), order = [1, 0, 2].filter(i => top[i]);
  const el = document.createElement('div');
  el.className = 'lvlup recap-pop';
  el.innerHTML = html`<div><span class="pill">${ic('trofeo')}Semana terminada</span><h2>${won ? '¡Has ganado la semana!' : `Ganó ${esc(rows[0].name)}`}</h2>
    <div class="mini-podium">${order.map(i => `<div class="mp mp${i + 1}">${illImg(illOf(top[i]) || '', Character.image(top[i].look || Character.BASE, { items: (top[i].look && top[i].look.items) || [], mood: i === 0 ? 'fire' : 'happy' }), 'ill-img', top[i].look && top[i].look.items)}<span class="mp-block"><b>${i + 1}</b><small class="num">${top[i].last_xp} XP</small></span><span class="mp-name">${esc(top[i].name)}</span></div>`).join('')}</div>
    <p class="hint on-lilac">${pos < 0 ? 'La semana pasada no sumaste XP. Esta semana empieza de cero para todos.' : won ? 'Ya puedes ponerte la corona en tu perfil.' : `Quedaste ${pos + 1}º de ${rows.length}. Esta semana empieza de cero.`}</p>
    <button class="btn dark wide">${won ? 'Ponerme la corona' : 'A por esta semana'}</button></div>`;
  el.addEventListener('click', () => { el.remove(); if (won) { ui.view = 'profile'; ui.lookTab = 'extras'; render(); scrollTop0(); } });
  document.body.appendChild(el);
}

/** Tabla ordenada: en la semana manda la XP de esta semana (quien no ha jugado esta semana va con 0). */
/** Solo compites con tus rivales si has elegido alguno (y no estás viendo "Todos"). */
const rivalsOn = () => S.rivals.length > 0 && S.rivalsOnly;
const isRival = id => !rivalsOn() || (cloud.user && id === cloud.user.id) || S.rivals.includes(id);
function rankedPlayers(tab = ui.rankTab, all = false) {
  const monday = mondayKey();
  const rows = (ui.ranking || []).filter(r => all || isRival(r.user_id)).map(r => (r.user_id === (cloud.user && cloud.user.id)
    ? { ...r, name: S.name, color: S.color, photo: S.photo, look: Object.assign({}, S.look, { items: wearing() }), level: levelOf(totalXP()), xp: totalXP(), week: monday, week_xp: weekXP(), streak: activeStreak(), chests_week: chestsThisWeek(), me: true }
    : { ...r, week_xp: r.week === monday ? r.week_xp : 0, chests_week: r.week === monday ? r.chests_week : 0 }));
  const score = r => (tab === 'week' ? r.week_xp : r.xp);
  return rows.sort((a, b) => score(b) - score(a) || b.streak - a.streak);
}
function applyRemote(remote) {
  if (isTyping()) { cloud.queued = remote; return; }
  S = migrate(remote); storage.set(STORAGE.state, S); render();
}
/** Trae lo de la nube: gana la versión más reciente. */
async function pull() {
  if (!cloud.user || cloud.pending) return;
  const { data, error } = await cloud.client.from('saves').select('state').eq('user_id', cloud.user.id).maybeSingle();
  if (error) { setSync('error'); return; }
  if (!data) { schedulePush(0); return; }
  if (stamp(data.state) > stamp(S)) applyRemote(data.state);
  else if (stamp(S) > stamp(data.state)) { schedulePush(0); return; }
  setSync('cloud');
}
function listenRemote() {
  if (cloud.channel) cloud.client.removeChannel(cloud.channel);
  cloud.channel = cloud.client.channel('saves-' + cloud.user.id)
    .on('postgres_changes', { event: '*', schema: 'public', table: 'saves', filter: `user_id=eq.${cloud.user.id}` }, payload => {
      const remote = payload.new && payload.new.state;
      if (remote && !cloud.pending && stamp(remote) > stamp(S)) applyRemote(remote);
    })
    .subscribe();
}
/** Al entrar con la cuenta: junta lo de este dispositivo con lo de la nube, sin perder nada. */
async function mergeWithCloud() {
  const { data, error } = await cloud.client.from('saves').select('state').eq('user_id', cloud.user.id).maybeSingle();
  if (error) { setSync('error'); return; }
  // Un dispositivo sin estrenar (sin bienvenida hecha) no aporta nada: se queda tal cual la cuenta
  if (data && data.state) { S = stamp(S) && S.onboarded ? mergeProgress(migrate(data.state), S) : migrate(data.state); render(); }
  persist();
}
async function startSync(user, { fresh = false } = {}) {
  cloud.user = user;
  ui.account = false;
  render();
  if (fresh) await mergeWithCloud(); else await pull();
  listenRemote();
  listenRanking();
  listenFeed(); loadFeed();
  listenDuels(); loadDuels(); listenFitGroups(); loadFitGroups();
  listenShared(); loadShared();
  listenVouchers(); loadVouchers();
  useShields();
  listenNudges();
  publishProfile();
  loadRanking();
  loadNudges();
  loadIdeas();
  checkAvatar();
}
function stopSync() {
  if (cloud.channel) cloud.client.removeChannel(cloud.channel);
  if (cloud.rankChannel) cloud.client.removeChannel(cloud.rankChannel);
  if (cloud.nudgeChannel) cloud.client.removeChannel(cloud.nudgeChannel);
  Object.assign(cloud, { user: null, channel: null, rankChannel: null, nudgeChannel: null, pending: false });
  Object.assign(ui, { ranking: null, rankingState: 'idle' });
  setSync('signedout');
}
async function initCloud() {
  if (!CONFIG.supabaseUrl || !CONFIG.supabaseKey || !window.supabase) { setSync('off'); return; }
  cloud.client = window.supabase.createClient(CONFIG.supabaseUrl, CONFIG.supabaseKey, { auth: { persistSession: true, autoRefreshToken: true } });
  const { data } = await cloud.client.auth.getSession();
  if (data.session) startSync(data.session.user);
  else setSync('signedout');
  cloud.client.auth.onAuthStateChange((event, session) => {
    if (event === 'SIGNED_IN' && session && (!cloud.user || cloud.user.id !== session.user.id)) startSync(session.user, { fresh: true });
    if (event === 'SIGNED_OUT') stopSync();
  });
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') { pull().then(loadShared, loadShared); loadRanking(); checkAvatar(); } });
  window.addEventListener('online', () => pull());
}
document.addEventListener('focusout', () => setTimeout(() => {
  if (cloud.queued && !isTyping()) { const r = cloud.queued; cloud.queued = null; applyRemote(r); }
}, 50));

/** Única puerta para cambiar datos: aplica el cambio, guarda, repinta y premia. */
function update(change, { reward = true } = {}) {
  const before = totalXP(), readyBefore = chestReady(), levelsBefore = clearedLevels(), weekBefore = weekXP();
  const body = S.campaigns.find(c => c.tracker === 'body'), hpBefore = body ? bossPts(body) : null, snap = sharedSnap();
  change(S);
  stampShared(snap);
  const hpAfter = body ? bossPts(body) : null;
  if (hpBefore != null && hpAfter != null && hpAfter < hpBefore) {
    ui.bossHit = body.id; setTimeout(() => { ui.bossHit = null; render(); }, 700);
    setTimeout(() => toast(`💥 −${hpBefore - hpAfter} a ${bossArt(body).name}`), reward ? 1900 : 300);
  }
  announceProgress(levelsBefore, before);
  checkOvertakes(weekBefore, weekXP());
  persist();
  render();
  if (!readyBefore && chestReady()) setTimeout(() => toast('¡Cofre del día listo! Ábrelo en Inicio'), reward ? 2000 : 0);
  if (!reward) return;
  const after = totalXP();
  if (after > before) toast(`+${after - before} XP`);
  if (levelOf(after) > levelOf(before)) setTimeout(() => showLevelUp(levelOf(after)), 500);
}
const saveDraft = () => storage.set(STORAGE.draft, ui.draft);

/* =========================================================
   7. Vistas
   ========================================================= */
const html = (strings, ...vals) => strings.reduce((out, s, i) => out + s + (i < vals.length ? (Array.isArray(vals[i]) ? vals[i].join('') : vals[i] ?? '') : ''), '');
const when = (cond, a, b = '') => (cond ? a : b);
const confirmBtn = (action, id, label, attrs = '') =>
  `<button class="del ${ui.armed === id ? 'arm' : ''}" data-act="${action}" data-id="${id}" ${attrs}>${ui.armed === id ? '¿Seguro?' : label}</button>`;
const bar = (p, cls = 'bar') => `<div class="${cls}"><i style="width:${p * 100}%"></i></div>`;

function viewTop() {
  const d = new Date().toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'short' });
  return html`<header class="top"><button class="avatar ${!S.photo && S.avatarUrl ? 'ill' : ''}" data-act="open" data-id="profile" aria-label="Tu perfil"><img src="${S.photo || (S.avatarUrl ? esc(S.avatarUrl) : Character.face(S.look))}" alt="" class="${S.photo ? 'photo' : ''}"></button>${pendingIdeas() ? `<button class="idea-badge num" data-act="open" data-id="ideas" aria-label="${pendingIdeas()} ideas nuevas en el buzón">${pendingIdeas()}</button>` : ''}
    <button class="brand" data-act="open" data-id="home" aria-label="Inicio"><img src="assets/logo.png" alt=""><b>Modo<br>Campaña</b></button>
    <div class="hello"><b>Hola, ${esc(S.name)}</b><span>${esc(d[0].toUpperCase() + d.slice(1))}</span></div>
    <button class="sync" id="sync" data-s="${ui.sync}" title="${SYNC_LABEL[ui.sync]}" aria-label="${SYNC_LABEL[ui.sync]}" data-act="syncInfo"><i></i></button></header>`;
}
function viewAccount() {
  if (!ui.account) return '';
  if (ui.sync === 'off') return html`<section class="panel nofold"><h3>Sincronización</h3><p class="hint">Falta configurar Supabase. Mientras tanto, todo se guarda en este dispositivo.</p></section>`;
  if (cloud.user) return html`<section class="panel nofold"><h3>Tu cuenta <button class="btn ghost" data-act="toggleAccount">Cerrar</button></h3>
    <p class="hint">Conectado como <b>${esc(cloud.user.email || '')}</b>. ${SYNC_LABEL[ui.sync]}.</p>${ui.syncErr ? `<p class="hint err">Detalle del error: ${esc(ui.syncErr)}</p><button class="btn" data-act="retrySync">Reintentar ahora</button>` : ''}
    <button class="btn" data-act="open" data-id="profile">Editar perfil y personaje</button>
    <div class="edit-row"><button class="btn" data-act="syncNow">Sincronizar ahora</button><button class="btn danger" data-act="signOut">Cerrar sesión</button></div></section>`;
  return html`<section class="panel nofold"><h3>Tu cuenta <button class="btn ghost" data-act="toggleAccount">Cerrar</button></h3>
    <p class="hint">Sirve para guardar tu progreso, usarlo en el móvil y en el PC, y competir en el ranking.</p>
    <form class="stack-s" data-form="signIn">
      <label class="fld"><span>Email</span><input name="email" type="email" autocomplete="email" required></label>
      <label class="fld"><span>Contraseña</span><input name="password" type="password" autocomplete="current-password" minlength="6" required></label>
      <div class="edit-row"><button class="btn primary">Entrar</button><button type="button" class="btn" data-act="signUp">Crear cuenta</button></div>
      ${ui.authMsg ? `<p class="auth-msg ${ui.authMsg.ok ? 'ok' : ''}">${esc(ui.authMsg.text)}</p>` : ''}
    </form>
    <p class="hint">¿Primera vez? Pon tu email y una contraseña nueva y dale a Crear cuenta. Si ya tienes, dale a Entrar.</p></section>`;
}
function viewAxis(state, look = S.look) {
  if (look === S.look && S.avatarUrl) return `<div class="char ill mood-${state}" aria-hidden="true">${illImg(S.avatarUrl, Character.image(look, { items: wearing(), mood: state }), '', wearing())}</div>`;
  const src = Character.image(look, { items: wearing(), mood: state });
  return `<div class="char mood-${state}" aria-hidden="true"><img src="${src}" alt="">${state === 'tired' ? '<span class="zzz">z<b>z</b></span>' : ''}</div>`;
}
const heroStyle = () => { const bg = colorHex(S.color), ink = inkFor(bg); return `style="--hero-bg:${bg};--hero-ink:${ink}" data-ink="${ink === '#111111' ? 'dark' : 'light'}"`; };
const coinBadge = (n, count) => `<span class="coins num"><img src="${IMG.coin}" alt=""><span ${count ? `data-count="${count}"` : ''}>${n}</span></span>`;
// Tono de la app: cada uno elige el suyo (fondo, tarjetas y color de los botones)
const TONES = [['aventura', 'Aventura', '#24464D', '#CDE596'], ['espresso', 'Espresso', '#2A2017', '#FCE58E'], ['carbon', 'Carbón', '#1D1F22', '#C8E86C'], ['bosque', 'Bosque', '#1A261E', '#E9D38A'], ['noche', 'Noche', '#1A2033', '#C9BEFF'], ['vino', 'Vino', '#2A1A1E', '#F2B8A0'], ['crema', 'Crema', '#FFFFFF', '#21180F']];
const TONE_BG = { aventura: '#143238', espresso: '#15100B', carbon: '#111214', bosque: '#0F1712', noche: '#0E1220', vino: '#160D10', crema: '#F4ECDF' };
const tone = () => (TONE_BG[S.tone] ? S.tone : 'aventura');
function applyTone() {
  const t = tone(), root = document.documentElement;
  if (root.dataset.tone !== t) { root.dataset.tone = t; document.querySelectorAll('meta[name="theme-color"]').forEach(m => m.setAttribute('content', TONE_BG[t])); try { localStorage.setItem('modo-campana-tono', t); } catch {} }
}
const PLAYER_COLORS = ['#D9BC8C', '#E9B872', '#AEB9CF', '#FCE58E', '#E2A58F', '#F08068', '#A9C9B8', '#3A2D20'];
/** Muestras de color más un selector libre para cualquier color. */
const viewColorPicker = (current, act, field = '') => {
  const cur = colorHex(current), custom = !PLAYER_COLORS.some(c => c.toLowerCase() === cur.toLowerCase());
  return `<div class="swatches" role="radiogroup" aria-label="Color">${PLAYER_COLORS.map(k =>
    `<button type="button" data-act="${act}" data-k="${k}" ${field ? `data-f="${field}"` : ''} aria-pressed="${k.toLowerCase() === cur.toLowerCase()}" aria-label="Color ${k}" style="background:${k}"></button>`).join('')}
    <label class="swatch-custom ${custom ? 'on' : ''}" title="Elegir otro color" style="${custom ? `background:${cur}` : ''}"><input type="color" value="${cur}" data-color-act="${act}" ${field ? `data-f="${field}"` : ''} aria-label="Otro color"><span>+</span></label></div>`;
};
const avatarLatest = id => (CONFIG && CONFIG.supabaseUrl && id ? `${CONFIG.supabaseUrl}/storage/v1/object/public/avatares/${id}/latest.png?d=${today()}` : null);
const illOf = r => (r.look && r.look.avatar) || (r.me ? S.avatarUrl : null) || avatarLatest(r.user_id);
/** Imagen ilustrada con vuelta al pixel art si no existe todavía. */
const illImg = (src, fallback, cls = '', items) => { const it = overlayItems(items), ready = it.length && dressReady.get(src + '|' + it.join(',')); if (ready) return `<img ${cls ? `class="${cls}"` : ''} src="${ready}" alt="">`; return `<img ${cls ? `class="${cls}"` : ''} src="${esc(src)}" ${it.length ? `data-items="${it.join(',')}" data-src="${esc(src)}"` : ''} alt="" onerror="this.onerror=null;this.removeAttribute('data-items');this.src='${fallback}';this.classList.add('pix');var p=this.parentNode;if(p&&p.classList)p.classList.remove('ill')">`; };
// Objetos junto al personaje: ya no se pegan en las manos (cada avatar tiene una postura y quedaban flotando).
// Van de pie sobre unas peanas a los lados, como trofeos. Como mucho 3; cada uno elige cuáles enseñar.
const SHOW_MAX = 3;
const PEDESTALS = [[50, 700, 1.15], [310, 700, 1.15], [180, 706, 0.85]];   // x, y del suelo y escala (el del centro, delante y más pequeño)
const ITEM_FIT = {
  botella: {}, movil: {}, mancuerna: {}, handycam: {}, raqueta: { h: 96 }, pesarusa: {}, cafe: {}, libro: {}, microfono: {}, helado: {},
  skate: { w: 80, rot: -12 }, perro: { h: 86 }, gatito: { h: 80 }, balon: { h: 56 }, chestOpen: { w: 76 }, auriculares: {}, llavero: { h: 60 }, toalla: {},
};
const overlayItems = items => (items || []).filter(k => ITEM_FIT[k]).slice(0, SHOW_MAX);
const dressCache = new Map(), dressReady = new Map();   // dressReady: ya pintados, para no parpadear al repintar
function dressAvatar(src, items) {
  const key = src + '|' + items.join(',');
  if (!dressCache.has(key)) dressCache.set(key, new Promise((ok, ko) => {
    const load = u => new Promise((res, rej) => { const im = new Image(); im.crossOrigin = 'anonymous'; im.onload = () => res(im); im.onerror = rej; im.src = u; });
    Promise.all([load(src), ...items.map(k => load(`assets/items3d/${k}.png`))]).then(([base, ...ims]) => {
      const k = base.naturalWidth / 360, cv = document.createElement('canvas'); cv.width = base.naturalWidth; cv.height = base.naturalHeight;
      const ctx = cv.getContext('2d');
      ctx.drawImage(base, 0, 0);
      items.forEach((key, i) => {
        const [px, py, sc] = PEDESTALS[i] || PEDESTALS[0], f = ITEM_FIT[key] || {}, im = ims[i], r = im.naturalWidth / im.naturalHeight;
        // peana: un disco de madera clara con su sombra
        ctx.save(); ctx.translate(px * k, py * k); ctx.scale(sc, sc);
        ctx.fillStyle = 'rgba(30,20,10,.28)'; ctx.beginPath(); ctx.ellipse(0, 4 * k, 38 * k, 10 * k, 0, 0, Math.PI * 2); ctx.fill();
        const g = ctx.createLinearGradient(0, -10 * k, 0, 6 * k); g.addColorStop(0, '#E8C994'); g.addColorStop(1, '#9A6E43');
        ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(0, 0, 34 * k, 9 * k, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#F6E2B8'; ctx.beginPath(); ctx.ellipse(0, -3 * k, 30 * k, 6.5 * k, 0, 0, Math.PI * 2); ctx.fill();
        // el objeto de pie encima, que quepa en unos 70 px
        let h = (f.h || 74) * k, w = h * r; const maxW = (f.w || 70) * k; if (w > maxW) { w = maxW; h = w / r; }
        ctx.translate(0, -5 * k); if (f.rot) ctx.rotate(f.rot * Math.PI / 180);
        ctx.shadowColor = 'rgba(40,25,15,.25)'; ctx.shadowBlur = 5 * k; ctx.shadowOffsetY = 2 * k;
        ctx.drawImage(im, -w / 2, -h, w, h);
        ctx.restore();
      });
      const url = cv.toDataURL('image/png'); dressReady.set(key, url); ok(url);
    }).catch(ko);
  }));
  return dressCache.get(key);
}
function dressAvatars(root = document) {
  root.querySelectorAll('img[data-items]').forEach(img => {
    const src = img.dataset.src, items = img.dataset.items.split(',');
    img.removeAttribute('data-items');
    dressAvatar(src, items).then(u => { if (img.isConnected && !img.classList.contains('pix')) img.src = u; }).catch(() => dressCache.delete(src + '|' + items.join(',')));
  });
}
function avatar(r) {
  const bg = colorHex(r.color);
  if (r.photo) return `<span class="ava" style="background:${bg}"><img src="${esc(r.photo)}" alt=""></span>`;
  const ill = illOf(r);
  if (ill && r.look) return `<span class="ava ill" style="background:${bg}">${illImg(ill, Character.face(r.look), '', r.look.items)}</span>`;
  if (r.look) return `<span class="ava pix" style="background:${bg}"><img src="${Character.face(r.look)}" alt=""></span>`;
  return `<span class="ava" style="background:${bg};color:${inkFor(bg)}">${esc((r.name || '?').trim().charAt(0).toUpperCase() || '?')}</span>`;
}

function viewOnboarding() {
  const starters = [
    { id: 'fisico', title: '💪 Físico', sub: 'Peso, entrenos y rutinas con progresión' },
    { id: 'carnet', title: '🚗 Carnet de conducir', sub: 'Del papeleo al examen práctico' },
    ...TEMPLATES.map(t => ({ id: t.key, title: `${t.emoji} ${t.name}`, sub: t.sub })),
  ];
  return html`<section class="hero onb-hero" ${heroStyle()}>${viewAxis('happy')}
    <div class="hero-txt"><h1>Modo Campaña</h1>
      <p class="onb-lead">Tus objetivos como un videojuego. Sube de nivel, abre cofres y compite con tus amigos.</p></div></section>
    <form class="panel onb" data-form="onboard">
      <label class="fld"><span>¿Cómo te llamas?</span><input name="n" maxlength="24" required autocomplete="given-name" placeholder="Tu nombre"></label>
      <div class="fld"><span>Tu color</span>${viewColorPicker(S.color, 'setProfileColor')}</div>
      <div class="fld"><span>¿Con qué empiezas?</span><div class="starters">${starters.map(c =>
        `<button type="button" class="starter ${ui.onboardCamps[c.id] ? 'on' : ''}" data-act="toggleStarter" data-k="${c.id}" aria-pressed="${!!ui.onboardCamps[c.id]}"><span class="check">${GLYPH.check}</span><span><b>${c.title}</b><small>${c.sub}</small></span></button>`)}</div>
        <p class="hint">Elige 1 o 2 para empezar: mejor poco y constante. Luego puedes añadir más o crear las tuyas.</p></div>
      <button class="btn primary wide">Empezar</button>
    </form>
    ${when(ui.sync !== 'off', '<p class="hint center">¿Ya tienes cuenta? <button class="linkbtn" data-act="syncInfo">Entra aquí</button></p>')}`;
}
function viewLookRow(label, field, options, current, custom = true) {
  const cur = String(current || '');
  return `<div class="look-row"><span class="label">${label}</span><div class="swatches">${options.map(v =>
    `<button type="button" data-act="setLook" data-f="${field}" data-v="${v}" aria-pressed="${cur.toLowerCase() === v.toLowerCase()}" aria-label="${label} ${v}" style="background:${v}"></button>`).join('')}
    ${custom ? `<label class="swatch-custom ${cur && !options.some(o => o.toLowerCase() === cur.toLowerCase()) ? 'on' : ''}" title="Otro color" style="${cur && !options.some(o => o.toLowerCase() === cur.toLowerCase()) ? `background:${cur}` : ''}"><input type="color" value="${cur || '#888888'}" data-color-act="setLook" data-f="${field}" aria-label="Otro color de ${label.toLowerCase()}"><span>+</span></label>` : ''}</div></div>`;
}
const chipsRow = (label, field, map, current) => `<div class="look-row"><span class="label">${label}</span><div class="chips">${Object.entries(map).map(([v, t]) => chip(field, v, t, current)).join('')}</div></div>`;
const yesNo = (label, field, current, yes = 'Sí', no = 'No') => `<div class="look-row"><span class="label">${label}</span><div class="chips">${chip(field, true, yes, !!current)}${chip(field, false, no, !!current)}</div></div>`;
const LOOK_TABS = { cara: 'Cara', pelo: 'Pelo', ropa: 'Ropa', extras: 'Extras' };
function viewLookControls(L) {
  const C = Character.COLORS, T = Character.STYLES;
  switch (ui.lookTab) {
    case 'pelo': return [
      chipsRow('Peinado', 'hairStyle', T.hairStyle, L.hairStyle),
      viewLookRow('Color', 'hair', C.hair, L.hair),
      `<div class="look-row"><span class="label">Puntas de otro color</span><div class="chips">${chip('hair2', 'null', 'No', L.hair2 === null ? 'null' : '')}</div></div>`,
      viewLookRow('Color de las puntas', 'hair2', C.hair, L.hair2 || ''),
      yesNo('Flequillo', 'bangs', L.bangs), yesNo('Trencitas en la cara', 'braids', L.braids),
    ].join('');
    case 'ropa': return [
      chipsRow('Arriba', 'top', T.top, L.top), viewLookRow('Color', 'topColor', C.cloth, L.topColor),
      when(['capas', 'camisa', 'chaqueta'].includes(L.top), viewLookRow(L.top === 'capas' ? 'Manga de debajo' : 'Camiseta de dentro', 'top2', C.cloth, L.top2)),
      chipsRow('Estampado', 'pattern', T.pattern, L.pattern), when(L.pattern !== 'liso', viewLookRow('Color del estampado', 'stripe', C.cloth, L.stripe)),
      chipsRow('Abajo', 'bottom', T.bottom, L.bottom), viewLookRow('Color', 'bottomColor', C.bottom, L.bottomColor),
      when(L.bottom === 'chandal', viewLookRow('Color de la raya', 'stripe', C.cloth, L.stripe)),
      when(L.bottom === 'corto' || L.bottom === 'falda', chipsRow('Piernas', 'legs', T.legs, L.legs) + when(L.legs !== 'piel', viewLookRow('Color de las medias', 'legsColor', C.legs, L.legsColor))),
      chipsRow('Calzado', 'shoes', T.shoes, L.shoes), viewLookRow('Color', 'shoesColor', C.shoes, L.shoesColor),
    ].join('');
    case 'extras': return [
      chipsRow('Cabeza', 'head', T.head, L.head), when(L.head !== 'no', viewLookRow('Color', 'headColor', C.head, L.headColor)),
      chipsRow('Bolsa', 'bag', T.bag, L.bag), when(L.bag === 'bolso' || L.bag === 'rinonera', viewLookRow('Color', 'bagColor', C.cloth, L.bagColor)),
      yesNo('Collar', 'necklace', L.necklace), yesNo('Cadena', 'chain', L.chain), yesNo('Pendientes', 'earrings', L.earrings),
    ].join('');
    default: return [
      viewLookRow('Piel', 'skin', C.skin, L.skin), viewLookRow('Ojos', 'eyes', C.eyes, L.eyes),
      chipsRow('Gafas', 'glasses', T.glasses, L.glasses), chipsRow('Barba', 'beard', T.beard, L.beard),
      yesNo('Pecas', 'freckles', L.freckles), yesNo('Colorete', 'blush', L.blush),
    ].join('');
  }
}
const chip = (field, value, label, current) => {
  const lock = unlockState(field + ':' + value);
  if (!lock.ok) return `<button type="button" class="chip-btn locked" data-act="lockedLook" data-k="${field}:${value}" title="${esc(lock.how)}">${GLYPH.lock}${label} <small>${esc(lock.short)}</small></button>`;
  return `<button type="button" class="chip-btn ${Character.PREMIUM[field + ':' + value] ? 'special' : ''}" data-act="setLook" data-f="${field}" data-v="${value}" aria-pressed="${String(current) === String(value)}">${label}</button>`;
};
/* ---------- Personaje ilustrado: se pide desde aquí y lo genera el ordenador de Pau ---------- */
const AVATAR_COST = 40, AVATAR_FREE = 5;
const avatarUsed = () => S.purchases.filter(p => p.avatar && !p.wardrobeFix).length;   // ponerse lo comprado en la tienda no gasta cambios gratis
const avatarFreeLeft = () => Math.max(0, AVATAR_FREE - avatarUsed());
const avatarCost = () => (avatarFreeLeft() > 0 ? 0 : AVATAR_COST);   // los 5 primeros cambios son gratis
/** Lo que define al personaje: si cambia respecto a lo último enviado, hay cambios por enviar. */
// Los objetos que se pegan encima no cuentan: cambiarlos no pide personaje nuevo
const avatarSpecKey = () => JSON.stringify({ look: Object.assign({}, Character.upgrade(S.look)) });
const specNorm = k => { try { const o = JSON.parse(k); o.items = (o.items || []).filter(i => P_ITEM[i]).sort(); return JSON.stringify(o); } catch { return k; } };
const avatarPending = () => !S.avatarUrl || specNorm(S.avatarSent) !== avatarSpecKey();
const COLOR_NAMES = [['black', 20, 20, 22], ['charcoal grey', 60, 58, 62], ['grey', 140, 138, 140], ['light grey', 205, 203, 200], ['white', 245, 243, 238], ['cream', 236, 226, 205], ['beige', 201, 188, 164],
  ['brown', 110, 70, 45], ['dark brown', 60, 36, 24], ['light brown', 160, 115, 75], ['blonde', 210, 170, 100], ['platinum blonde', 232, 220, 192], ['red', 200, 50, 45], ['ginger', 184, 67, 44], ['burgundy', 110, 30, 40],
  ['orange', 230, 130, 40], ['yellow', 242, 193, 78], ['olive green', 74, 90, 58], ['green', 63, 140, 71], ['mint green', 150, 220, 180], ['neon green', 63, 224, 160], ['teal', 40, 130, 130], ['light blue', 140, 175, 215],
  ['blue', 60, 100, 200], ['navy blue', 34, 56, 94], ['denim blue', 70, 95, 140], ['purple', 120, 80, 180], ['lavender', 170, 140, 240], ['pink', 229, 138, 176], ['hot pink', 240, 70, 150], ['gold', 232, 184, 74]];
function colorName(hex) {
  const h = String(hex || '').replace('#', ''); if (h.length < 6) return '';
  const [r, g, b] = [0, 2, 4].map(i => parseInt(h.substr(i, 2), 16));
  return COLOR_NAMES.reduce((best, c) => { const d = (c[1] - r) ** 2 + (c[2] - g) ** 2 + (c[3] - b) ** 2; return d < best.d ? { d, n: c[0] } : best; }, { d: 1e9, n: '' }).n;
}
function skinName(hex) {
  const h = String(hex || '#F1C8A5').replace('#', ''), l = [0, 2, 4].map(i => parseInt(h.substr(i, 2), 16)).reduce((a, v) => a + v, 0) / 3;
  return l > 215 ? 'very fair' : l > 190 ? 'fair' : l > 165 ? 'light tan' : l > 135 ? 'tan' : l > 100 ? 'brown' : 'dark brown';
}
const P_HAIR = { corto: 'short neat hair', revuelto: 'messy tousled hair', rapado: 'a buzz cut', melena: 'a chin length bob haircut', largo: 'long straight hair', mono: 'hair in a high bun', coletas: 'two high pigtails', trenzas: 'two long braids', rizos: 'short curly hair', afro: 'a big round afro', cresta: 'a spiky mohawk' };
const P_GLASSES = { finas: 'thin round glasses', pasta: 'thick black rectangular glasses', sol: 'black sunglasses', estrella: 'star shaped sunglasses', corazon: 'heart shaped sunglasses', vr: 'a futuristic visor' };
const P_HEAD = { gorra: 'baseball cap', gorro: 'knitted beanie', bucket: 'bucket hat', bandana: 'bandana', horquillas: 'hair clips', gato: 'beanie with cat ears', corona: 'small golden crown', vikingo: 'viking helmet with horns', halo: 'golden halo floating above the head' };
const P_TOP = { camiseta: 'oversized t-shirt', sudadera: 'oversized hoodie', jersey: 'oversized knit sweater', capas: 'oversized t-shirt layered over a long sleeve shirt', camisa: 'open oversized shirt over a t-shirt', chaqueta: 'oversized open bomber jacket over a t-shirt' };
const P_BOTTOM = { cargo: 'baggy cargo pants', vaqueros: 'baggy wide leg jeans', chandal: 'baggy track pants with side stripes', corto: 'loose shorts', falda: 'pleated mini skirt' };
const P_LEGS = { medias: 'tights', rejilla: 'fishnet tights', rayas: 'striped tights' };
const P_SHOES = { bambas: 'chunky sneakers', altas: 'high top sneakers', botas: 'chunky boots', plataformas: 'platform shoes', doradas: 'shiny golden sneakers', neon: 'neon green sneakers' };
const P_BAG = { bolso: 'crossbody bag', mochila: 'backpack', rinonera: 'fanny pack worn across the chest', capa: 'cape', guitarra: 'guitar on the back', alas: 'small white angel wings on the back' };
// Solo lo que va puesto encima del cuerpo; lo de las manos y los pies se pega luego (ITEM_FIT)
const P_ITEM = { llavero: 'keychain hanging from the belt', auriculares: 'headphones around the neck', toalla: 'a towel over the shoulder' };
const P_WHO = { chica: 'girl', chico: 'boy', neutro: 'young person' };
/** Traduce el personaje del editor a la descripción que entiende el generador. */
function lookToPrompt(look, items) {
  const L = Character.upgrade(look), c = colorName;
  const beard = L.beard && L.beard !== 'no' ? (L.beard === 'bigote' ? ' with a visible mustache' : ' with a visible short full beard and mustache') : '';
  const parts = [`${P_WHO[L.gen] || 'young person'}${beard}`, `${c(L.hair)} colored hair, ${P_HAIR[L.hairStyle] || 'short hair'}${L.hair2 ? ` with ${c(L.hair2)} tips` : ''}${L.bangs ? ' with bangs' : ''}`, `${skinName(L.skin)} skin`];
  if (L.eyes) parts.push(`${c(L.eyes)} eyes`);
  if (L.freckles) parts.push('freckles');
  if (L.glasses && L.glasses !== 'no') parts.push(P_GLASSES[L.glasses]);
  if (L.head && L.head !== 'no') parts.push(['corona', 'halo'].includes(L.head) ? P_HEAD[L.head] : `${c(L.headColor)} ${P_HEAD[L.head]}`);
  const PAT = { rayas: `${c(L.stripe)} stripes`, cuadros: `a ${c(L.stripe)} plaid pattern`, franja: `a ${c(L.stripe)} chest stripe`, llamas: 'a flame print', camuflaje: 'a camo print', galaxia: 'a galaxy print', arcoiris: 'a rainbow print' };
  let top = `${c(L.topColor)} ${P_TOP[L.top] || 'oversized t-shirt'}${L.pattern && L.pattern !== 'liso' && PAT[L.pattern] ? ` with ${PAT[L.pattern]}` : ''}`;
  if (['capas', 'camisa', 'chaqueta'].includes(L.top)) top += ` (the inner layer is ${c(L.top2)})`;
  parts.push(top);
  parts.push(`${c(L.bottomColor)} ${P_BOTTOM[L.bottom] || 'baggy pants'}${L.bottom === 'chandal' ? ` with ${c(L.stripe)} stripes` : ''}`);
  if ((L.bottom === 'corto' || L.bottom === 'falda') && L.legs && L.legs !== 'piel') parts.push(`${c(L.legsColor)} ${P_LEGS[L.legs]}`);
  parts.push(['doradas', 'neon'].includes(L.shoes) ? P_SHOES[L.shoes] : `${c(L.shoesColor)} ${P_SHOES[L.shoes] || 'chunky sneakers'}`);
  if (L.bag && L.bag !== 'no') parts.push(['capa', 'alas', 'guitarra'].includes(L.bag) ? P_BAG[L.bag] : `${c(L.bagColor)} ${P_BAG[L.bag]}`);
  if (L.necklace) parts.push('a pendant necklace');
  if (L.chain) parts.push('a silver chain on the pants');
  if (L.earrings) parts.push('silver earrings');
  (items || []).forEach(k => { if (P_ITEM[k]) parts.push(P_ITEM[k]); });
  return parts.filter(Boolean).join(', ');
}
const AVATAR_STATUS = { pendiente: '⏳ En cola', generando: '🎨 Generándose ahora', listo: '✅ Listo', error: '⚠️ No se pudo generar' };
function viewAvatarPanel() {
  const r = S.avatarReq, cost = avatarCost(), free = avatarFreeLeft(), waiting = r && (r.status === 'pendiente' || r.status === 'generando');
  const price = cost ? `${cost} monedas` : `gratis · te quedan ${free}`;
  const sendLabel = ui.armed === 'buy:avatar' ? (cost ? `¿Gastar ${cost} monedas?` : '¿Enviar ahora?') : (S.avatarUrl ? 'Enviar cambios' : 'Crear mi personaje');
  return html`<div class="avatar-box">
    ${r ? `<p class="avatar-status st-${esc(r.status)}">${AVATAR_STATUS[r.status] || r.status}${r.status === 'error' ? ' · te hemos devuelto las monedas' : ''}</p>` : ''}
    ${waiting ? `<p class="hint">Se está preparando en el ordenador de Pau. Te llegará un aviso cuando esté.</p>`
      : avatarPending() ? html`<p class="hint">${S.avatarUrl ? '<b>Tienes cambios sin enviar.</b> ' : ''}Tu personaje <b>no cambia al momento</b>: cuando le das a enviar se dibuja en el ordenador de Pau y te avisamos al terminar.</p>
        <button class="btn primary wide" data-act="buyAvatar" ${!cloud.user ? 'disabled' : ''}>${sendLabel} · ${price}</button>`
      : '<p class="hint">Cambia lo que quieras arriba y luego envíalo. Si algo no te convence, pide un retoque.</p>'}
    ${S.avatarUrl && !waiting ? html`<form class="retouch" data-form="retouchAvatar"><label class="fld"><span>¿Algo que retocar?</span>
        <textarea name="t" rows="2" maxlength="200" placeholder="Ej: el pelo más largo, la sudadera más ancha, que sonría…"></textarea></label>
        <button class="btn">Pedir retoque · ${price}</button></form>` : ''}
    ${!cloud.user ? '<p class="hint">Necesitas cuenta para que te lo dibujen.</p>' : ''}
    ${ui.isAdmin ? `<div class="edit-row"><button class="btn ghost" data-act="avatarsForAll">Generar los personajes de todos</button></div>` : ''}</div>`;
}
/** Manda el pedido a la cola. kind: nuevo | cambio | retoque (note = lo que hay que retocar). */
async function requestAvatar(kind, note = '', opts = {}) {
  const cost = opts.free ? 0 : avatarCost(), items = [];
  const spec = Object.assign({}, Character.upgrade(S.look), { items, kind, note, base: kind === 'nuevo' ? null : S.avatarUrl });
  const { data, error } = await cloud.client.from('avatar_requests').insert({ user_id: cloud.user.id, name: S.name, spec, prompt: lookToPrompt(S.look, items), cost }).select('id,status').maybeSingle();
  if (error) { toast(missingTable(error) ? 'Falta activar los personajes en Supabase' : 'No se pudo enviar'); return false; }
  update(s => {
    s.purchases.push({ id: uid(), name: opts.free ? 'Personaje con lo nuevo de la tienda' : kind === 'retoque' ? 'Retoque de personaje' : 'Personaje ilustrado', cost, d: today(), avatar: data && data.id, wardrobeFix: !!opts.free });
    s.avatarReq = { id: data && data.id, status: 'pendiente' }; s.avatarSent = avatarSpecKey();
  }, { reward: false });
  toast('⏳ Enviado. Te avisamos cuando esté listo');
  clearTimeout(avatarTimer); avatarTimer = setTimeout(checkAvatar, 120000);
  return true;
}
let avatarTimer = null;
/** Mira cómo va tu último pedido; si está listo se pone solo, si falló se devuelven las monedas. */
async function checkAvatar() {
  clearTimeout(avatarTimer);
  if (!cloud.user || ui.avatarTable === false) return;
  const { data, error } = await cloud.client.from('avatar_requests').select('id,status,image_url,cost,error').eq('user_id', cloud.user.id).order('id', { ascending: false }).limit(1);
  if (error) { if (missingTable(error)) ui.avatarTable = false; return; }
  const r = data && data[0]; if (!r) return;
  const prev = S.avatarReq || {}, changed = prev.id !== r.id || prev.status !== r.status;
  if (r.status === 'listo' && r.image_url && S.avatarUrl !== r.image_url) {
    update(s => { s.avatarUrl = r.image_url; s.avatarReq = { id: r.id, status: r.status }; if (!s.avatarSent) s.avatarSent = avatarSpecKey(); }, { reward: false });
    toast('🎨 ¡Tu personaje ilustrado ya está listo!'); return;
  }
  if (r.status === 'error' && r.cost && !S.avatarRefunds.includes(r.id)) {
    update(s => { s.avatarRefunds.push(r.id); s.coinLog.push({ id: uid(), d: today(), amount: r.cost, note: 'Devolución: personaje no generado' }); s.avatarReq = { id: r.id, status: r.status }; }, { reward: false });
  } else if (changed) { S.avatarReq = { id: r.id, status: r.status }; render(); }
  if (r.status === 'pendiente' || r.status === 'generando') avatarTimer = setTimeout(checkAvatar, 120000);
}
function viewProfile() {
  const L = Character.upgrade(S.look), xp = totalXP();
  return html`<section class="c-hero profile-hero" ${heroStyle()}>
    <div class="me-row"><span class="big-ava ${!S.photo && S.avatarUrl ? 'ill' : ''}">${S.photo ? `<img src="${S.photo}" alt="Tu foto">` : S.avatarUrl ? `<img src="${esc(S.avatarUrl)}" alt="">` : `<img class="pix" src="${Character.face(L)}" alt="">`}</span>
      <div><h2>${esc(S.name || 'Tu perfil')}</h2><p>Nivel ${levelOf(xp)} · ${rankFor(levelOf(xp))}</p></div></div>
    <div class="edit-row"><label class="btn dark file-btn">${S.photo ? 'Cambiar foto' : 'Subir foto'}<input type="file" accept="image/*" data-photo hidden></label>
      ${when(S.photo, '<button class="btn on-color" data-act="removePhoto">Quitar foto</button>')}</div></section>
    <section class="panel"><h3>Tú</h3>
      <form class="inrow" data-form="saveProfile"><input name="n" maxlength="24" required value="${esc(S.name)}" aria-label="Tu nombre"><button class="btn">Guardar nombre</button></form>
      <div class="fld"><span>Tu color: pinta tu tarjeta y tu sitio en el ranking</span>${viewColorPicker(S.color, 'setProfileColor')}</div>
      <div class="fld"><span>Tono de la app: solo cambia cómo la ves tú</span><div class="tones" role="radiogroup" aria-label="Tono de la app">${TONES.map(([k, n, a, b]) => `<button data-act="setTone" data-k="${k}" role="radio" aria-checked="${tone() === k}" style="--a:${a};--b:${b}"><i></i>${n}</button>`).join('')}</div></div></section>
    <section class="panel"><h3>Tu personaje <button class="btn ghost" data-act="randomLook">Aleatorio</button></h3>
      <div class="look-row"><span class="label">Eres</span><div class="chips">${Object.entries({ chica: 'Chica', chico: 'Chico', neutro: 'Prefiero no decir' }).map(([k, t]) => `<button type="button" class="chip-btn" data-act="setLook" data-f="gen" data-v="${k}" aria-pressed="${(Character.upgrade(S.look).gen || '') === k}">${t}</button>`).join('')}</div></div>
      <div class="look-tabs" role="tablist">${Object.entries(LOOK_TABS).map(([k, t]) => `<button role="tab" data-act="lookTab" data-k="${k}" aria-selected="${ui.lookTab === k}">${t}</button>`).join('')}</div>
      <div class="look-editor"><div class="look-preview" style="background:${colorHex(S.color)}">${viewAxis('happy')}${S.avatarUrl && avatarPending() ? '<span class="draft-thumb text">Cambios sin enviar</span>' : ''}</div>
        <div class="look-controls">${viewLookControls(L)}</div></div>
      <p class="hint">Lo que desbloqueas en el inventario (cascos, llavero, handycam, skate) se lo pone tu personaje.</p>
      ${viewAvatarPanel()}</section>
    <button class="teaser idea-teaser" data-act="open" data-id="ideas"><span class="teaser-ico">${GLYPH.star || '+'}</span><span class="txt"><b>Buzón de ideas</b><small>¿Echas algo en falta? Una campaña, un deporte, algo de la app…</small></span><span class="go">${GLYPH.chev}</span></button>
${viewPushPanel()}
    <section class="panel"><h3>Cuenta</h3>
      ${cloud.user ? html`<p class="hint">Conectado como <b>${esc(cloud.user.email || '')}</b>. ${SYNC_LABEL[ui.sync]}.</p>
        <div class="edit-row"><button class="btn danger" data-act="signOut">Cerrar sesión</button></div>
        ${when(!ui.profileExtras, '<p class="hint">Para que los demás vean tu foto y tu personaje en el ranking, falta ejecutar <b>supabase-perfil.sql</b> en Supabase.</p>')}`
        : ui.sync === 'off' ? '<p class="hint">Sin conexión con Supabase: todo se guarda en este dispositivo.</p>'
        : '<p class="hint">Crea una cuenta para guardar tu progreso, usarlo en varios dispositivos y salir en el ranking.</p><button class="btn primary" data-act="syncInfo">Crear cuenta o entrar</button>'}</section>`;
}
// ---------- Instalar la app en la pantalla de inicio ----------
let installPrompt = null;
window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); installPrompt = e; if (S.onboarded) render(); });
window.addEventListener('appinstalled', () => { installPrompt = null; toast('📲 ¡App instalada! Ábrela desde el icono'); render(); });
const isMobile = () => /Android|iPhone|iPad|iPod/.test(navigator.userAgent);
const installHidden = () => { try { return localStorage.getItem('modo-campana-instalar') === 'no'; } catch (e) { return false; } };
function viewInstallSteps() {
  if (isIOS()) return html`<ol class="steps"><li>Abre la app en <b>Safari</b> (en otros navegadores de iPhone no sale la opción).</li>
    <li>Toca el botón <b>Compartir</b> <span class="kbd">⬆︎</span>, el cuadrado con la flecha hacia arriba, abajo en el centro.</li>
    <li>Baja y elige <b>Añadir a pantalla de inicio</b>.</li><li>Dale a <b>Añadir</b> y abre la app desde el icono del cofre.</li></ol>`;
  const btn = installPrompt ? '<button class="btn primary wide" data-act="installApp">📲 Instalar la app</button>' : '';
  if (!isMobile()) return html`${btn}<ol class="steps"><li>En <b>Chrome</b> o <b>Edge</b>, busca el icono de instalar <span class="kbd">⊕</span> a la derecha de la barra de direcciones.</li><li>Dale a <b>Instalar</b>. Se abrirá en su propia ventana, como un programa.</li></ol>`;
  return html`${btn}<p class="hint">${btn ? 'Si el botón no funciona, hazlo a mano:' : 'En Android:'}</p>
    <ol class="steps"><li><b>Chrome:</b> menú <span class="kbd">⋮</span> arriba a la derecha → <b>Instalar aplicación</b> o <b>Añadir a pantalla de inicio</b>.</li>
    <li><b>Samsung Internet:</b> menú <span class="kbd">≡</span> abajo a la derecha → <b>Añadir página a</b> → <b>Pantalla de inicio</b>.</li>
    <li>Ábrela desde el icono del cofre.</li></ol>`;
}
function viewInstallCard() {
  if (isStandalone() || installHidden() || !S.onboarded || (!isMobile() && !installPrompt)) return '';
  return html`<section class="panel install-card nofold"><h3>📲 Ponla en tu pantalla de inicio</h3>
    <p class="hint">Así se abre como una app, a pantalla completa, y te pueden llegar los avisos.</p>
    ${viewInstallSteps()}<button class="btn ghost" data-act="hideInstall">Ahora no</button></section>`;
}
/** En el Inicio, a partir del segundo día de uso: casi nadie tenía los avisos puestos. */
function viewPushCard() {
  if (!cloud.user || avisos.endpoint || starterVisible() || activeDays().size < 2) return '';
  let hid = null; try { hid = localStorage.getItem('mc-pushcard'); } catch (e) { /* sin almacenamiento */ }
  if (hid && dayNum(today()) - dayNum(hid) < 7) return '';
  if ('Notification' in window && Notification.permission === 'denied') return '';
  const ios = isIOS() && !isStandalone();
  if (!ios && !pushSupported()) return '';
  return html`<section class="panel nofold push-card"><h3>🔔 Que no se te escape la racha</h3>
    <p class="hint">Te aviso si te faltan misiones para el cofre, si tu racha está en peligro o si alguien te pasa en la liga. Nada más.</p>
    ${ios ? html`<p class="hint">En iPhone primero hay que poner la app en la pantalla de inicio:</p>${viewInstallSteps()}<p class="hint">Luego ábrela desde el icono y toca «Activar avisos».</p>` : '<button class="btn primary wide" data-act="pushOn">Activar avisos</button>'}
    <button class="btn ghost sm" data-act="pushCardHide">Ahora no</button></section>`;
}
function viewPushPanel() {
  const on = !!avisos.endpoint && (!('Notification' in window) || Notification.permission === 'granted');
  let body;
  if (!cloud.user) body = '<p class="hint">Entra con tu cuenta para recibir avisos en el móvil.</p>';
  else if (isIOS() && !isStandalone()) body = html`<p class="hint">En iPhone los avisos solo funcionan con la app en la pantalla de inicio. Así se hace:</p>${viewInstallSteps()}<p class="hint">Luego ábrela desde el icono y vuelve aquí para activarlos.</p>`;
  else if (!pushSupported()) body = '<p class="hint">Este navegador no permite avisos. Prueba desde la app instalada o con Chrome.</p>';
  else if ('Notification' in window && Notification.permission === 'denied') body = '<p class="hint">Has bloqueado los avisos. Actívalos en los ajustes del móvil (Notificaciones → Modo Campaña) y vuelve aquí.</p>';
  else if (!on) body = '<p class="hint">Te aviso si se te olvidan las misiones del día, si te pasan en la liga o si te retan. Tú eliges cuáles.</p><button class="btn primary wide" data-act="pushOn">🔔 Activar avisos en este móvil</button>';
  else body = html`<div class="push-hours"><label class="fld"><span>Primer recordatorio</span><select data-act-change="pushHour2"><option value="" ${avisos.hour2 == null ? 'selected' : ''}>Ninguno</option>${Array.from({ length: 16 }, (_, i) => i + 8).map(h => `<option value="${h}" ${avisos.hour2 === h ? 'selected' : ''}>${h}:00</option>`)}</select></label>
    <label class="fld"><span>Segundo recordatorio</span><select data-act-change="pushHour">${Array.from({ length: 16 }, (_, i) => i + 8).map(h => `<option value="${h}" ${avisos.hour === h ? 'selected' : ''}>${h}:00</option>`)}</select></label></div>
    <span class="label">Quiero que me avises de</span><div class="chips">${Object.entries(PUSH_KINDS).map(([k, t]) => `<button class="chip-btn" data-act="pushKind" data-k="${k}" aria-pressed="${avisos.kinds.includes(k)}">${t}</button>`).join('')}</div>
    <p class="hint">Como mucho dos al día, y solo si aún no has hecho las misiones de ese día. ${S.rivals.length ? 'Los avisos de la liga, la caña y las reacciones solo llegan de tus rivales.' : ''}</p>
    <div class="edit-row"><button class="btn" data-act="pushTest">Probar aviso</button><button class="btn ghost" data-act="pushOff">Desactivar</button></div>`;
  return html`<section class="panel push-panel"><h3>Avisos <span class="label">${on ? '🔔 activados' : 'desactivados'}</span></h3>${body}</section>`;
}
function viewIdeas() {
  const kinds = Object.entries(IDEA_KINDS).map(([k, t]) => `<button type="button" class="chip-btn" data-act="ideaKind" data-k="${k}" aria-pressed="${ui.ideaKind === k}">${t}</button>`).join('');
  const hero = html`<section class="c-hero idea-hero"><span class="pill">${GLYPH.star || ''}Buzón de ideas</span><h2>¿Qué le falta a la app?</h2>
    <p>Pide una campaña distinta, un deporte que no sale o cualquier cosa que te motivaría más. ${ui.isAdmin ? 'Tú decides qué entra.' : 'Pau lo revisa y te dice si entra.'}</p></section>`;
  if (!cloud.user) return hero + '<section class="panel"><p class="hint">Entra con tu cuenta para mandar ideas.</p><button class="btn primary" data-act="syncInfo">Crear cuenta o entrar</button></section>';
  if (ui.ideasState === 'missing') return hero + '<section class="panel"><p class="hint">El buzón aún no está activado. Hay que ejecutar <b>supabase-sugerencias.sql</b> en Supabase.</p></section>';
  const list = ui.ideas || [];
  const forClaude = ui.isAdmin ? ideasForClaude() : '';
  const admin = ui.isAdmin ? html`<section class="panel admin-ideas"><h3>Para Claude <span class="label">${list.filter(i => i.status === 'aceptada').length} aceptadas</span></h3>
    ${forClaude ? `<p class="hint">Copia esto y pégalo en el chat con Claude para que lo meta en la app. Luego márcalas como hechas.</p><textarea readonly rows="5" id="for-claude">${esc(forClaude)}</textarea><button class="btn primary" data-act="copyForClaude">Copiar para Claude</button>`
      : '<p class="hint">Cuando aceptes ideas, aquí te saldrá el texto para pasárselo a Claude.</p>'}</section>` : '';
  const item = i => {
    const mine = i.user_id === cloud.user.id, when_ = new Date(i.created_at).toLocaleDateString('es-ES', { day: 'numeric', month: 'short' });
    const actions = ui.isAdmin
      ? `<div class="edit-row">${['aceptada', 'rechazada', 'hecha'].filter(st => st !== i.status).map(st => `<button class="btn ${st === 'aceptada' ? 'primary' : st === 'rechazada' ? 'danger' : ''}" data-act="setIdea" data-id="${i.id}" data-k="${st}">${{ aceptada: 'Aceptar', rechazada: 'Descartar', hecha: 'Ya está hecha' }[st]}</button>`).join('')}
         <button class="btn ghost" data-act="replyIdea" data-id="${i.id}">${i.reply ? 'Cambiar nota' : 'Añadir nota'}</button>${confirmBtn('deleteIdea', 'idea' + i.id, 'Borrar')}</div>`
      : (mine && i.status === 'pendiente' ? `<div class="edit-row">${confirmBtn('deleteIdea', 'idea' + i.id, 'Borrar')}</div>` : '');
    return `<li class="idea st-${i.status}"><div class="idea-h"><span class="label">${esc(IDEA_KINDS[i.kind] || i.kind)}</span><span class="idea-st">${IDEA_STATUS[i.status] || i.status}</span></div>
      <p>${esc(i.text)}</p>${i.reply ? `<p class="idea-reply"><b>Respuesta:</b> ${esc(i.reply)}</p>` : ''}<small class="hint">${mine ? 'Tú' : esc(i.name || 'Alguien')} · ${when_}</small>${actions}</li>`;
  };
  return hero + html`<section class="panel"><h3>Mandar una idea</h3>
    <form class="stack-s" data-form="sendIdea"><div class="chips">${kinds}</div>
      <textarea name="t" rows="3" maxlength="600" required placeholder="${{ campana: 'Ej: una campaña para aprender a cocinar', ejercicio: 'Ej: que salga baile como ejercicio', funcion: 'Ej: poder poner recordatorios', otro: 'Cuéntalo como quieras' }[ui.ideaKind]}"></textarea>
      <button class="btn primary">Enviar idea</button></form>
    ${when(ui.ideaKind === 'ejercicio', '<p class="hint">Truco: en tus rutinas ya puedes añadir cualquier ejercicio con su nombre, por repeticiones, peso o tiempo. Si lo que quieres es otra cosa, cuéntalo aquí.</p>')}
    ${when(ui.ideaKind === 'campana', '<p class="hint">Truco: ya puedes crear tus propias campañas con sus niveles y misiones desde Inicio. Si quieres una ya montada para todos, pídela aquí.</p>')}</section>`
    + admin
    + html`<section class="panel"><h3>Ideas de todos <span class="label">${list.length}</span></h3>
      ${ui.ideasState === 'loading' && !list.length ? '<p class="hint">Cargando…</p>' : list.length ? `<ul class="ideas">${list.map(item).join('')}</ul>` : '<p class="hint">Todavía no hay ideas. Sé el primero.</p>'}</section>`;
}
function viewRankTeaser() {
  if (!cloud.user || ui.rankingState !== 'ok') return '';
  const rows = rankedPlayers('week'), pos = rows.findIndex(r => r.me);
  if (pos < 0) return '';
  if (rows.length < 2) return html`<button class="teaser" data-act="open" data-id="ranking"><span class="teaser-ico">${ic('trofeo', 'big')}</span><span class="txt"><b>Tu liga está vacía</b><small>Invita a alguien y competid por la semana</small></span><span class="go">${GLYPH.chev}</span></button>`;
  const ahead = pos > 0 ? rows[pos - 1] : null, me = rows[pos];
  const sub = ahead ? `A ${ahead.week_xp - me.week_xp + 1} XP de pasar a ${esc(ahead.name)}` : `Le sacas ${me.week_xp - rows[1].week_xp} XP a ${esc(rows[1].name)}`;
  return html`<button class="teaser ${pos === 0 ? 'first' : ''}" data-act="open" data-id="ranking"><span class="teaser-pos num">${pos + 1}º</span>
    <span class="txt"><b>Vas ${pos + 1}º de ${rows.length} esta semana</b><small>${sub}</small></span><span class="go">${GLYPH.chev}</span></button>`;
}
/** Ánimo de cualquier jugador: el tuyo se calcula entero; el de los demás, por su racha. */
function playerMood(r) {
  if (r.me) return mood().kind;
  if (r.streak >= 3) return 'fire';
  if (r.streak >= 1) return 'happy';
  return r.xp > 0 ? 'tired' : 'idle';
}
const playerPixel = r => Character.image(r.look || Character.BASE, { items: (r.look && r.look.items) || [], mood: playerMood(r) });
const MOOD_TEXT = { fire: 'En racha', happy: 'Activo', proud: 'Cofre abierto', tired: 'Lleva días parado', idle: 'Recién llegado' };
/** La plaza: todos los personajes, los tres primeros en el podio y quien está parado, en el banco. */
function viewPlaza(rows) {
  const tab = ui.rankTab, score = r => (tab === 'week' ? r.week_xp : r.xp);
  const podium = rows.slice(0, 3), others = rows.slice(3);
  const blocks = [{ x: 50, h: 24 }, { x: 31, h: 17 }, { x: 69, h: 11 }];
  // El resto, por orden de ranking: primero a los lados del podio (delante), luego en los huecos de detrás.
  // Así nadie queda tapado por el podio aunque seáis muchos.
  const slots = [{ x: 10, b: 1, s: 0.86 }, { x: 90, b: 1, s: 0.86 }, { x: 19, b: 36, s: 0.62 }, { x: 81, b: 36, s: 0.62 },
    { x: 6, b: 40, s: 0.56 }, { x: 94, b: 40, s: 0.56 }, { x: 40, b: 33, s: 0.56 }, { x: 60, b: 33, s: 0.56 }];
  const placed = others.slice(0, slots.length).map((r, i) => [r, slots[i], playerMood(r) === 'tired' ? 'tired' : '']);
  const person = (r, x, b, sc, extra = '') => {
    const m = playerMood(r), bg = colorHex(r.color);
    return `<button class="pl m-${m} ${r.me ? 'me' : ''} ${extra}" style="left:${x}%;bottom:calc(${b}% - 3px);--s:${sc};z-index:${extra.includes('on-podium') ? 80 : b < 10 ? 70 : Math.round(55 - b)}" data-act="openPlayer" data-id="${esc(r.user_id)}" aria-label="${esc(r.name)}">
      <span class="tag" style="background:${bg};color:${inkFor(bg)}">${esc(r.name)}</span>${extra.includes('first') ? `<img class="crown" src="${Scene.crown()}" alt="">` : ''}
      ${illOf(r) ? illImg(illOf(r), playerPixel(r), 'pl-img ill-img', r.look && r.look.items) : `<img class="pl-img" src="${playerPixel(r)}" alt="">`}${m === 'tired' ? '<span class="zzz">z<b>z</b></span>' : ''}</button>`;
  };
  const hidden = others.length - placed.length;
  // Con WebGL va la plaza 3D (se monta después de pintar); si no, la de siempre
  if (canP3()) { ui.p3rows = rows.slice(0, 16).map(r => p3Row(r, `${score(r)} XP`)); return `<section class="plaza p3" data-p3 aria-label="Plaza del ranking">${p3 ? '' : '<div class="p3-wait"><img src="assets/cofre.png" alt=""><span>Montando la plaza…</span></div>'}</section>`; }
  return html`<section class="plaza plaza3d">
    ${podium.map((r, i) => `<span class="podium p${i + 1}" style="left:${blocks[i].x}%;height:${blocks[i].h}%">${ic(['oro', 'plata', 'bronce'][i], 'medal')}<b>${i + 1}</b><small class="num">${score(r)} XP</small></span>`)}
    ${podium.map((r, i) => person(r, blocks[i].x, blocks[i].h, 1, i === 0 ? 'first on-podium' : 'on-podium'))}
    ${placed.map(([r, p, extra]) => person(r, p.x, p.b, p.s, extra))}
    ${when(hidden > 0, `<span class="plaza-more">+${hidden}</span>`)}
  </section>`;
}
// ---------- Plaza 3D: se carga aparte (three.js) solo al abrir el ranking ----------
let p3 = null, p3Load = null, p3Failed = false;
const p3Host = document.createElement('div'); p3Host.className = 'p3-host';
const canP3 = () => { if (p3Failed) return false; try { const c = document.createElement('canvas'); return !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl'))); } catch { return false; } };
function p3Row(r, scoreText) {
  const bg = colorHex(r.color), ill = illOf(r), items = overlayItems(r.look && r.look.items), fallback = playerPixel(r);
  const src = ill ? (items.length ? dressAvatar(ill, items).catch(() => ill) : ill) : fallback;
  return { id: r.user_id, name: r.name, me: !!r.me, color: bg, ink: inkFor(bg) === '#111111' ? '#21180F' : '#FFFFFF', mood: playerMood(r), scoreText,
    src, fallback, pixel: !ill, srcKey: (ill || 'pix:' + JSON.stringify(r.look || {})) + '|' + items.join(',') };
}
function syncPlaza3d() {
  const sec = document.querySelector('[data-p3]');
  if (!sec) { if (p3) p3.pause(); return; }
  const go = () => { p3.attach(sec); p3.update(ui.p3rows || []); };
  if (p3) return go();
  p3Load = p3Load || import('./plaza3d.js').then(m => { p3 = m.mountPlaza(p3Host, { reduceMotion: reduceMotion() }); });
  p3Load.then(() => { const s = document.querySelector('[data-p3]'); if (s) { p3.attach(s); p3.update(ui.p3rows || []); } })
    .catch(e => { console.warn('Plaza 3D', e); p3Failed = true; p3Load = null; render(); });
}
function viewPlayer() {
  const rows = ui.ranking ? rankedPlayers('week') : [], r = (ui.ranking ? rankedPlayers('week', true) : []).find(x => x.user_id === ui.playerId);
  if (!r) return '<section class="panel"><p class="hint">No encuentro a esta persona. Vuelve al ranking.</p><button class="btn" data-act="open" data-id="ranking">Ir al ranking</button></section>';
  const pos = Math.max(1, rows.findIndex(x => x.user_id === r.user_id) + 1), bg = colorHex(r.color), ink = inkFor(bg), m = playerMood(r);
  const items = ALL_ITEMS.filter(i => ((r.look && r.look.items) || []).includes(i.key));
  return html`<section class="c-hero player-hero" style="--hero-bg:${bg};--hero-ink:${ink}" data-ink="${ink === '#111111' ? 'dark' : 'light'}">
      <div class="player-top"><div class="player-char ${'m-' + m}">${illOf(r) ? illImg(illOf(r), playerPixel(r), 'ill-img', r.look && r.look.items) : `<img src="${playerPixel(r)}" alt="">`}</div>
        <div class="player-info"><span class="pill">${ic(pos <= 3 ? ['oro', 'plata', 'bronce'][pos - 1] : 'trofeo')}${pos}º esta semana</span><h2>${esc(r.name)}</h2><p>Nivel ${r.level} · ${rankFor(r.level)}</p><p class="mood-chip">${MOOD_TEXT[m]}</p></div></div></section>
    <section class="panel"><h3>Esta semana</h3>
      <div class="trio"><div><b class="num">${r.week_xp}</b><span>XP</span></div><div><b class="num">${r.streak}</b><span>${r.streak === 1 ? 'día seguido' : 'días seguidos'}</span></div><div><b class="num">${r.chests_week}</b><span>${r.chests_week === 1 ? 'cofre' : 'cofres'}</span></div></div>
      ${(() => { const parts = weekPartsOf(r), max = Math.max(1, ...parts.map(p => p[1]));
        return parts.length ? `<h4 class="from-t">De dónde sale su XP</h4><ul class="xp-from">${parts.map(([k, v]) => `<li><span>${esc(k)}</span><i style="--w:${Math.round(v / max * 100)}%"></i><b class="num">+${v}</b></li>`).join('')}</ul>` : `<p class="hint">${r.week_xp ? 'Aún no se ve de dónde sale su XP (le llegará cuando abra la app).' : 'Esta semana aún no ha sumado XP.'}</p>`; })()}
      <p class="hint num">${r.xp} XP en total.</p></section>
    <section class="panel"><h3>Lleva puesto <span class="label">${items.length}</span></h3>
      ${items.length ? `<div class="mini-items">${items.map(i => `<span title="${i.name}"><img src="${itemImg(i.key)}" alt="${i.name}"></span>`).join('')}</div>` : '<p class="hint">Ahora mismo no lleva ningún objeto.</p>'}</section>
    ${when(!r.me, viewPlayerRoutines(r))}
    ${when(!r.me, `<button class="btn wide ${S.rivals.includes(r.user_id) ? '' : 'dark'} rival-btn" data-act="toggleRival" data-id="${esc(r.user_id)}">${S.rivals.includes(r.user_id) ? '★ Es tu rival · quitar' : '☆ Añadir como rival'}</button>`)}
    ${when(!r.me && cloud.user, viewDuelForm(r))}
    ${r.me ? '<button class="btn wide" data-act="open" data-id="profile">Editar mi perfil</button>'
      : S.nudgesSent[r.user_id] === today() ? '<button class="btn wide" disabled>Ya le has dado caña hoy</button>'
      : `<button class="btn primary wide" data-act="nudge" data-id="${esc(r.user_id)}">¡Vamos! Dale caña a ${esc(r.name)}</button><p class="hint center">Le saldrá un aviso al abrir la app. Una vez al día.</p>`}
    <button class="btn ghost wide" data-act="open" data-id="ranking">Volver al ranking</button>`;
}
const ago = iso => {
  const m = Math.round((Date.now() - new Date(iso)) / 60000);
  if (m < 1) return 'ahora'; if (m < 60) return `hace ${m} min`; const h = Math.round(m / 60); if (h < 24) return `hace ${h} h`;
  const d = Math.round(h / 24); return d === 1 ? 'ayer' : d < 7 ? `hace ${d} días` : new Date(iso).toLocaleDateString('es-ES', { day: 'numeric', month: 'short' });
};
function viewPlayerRoutines(r) {
  if (!ui.sharedRoutines) { setTimeout(loadSharedRoutines, 0); return ''; }
  const p = ui.sharedRoutines.find(x => x.user_id === r.user_id);
  if (!p || !(p.routines || []).length) return '';
  return html`<section class="panel"><h3>Sus rutinas <span class="label">${p.routines.length}</span></h3><p class="hint">Así entrena ${esc(r.name)}. Copia la que quieras y ajústala a ti.</p>
    <ul class="pick-list">${p.routines.map((rt, i) => viewSharedRoutine({ user_id: p.user_id, name: p.name, color: p.color, idx: i, routine: rt })).join('')}</ul></section>`;
}

function fitChart(a, b) {
  const all = [...a, ...b]; if (all.length < 2) return '';
  const days = all.map(p => dayNum(p[0])), d0 = Math.min(...days), d1 = Math.max(d0 + 1, ...days);
  const v = all.map(p => p[1]), lo = Math.min(0, ...v), hi = Math.max(1, ...v), W = 300, H = 90;
  const X = k => 6 + (dayNum(k) - d0) / (d1 - d0) * (W - 12), Y = y => H - 8 - (y - lo) / (hi - lo) * (H - 16);
  const line = (s, cls) => s.length ? `<polyline class="${cls}" points="${s.map(p => `${X(p[0]).toFixed(1)},${Y(p[1]).toFixed(1)}`).join(' ')}"/>` : '';
  return `<svg class="fit-chart" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true"><line class="zero" x1="0" x2="${W}" y1="${Y(0)}" y2="${Y(0)}"/>${line(b, 'them')}${line(a, 'me')}</svg>`;
}
function viewFitCard(d, rival, who, me, stake) {
  const c = fitCfg(d), parts = c.parts;
  const bet = c.bet ? `<p class="fit-bet">🍽️ El que pierda: <b>${esc(c.bet)}</b></p>` : '';
  const dur = c.end ? `hasta el ${shortDate(c.end)}` : `${c.weeks} semanas`;
  if (d.status === 'pending') {
    const incoming = !iAmChallenger(d);
    return html`<li class="duel pending fit"><div class="duel-h"><span class="pill">💪 Reto de forma</span><small>${dur}</small></div>
      <p><b>${esc(incoming ? rival.name : 'Tú')}</b> ${incoming ? 'te reta' : `has retado a <b>${esc(rival.name)}</b>`} a ver quién se pone más en forma. Cada uno con sus objetivos: <b>${parts.map(k => FIT_PARTS[k].name.toLowerCase()).join(', ')}</b>. Gana quien complete más % de los suyos.</p>
      ${incoming ? `<span class="label">Tus objetivos</span>${fitGoalForm(parts, fitGoal(d))}` : ''}
      ${bet}<small class="hint">${stake}</small>
      <div class="edit-row">${incoming ? `<button class="btn primary" data-act="acceptDuel" data-id="${d.id}">Aceptar y empezar hoy</button><button class="btn ghost" data-act="declineDuel" data-id="${d.id}">Rechazar</button>`
        : `<small class="hint">Esperando a que acepte…</small><button class="btn ghost" data-act="declineDuel" data-id="${d.id}">Cancelar</button>`}</div></li>`;
  }
  const mineSc = fitScore(d), theirD = (iAmChallenger(d) ? d.opponent_data : d.challenger_data) || {}, mine = mineSc.pts, theirs = (iAmChallenger(d) ? d.opponent_score : d.challenger_score) || 0;
  const over = today() >= d.end_day, left = Math.max(0, dayNum(d.end_day) - dayNum(today())), res = S.duelsSettled[d.id];
  const elapsed = clamp01((dayNum(today()) - dayNum(d.start_day)) / Math.max(1, dayNum(d.end_day) - dayNum(d.start_day)));
  const status = over ? (res === 'win' || mine > theirs ? '¡Has ganado!' : res === 'loss' || mine < theirs ? 'Has perdido' : 'Empate') : left <= 1 ? 'Último día' : left > 60 ? `Quedan ${Math.round(left / 7)} semanas` : `Quedan ${left} días`;
  const g = fitGoal(d), pc = p => `${Math.round(p * 100)}%`;
  const rows = parts.map(k => { const a = mineSc.parts[k], b = (theirD.parts || {})[k];
    const mineCell = !g ? '–' : a && a.skip ? `<span class="sin">No cuenta</span><small>${esc(a.txt || '')}</small><small class="fg">Ya estás en tu rango: solo resta si te sales</small>` : a && a.ok ? `${pc(a.pct)}<small>${esc(a.txt || '')}</small><small class="fg">Meta: ${esc(a.goal || '')}</small>` : '<span class="sin">sin medir</span>';
    const theirCell = !theirD.set ? '–' : b && b.skip ? `<span class="sin">No cuenta</span><small class="fg">Ya está en su rango</small>` : b && b.ok ? `${b.pct}%<small>${esc(b.txt || '')}</small><small class="fg">Meta: ${esc(b.goal || '')}</small>` : '<span class="sin">sin medir</span>';
    return `<tr><th>${FIT_PARTS[k].name}</th><td>${mineCell}${a && a.ok && !a.skip ? `<div class="mini"><i style="width:${a.pct * 100}%"></i></div>` : ''}</td><td>${theirCell}${b && b.ok && !b.skip ? `<div class="mini them"><i style="width:${b.pct}%"></i></div>` : ''}</td></tr>`; }).join('');
  const needMeasure = !over && g && parts.some(k => ['peso', 'grasa', 'musculo'].includes(k) && mineSc.parts[k] && !mineSc.parts[k].ok);
  const side = (p, v, cls) => `<div class="duel-side ${cls}">${avatar(p)}<b class="num">${v}%</b><small>${esc(p.name)}</small><div class="duel-bar"><i style="width:${v}%"></i></div></div>`;
  const myS = fitPublic(d).s;
  const logForm = ui.fitLog === String(d.id) ? html`<div class="fit-log"><div class="inrow"><input data-m="kg" type="number" inputmode="decimal" step="0.1" min="30" max="250" placeholder="Peso hoy (kg)" value="${lastKg() ?? ''}">${parts.includes('grasa') ? `<input data-m="fatp" type="number" inputmode="decimal" step="0.1" placeholder="% grasa">` : ''}${parts.includes('musculo') ? `<input data-m="musp" type="number" inputmode="decimal" step="0.1" placeholder="% músculo">` : ''}</div>
      <button class="btn primary wide" data-act="logWeight">Guardar medición</button><small class="hint">Mídete siempre igual (misma báscula, por la mañana y en ayunas) para que sea justo.</small></div>` : '';
  const goalForm = (!g || ui.fitGoalEdit === String(d.id)) && fitGoalEditable(d) ? html`<div class="fit-goalbox"><span class="label">Tus objetivos</span>${fitGoalForm(parts, g)}<button class="btn primary wide" data-act="fitGoalSave" data-id="${d.id}">Guardar objetivos</button>${g ? '' : '<small class="hint">Hasta que los pongas no sumas puntos.</small>'}</div>` : '';
  return html`<li class="duel fit ${over ? 'over' : ''} ${mine > theirs ? 'ahead' : mine < theirs ? 'behind' : ''}"><div class="duel-h"><span class="pill">💪 Reto de forma</span><small>${status}</small></div>
    <div class="duel-vs">${side(me, mine, 'me')}<span class="vs">VS</span>${side(who, theirs, 'them')}</div>
    <div class="fit-time"><div class="mini"><i style="width:${elapsed * 100}%"></i></div><small>Llevas el ${Math.round(elapsed * 100)}% del tiempo · del ${shortDate(d.start_day)} al ${shortDate(addDays(d.end_day, -1))}</small></div>
    ${fitChart(myS, theirD.s || [])}${myS.length + (theirD.s || []).length > 1 ? `<div class="fit-legend"><span class="me">Tú</span><span class="them">${esc(rival.name)}</span></div>` : ''}
    ${goalForm}
    <table class="fit-table"><thead><tr><th></th><th>Tú</th><th>${esc(rival.name)}</th></tr></thead><tbody>${rows}</tbody></table>
    ${!theirD.set ? `<p class="hint">${esc(rival.name)} aún no ha puesto sus objetivos.</p>` : ''}
    ${needMeasure ? `<p class="fit-warn">Te falta la medición de partida. Apúntala cuanto antes: cuenta desde la primera que pongas.</p>` : ''}
    ${over ? '' : `<div class="edit-row"><button class="btn ${needMeasure ? 'primary' : 'ghost'}" data-act="fitLogOpen" data-id="${d.id}">${ui.fitLog === String(d.id) ? 'Cerrar' : '📏 Apuntar medición'}</button>${g && fitGoalEditable(d) ? `<button class="btn ghost" data-act="fitGoalOpen" data-id="${d.id}">${ui.fitGoalEdit === String(d.id) ? 'Cerrar' : 'Cambiar objetivos'}</button>` : ''}</div>`}${logForm}
    <details class="fit-rules"><summary>¿Cómo se puntúa?</summary><ul class="fit-how">${parts.map(k => `<li><b>${FIT_PARTS[k].name}:</b> ${FIT_PARTS[k].how}</li>`).join('')}</ul><small class="hint">Cada apartado va de 0 a 100% de tu objetivo y la nota es la media. Pasarte de tu objetivo no da más. Los objetivos se pueden ajustar la primera semana.</small></details>
    ${bet}<small class="hint">${stake} · solo se comparten los cambios, no tus kilos</small></li>`;
}
function viewDuelCard(d) {
  const rival = duelRival(d), who = (ui.ranking || []).find(r => r.user_id === rival.id) || { name: rival.name, color: '#C7B5FF', user_id: rival.id };
  const me = (ui.ranking || []).find(r => r.user_id === cloud.user.id) || { name: S.name, color: S.color, look: S.look, photo: S.photo };
  const meta = DUEL_METRIC[d.metric] || DUEL_METRIC.xp, stake = d.stake ? `${coinBadge(d.stake)} en juego` : 'Sin apuesta, solo el orgullo';
  if (isFit(d)) return viewFitCard(d, rival, who, me, stake);
  if (d.status === 'pending') {
    const incoming = !iAmChallenger(d);
    return html`<li class="duel pending"><div class="duel-h"><span class="pill">${ic('duelo')}${incoming ? 'Te han retado' : 'Reto enviado'}</span><small>${stake}</small></div>
      <p><b>${esc(incoming ? rival.name : 'Tú')}</b> ${incoming ? 'te reta' : `has retado a <b>${esc(rival.name)}</b>`} a una semana de <b>${meta.desc}</b>. Si acepta, empieza el lunes ${shortDate(nextMonday())}.</p>
      <div class="edit-row">${incoming ? `<button class="btn primary" data-act="acceptDuel" data-id="${d.id}">Aceptar</button><button class="btn ghost" data-act="declineDuel" data-id="${d.id}">Rechazar</button>`
        : `<small class="hint">Esperando a que acepte…</small><button class="btn ghost" data-act="declineDuel" data-id="${d.id}">Cancelar</button>`}</div></li>`;
  }
  if (today() < d.start_day) {
    return html`<li class="duel soon"><div class="duel-h"><span class="pill">${ic('duelo')}${meta.name}</span><small>Empieza el lunes ${shortDate(d.start_day)}</small></div>
      <p>Contra <b>${esc(rival.name)}</b>, de lunes a domingo. Lo que hagáis antes no cuenta.</p><small class="hint">${stake}</small></li>`;
  }
  const { mine, theirs } = duelScores(d), max = Math.max(1, mine, theirs), over = today() >= d.end_day;
  const left = Math.max(0, Math.round((new Date(d.end_day + 'T00:00') - Date.now()) / 86400000));
  const res = S.duelsSettled[d.id];
  const status = over ? (res === 'win' || mine > theirs ? '¡Has ganado!' : res === 'loss' || mine < theirs ? 'Has perdido' : 'Empate') : left <= 1 ? 'Último día' : `Quedan ${left} días`;
  const side = (p, v, cls) => `<div class="duel-side ${cls}">${avatar(p)}<b class="num">${v}</b><small>${esc(p.name)}</small><div class="duel-bar"><i style="width:${v / max * 100}%"></i></div></div>`;
  return html`<li class="duel ${over ? 'over' : ''} ${mine > theirs ? 'ahead' : mine < theirs ? 'behind' : ''}"><div class="duel-h"><span class="pill">${ic('duelo')}${meta.name}</span><small>${status}</small></div>
    <div class="duel-vs">${side(me, mine, 'me')}<span class="vs">VS</span>${side(who, theirs, 'them')}</div><small class="hint">${stake} · ${meta.unit === 'XP' ? 'XP sumada' : 'Días entrenados'} desde ${shortDate(d.start_day)}</small></li>`;
}
function viewVoucher(v) {
  const it = inviteOf(v.reward), toMe = v.to_id === cloud.user.id;
  const st = { pending: toMe ? 'Te toca invitar' : 'Esperando', done: '¡Hecho!', declined: 'No pudo' }[v.status] || v.status;
  const line = toMe ? `<b>${esc(v.from_name)}</b> ha canjeado ${v.cost} monedas: le invitas <b>${esc(it.verb)}</b>.` : `<b>${esc(v.to_name)}</b> te invita <b>${esc(it.verb)}</b>.`;
  const actions = toMe && v.status === 'pending'
    ? `<div class="edit-row"><button class="btn primary" data-act="voucherDone" data-id="${v.id}">Ya le he invitado</button><button class="btn ghost" data-act="deleteVoucher" data-id="${v.id}">No puedo</button></div><small class="hint">Al cumplir recuperas ${Math.round(v.cost * THANKS)} monedas de agradecimiento.</small>`
    : '';
  return `<li class="voucher st-${esc(v.status)} ${toMe ? 'to-me' : ''}"><span class="v-ico">${it.ico}</span><div class="txt"><div class="v-h"><small>${st}</small><small>${shortDate(v.created_at.slice(0, 10))}</small></div><p>${line}</p>${actions}</div></li>`;
}
function viewMyVouchers(onlyPending) {
  if (!cloud.user || ui.vouchersState !== 'ok') return '';
  const list = (ui.vouchers || []).filter(v => (onlyPending ? v.status === 'pending' && v.to_id === cloud.user.id : true));
  if (!list.length) return '';
  return html`<section class="vouchers"><div class="edit-row spread"><h2 class="sec-t">${onlyPending ? 'Te toca invitar' : 'Invitaciones'}</h2></div><ul class="v-list">${list.slice(0, onlyPending ? 5 : 12).map(viewVoucher)}</ul></section>`;
}
function viewInviteShop(have) {
  if (!cloud.user) return '<section class="panel"><h3>Invitaciones</h3><p class="hint">Entra con tu cuenta para canjear monedas por planes con tus amigos.</p><button class="btn primary" data-act="syncInfo">Crear cuenta o entrar</button></section>';
  if (ui.vouchersState === 'missing') return '<section class="panel"><h3>Invitaciones</h3><p class="hint">Falta activarlas en Supabase (supabase-invitaciones.sql).</p></section>';
  const friends = (ui.ranking || []).filter(r => r.user_id !== cloud.user.id), inv = ui.invite;
  const cards = INVITES.map(it => {
    const can = have >= it.cost, open = inv && inv.key === it.key;
    return html`<li class="inv-card ${can ? 'can' : ''} ${open ? 'open' : ''}"><button class="inv-top" data-act="pickInvite" data-k="${it.key}" ${can ? '' : 'aria-disabled="true"'}>
      <span class="inv-ico">${it.ico}</span><span class="txt"><b>${it.name}</b>${coinBadge(it.cost)}</span>${can ? `<span class="go">${GLYPH.chev}</span>` : `<span class="need num">Te faltan ${it.cost - have}</span>`}</button>
      ${!open ? '' : html`<div class="inv-pick"><span class="label">¿Quién te invita?</span>${friends.length ? `<div class="chips">${friends.map(f => `<button class="chip-btn ${inv.to === f.user_id ? '' : ''}" data-act="pickInviter" data-id="${esc(f.user_id)}" aria-pressed="${inv.to === f.user_id}">${avatar(f)}${esc(f.name)}</button>`).join('')}</div>` : '<p class="hint">Aún no hay nadie más. Invita a tus amigos desde el Ranking.</p>'}
        ${when(inv.to, `<button class="btn primary wide" data-act="buyInvite">${ui.armed === 'buy:invite' ? `¿Gastar ${it.cost} monedas?` : `Canjear: ${esc((friends.find(f => f.user_id === inv.to) || {}).name || '')} te invita ${esc(it.verb)}`}</button>`)}</div>`}</li>`;
  }).join('');
  return html`<section class="panel invites"><h3>Invitaciones <span class="label">un amigo te invita</span></h3><ul class="inv-list">${cards}</ul>
    <p class="hint">Ganas monedas con misiones, entrenos, récords, cofres y duelos. Eliges a quién y le llega el vale. Si no puede, te devolvemos las monedas. Cuando cumple, recupera un ${THANKS * 100}% de agradecimiento.</p></section>`;
}
function viewDuels() {
  if (!cloud.user || !ui.duels || ui.duelsState !== 'ok') return '';
  const recent = ui.duels.filter(d => d.status === 'pending' || d.status === 'active' || (d.status === 'finished' && today() < addDays(d.end_day, 3)));
  const groups = (ui.fitGroups || []).filter(G => G.g.status !== 'cancelled' && today() < addDays(G.g.end_day, 5)).map(viewFitGroupCard).join('');
  const newBtn = ui.fitGroupsState === 'missing' ? '' : ui.fitNew ? viewFitNew() : `<button class="btn ghost wide fg-newbtn" data-act="fgNew">💪 Reto de forma en grupo</button>`;
  if (groups || ui.fitNew) return html`<section class="duels"><div class="edit-row spread"><h2 class="sec-t">Duelos y retos</h2></div><ul class="duel-list">${groups}${recent.map(viewDuelCard).join('')}</ul>${newBtn}</section>`;
  if (!recent.length) {
    const others = (ui.ranking || []).filter(r => r.user_id !== cloud.user.id).slice(0, 8);
    if (!others.length) return '';
    return html`<section class="duels duel-teaser"><div class="edit-row spread"><h2 class="sec-t">Duelos</h2></div><p class="hint">Reta a alguien a ver quién saca más XP o más entrenos esta semana. Os podéis jugar monedas.</p>
      <div class="chips">${others.map(o => `<button class="chip-btn" data-act="openPlayer" data-duel="1" data-id="${esc(o.user_id)}">${avatar(o)}${ic('duelo')} ${esc(o.name)}</button>`).join('')}</div>${newBtn}</section>`;
  }
  return html`<section class="duels"><div class="edit-row spread"><h2 class="sec-t">Duelos</h2></div><ul class="duel-list">${recent.map(viewDuelCard).join('')}</ul>${newBtn}</section>`;
}

const FIT_DEF = () => ({ weeks: 8, end: '', parts: ['peso', 'grasa', 'musculo', 'entrenos', 'cardio'], bet: '', g: {} });
function fitGoalForm(parts, g) {
  g = g || {}; const kg = lastKg(), lastFat = (S.weight.log.filter(p => p.fat != null).pop() || {}).fat, lastMus = (S.weight.log.filter(p => p.mus != null).pop() || {}).mus;
  const inp = (k, ph, v, step = '0.1') => `<input data-g="${k}" type="number" inputmode="decimal" step="${step}" placeholder="${ph}" value="${v ?? ''}">`;
  const chips = (k, opts, cur) => `<div class="chips">${opts.map(n => `<button type="button" class="chip-btn" data-act="fitGoalChip" data-k="${k}" data-v="${n}" aria-pressed="${+cur === n}">${n}</button>`).join('')}</div><input type="hidden" data-g="${k}" value="${cur}">`;
  return `<div class="fit-goal">${parts.includes('peso') ? `<label class="fld"><span>Peso objetivo (kg)${kg ? ` · ahora ${fmt(kg)}` : ''}</span><div class="inrow">${inp('wMin', 'Entre', g.wMin ?? (S.weight.goal ?? ''))}<span class="to">y</span>${inp('wMax', 'y (opcional)', g.wMax)}</div></label>` : ''}
    ${parts.includes('grasa') ? `<label class="fld"><span>% de grasa objetivo${lastFat ? ` · ahora ${fmt(lastFat)}%` : ''}</span>${inp('fat', 'Ej: 15', g.fat)}</label>` : ''}
    ${parts.includes('musculo') ? `<label class="fld"><span>% de músculo objetivo${lastMus ? ` · ahora ${fmt(lastMus)}%` : ''}</span>${inp('mus', 'Ej: 42', g.mus)}</label>` : ''}
    ${parts.includes('entrenos') ? `<span class="label">Días de entreno por semana</span>${chips('tpw', [2, 3, 4, 5, 6], g.tpw || 4)}` : ''}
    ${parts.includes('cardio') ? `<span class="label">Días de cardio por semana</span>${chips('cpw', [1, 2, 3, 4, 5], g.cpw || 2)}` : ''}</div>`;
}
function readFitGoal(box, parts) {
  const v = k => { const i = box && box.querySelector(`[data-g="${k}"]`); const x = i ? num(i.value) : NaN; return isFinite(x) ? x : null; };
  const g = { wMin: v('wMin'), wMax: v('wMax'), fat: v('fat'), mus: v('mus'), tpw: v('tpw'), cpw: v('cpw') };
  if (parts.includes('peso') && !(g.wMin >= 30 && g.wMin <= 250)) return { err: 'Pon tu peso objetivo (o un rango, por ejemplo 75 y 80)' };
  if (g.wMax != null && !(g.wMax >= 30 && g.wMax <= 250)) return { err: 'El segundo peso del rango no cuadra' };
  if (parts.includes('grasa') && !(g.fat >= 3 && g.fat <= 60)) return { err: 'Pon tu % de grasa objetivo' };
  if (parts.includes('musculo') && !(g.mus >= 10 && g.mus <= 70)) return { err: 'Pon tu % de músculo objetivo' };
  return { g };
}
function captureFitForm() {
  const f = ui.duelForm.fit = Object.assign(FIT_DEF(), ui.duelForm.fit), box = document.querySelector('.duel-form');
  if (!box) return f;
  const b = box.querySelector('#fit-bet'), e = box.querySelector('#fit-end'); if (b) f.bet = b.value; if (e) f.end = e.value;
  box.querySelectorAll('[data-g]').forEach(i => { f.g[i.dataset.g] = i.value; });
  return f;
}
function viewDuelForm(r) {
  if (ui.duelsState === 'missing') return '<section class="panel"><h3>Duelo</h3><p class="hint">Los duelos aún no están activados en Supabase (falta supabase-duelos.sql).</p></section>';
  const open = (ui.duels || []).find(d => (d.challenger === r.user_id || d.opponent === r.user_id) && (d.status === 'pending' || d.status === 'active'));
  if (open) return `<ul class="duel-list">${viewDuelCard(open)}</ul>`;
  const f = ui.duelForm, have = coins();
  const fit = f.metric === 'forma', fc = Object.assign(FIT_DEF(), f.fit || {});
  const endTxt = fc.end ? `hasta el ${shortDate(fc.end)}` : `${fc.weeks} semanas`;
  return html`<section class="panel duel-form"><h3>Retar a un duelo</h3><p class="hint">${fit ? `Empieza el día que acepte y dura ${endTxt}. Cada uno pone sus objetivos y gana quien complete más % de los suyos: da igual cuánto pese cada uno.` : `Una semana entera, de lunes a domingo. Empieza el lunes ${shortDate(nextMonday())} si acepta.`}</p>
    <div class="chips">${Object.entries(DUEL_METRIC).map(([k, m]) => `<button class="chip-btn" data-act="duelMetric" data-k="${k}" aria-pressed="${f.metric === k}">${k === 'forma' ? '💪 ' : ''}${m.name}</button>`).join('')}</div>
    ${fit ? html`<span class="label">Duración</span><div class="chips">${FIT_WEEKS.map(w => `<button class="chip-btn" data-act="fitWeeks" data-k="${w}" aria-pressed="${!fc.end && fc.weeks === w}">${w} semanas</button>`).join('')}</div>
      <label class="fld"><span>O hasta una fecha</span><input id="fit-end" type="date" min="${addDays(today(), 14)}" max="${addDays(today(), 366)}" value="${esc(fc.end || '')}"></label>
      <span class="label">Qué cuenta</span><div class="chips">${Object.entries(FIT_PARTS).map(([k, p]) => `<button class="chip-btn" data-act="fitPart" data-k="${k}" aria-pressed="${fc.parts.includes(k)}">${p.name}</button>`).join('')}</div>
      <details class="fit-rules"><summary>¿Cómo se puntúa?</summary><ul class="fit-how">${fc.parts.map(k => `<li><b>${FIT_PARTS[k].name}:</b> ${FIT_PARTS[k].how}</li>`).join('')}</ul><small class="hint">Cada apartado va de 0 a 100% y la nota es la media. Pasarte de tu objetivo no da más puntos, así nadie se flipa.</small></details>
      <span class="label">Tus objetivos</span>${fitGoalForm(fc.parts, fc.g)}<small class="hint">${esc(r.name)} pondrá los suyos al aceptar.</small>
      <label class="fld"><span>El que pierda… (opcional)</span><input id="fit-bet" maxlength="60" value="${esc(fc.bet)}" placeholder="Ej: paga la cena"></label>` : ''}
    <span class="label">Apuesta</span><div class="chips">${DUEL_STAKES.map(v => `<button class="chip-btn" data-act="duelStake" data-k="${v}" aria-pressed="${f.stake === v}" ${v > have ? 'disabled' : ''}>${v ? v + ' monedas' : 'Nada'}</button>`).join('')}</div>
    <button class="btn primary wide" data-act="challenge" data-id="${esc(r.user_id)}">${ic('duelo')} Retar a ${esc(r.name)}</button></section>`;
}
function viewFeedItem(f) {
  const who = (ui.ranking || []).find(r => r.user_id === f.user_id) || { name: f.name, color: '#C7B5FF', user_id: f.user_id };
  const me = cloud.user && f.user_id === cloud.user.id, reacts = f.feed_reactions || [];
  const chips = REACTIONS.map(e => {
    const n = reacts.filter(r => r.emoji === e).length, mine = reacts.some(r => r.emoji === e && cloud.user && r.user_id === cloud.user.id);
    return `<button class="react ${mine ? 'on' : ''}" data-act="react" data-id="${f.id}" data-k="${e}" aria-pressed="${mine}" aria-label="Reaccionar ${e}">${e}${n ? `<span class="num">${n}</span>` : ''}</button>`;
  }).join('');
  return html`<li class="fi k-${esc(f.kind)}"><button class="fi-ava" data-act="openPlayer" data-id="${esc(f.user_id)}" aria-label="Perfil de ${esc(who.name)}">${avatar(who)}<span class="fi-ico" aria-hidden="true">${ic(FEED_ICON[f.kind] || 'xp')}</span></button>
    <div class="fi-body"><p><b>${me ? 'Tú' : esc(who.name || f.name || 'Alguien')}</b> ${esc(me ? f.text.replace(/^ha /, 'has ') : f.text)}</p>
      <div class="fi-foot"><small>${ago(f.created_at)}</small><div class="reacts">${chips}</div></div></div></li>`;
}
function viewFeed(limit) {
  if (!cloud.user || ui.feedState === 'missing' || ui.feedState === 'error') return '';
  const all = (ui.feed || []).filter(f => isRival(f.user_id)), list = all.slice(0, limit || 40);
  const open = !!ui.feedOpen, last = all[0];
  const lastTxt = last ? `${last.user_id === cloud.user.id ? 'Tú' : esc(((ui.ranking || []).find(r => r.user_id === last.user_id) || last).name || 'Alguien')} ${esc(last.user_id === cloud.user.id ? last.text.replace(/^ha /, 'has ') : last.text)}` : '';
  return html`<section class="feed ${open ? 'open' : ''}"><button class="feed-toggle" data-act="feedToggle" aria-expanded="${open}"><span class="txt"><b class="sec-t">${limit ? 'Lo último' : 'Actividad'}</b>${!open && last ? `<small>${lastTxt} · ${ago(last.created_at)}</small>` : ''}</span><span class="chev">${open ? '−' : '+'}</span></button>
    ${!open ? '' : list.length ? `<ul class="fl">${list.map(viewFeedItem).join('')}</ul>${limit && all.length > limit ? '<button class="btn ghost sm" data-act="open" data-id="ranking">Ver todo</button>' : ''}` : `<p class="hint">${ui.feed ? 'Aún no hay nada. Supera un nivel, entrena o abre un cofre y saldrá aquí para los demás.' : 'Cargando…'}</p>`}</section>`;
}
/** Debajo del ranking: eliges a alguien en un desplegable y ves de dónde saca su XP esta semana. */
function viewXpFrom(rows) {
  if (!rows.length) return '';
  const sel = rows.find(r => r.user_id === ui.xpFrom) || rows.find(r => r.me) || rows[0];
  const parts = weekPartsOf(sel), max = Math.max(1, ...parts.map(p => p[1]));
  return html`<div class="xpf"><label class="fld"><span>¿De dónde saca los puntos esta semana?</span>
      <select data-act-change="xpFrom">${rows.map(r => `<option value="${esc(r.user_id)}" ${r === sel ? 'selected' : ''}>${esc(r.name)}${r.me ? ' (tú)' : ''} · ${r.week_xp} XP</option>`).join('')}</select></label>
    ${parts.length ? `<ul class="xp-from">${parts.map(([k, v]) => `<li><span>${esc(k)}</span><i style="--w:${Math.round(v / max * 100)}%"></i><b class="num">+${v}</b></li>`).join('')}</ul>`
      : `<p class="hint">${sel.week_xp ? 'Aún no se ve el detalle: le llegará cuando abra la app.' : 'Esta semana aún no ha sumado XP.'}</p>`}</div>`;
}
function viewRanking() {
  const left = daysLeftInWeek(), tab = ui.rankTab;
  const head = html`<section class="c-hero rank-hero"><span class="pill">${ic('trofeo')}Ranking</span>
    <h2>${tab === 'week' ? 'Liga semanal' : 'Clasificación total'}</h2>
    <p>${tab === 'week' ? `Gana quien más XP sume de lunes a domingo. ${left === 1 ? 'Hoy es el último día' : `Quedan ${left} días`}.` : 'Toda la XP desde que empezasteis.'}</p>
    <div class="row"><div class="seg-tabs" role="tablist">
      <button role="tab" data-act="rankTab" data-k="week" aria-selected="${tab === 'week'}">Esta semana</button>
      <button role="tab" data-act="rankTab" data-k="total" aria-selected="${tab === 'total'}">Total</button></div>
      <button class="btn dark" data-act="shareApp">${GLYPH.share}Invitar</button></div></section>`;
  let body;
  if (ui.sync === 'off') body = '<p class="hint">El ranking necesita la conexión con Supabase.</p>';
  else if (!cloud.user) body = html`<p>Para competir necesitas una cuenta. Así cada uno tiene su progreso y aparece en la tabla.</p>
    <button class="btn primary" data-act="syncInfo">Crear cuenta o entrar</button>`;
  else if (ui.rankingState === 'missing') body = '<p>Falta preparar el ranking en Supabase: ejecuta <b>supabase-ranking.sql</b> en el SQL Editor.</p>';
  else if (ui.rankingState === 'error') body = '<p class="hint">No se ha podido cargar el ranking. Revisa la conexión.</p>';
  else if (!ui.ranking) body = '<p class="hint">Cargando ranking…</p>';
  else {
    const rows = rankedPlayers(tab), others = rankedPlayers(tab, true).filter(r => !r.me);
    const picker = others.length ? html`<section class="panel rivals"><h3>Tus rivales <span class="label">${S.rivals.length ? S.rivals.length + (S.rivals.length === 1 ? ' elegido' : ' elegidos') : 'compites con todos'}</span></h3>
      <p class="hint">Elige con quién quieres competir. Solo verás a esa gente en el ranking, la plaza y el muro, y solo te llegarán sus avisos. Sin elegir a nadie, compites con todos.</p>
      <div class="chips">${others.map(o => `<button class="chip-btn" data-act="toggleRival" data-id="${esc(o.user_id)}" aria-pressed="${S.rivals.includes(o.user_id)}">${avatar(o)}${esc(o.name)}</button>`).join('')}</div>
      ${when(S.rivals.length, `<div class="seg-tabs small" role="tablist"><button role="tab" data-act="rivalsOnly" data-k="1" aria-selected="${S.rivalsOnly}">Solo mis rivales</button><button role="tab" data-act="rivalsOnly" data-k="0" aria-selected="${!S.rivalsOnly}">Ver a todos</button></div>`)}</section>` : '';
    ui.rivalsPicker = picker;
    body = html`<ol class="ranking">${rows.map((r, i) => {
      const value = tab === 'week' ? r.week_xp : r.xp;
      return `<li class="${r.me ? 'me' : ''} ${i < 3 ? 'top top' + (i + 1) : ''}"><button class="rank-row" data-act="openPlayer" data-id="${esc(r.user_id)}"><span class="pos num">${i + 1}</span>${avatar(r)}
        <span class="who"><b>${esc(r.name)}${r.me ? ' <em>tú</em>' : ''}</b><small class="num">Nivel ${r.level} · racha ${r.streak} ${r.streak === 1 ? 'día' : 'días'}${tab === 'week' ? ` · ${r.chests_week} ${r.chests_week === 1 ? 'cofre' : 'cofres'}` : ''}</small></span>
        <span class="score num">${value}<small>XP</small></span></button></li>`;
    })}</ol>${when(rows.length < 2, '<p class="hint">De momento estás tú solo. Dale a Invitar y pásale el enlace a quien quieras retar.</p>')}${viewXpFrom(rows)}`;
    return head + viewPlaza(rows) + `<p class="hint center">Toca a alguien para ver su perfil.</p><section class="panel">${body}</section>` + (ui.rivalsPicker || '') + viewFeed();
  }
  return head + `<section class="panel">${body}</section>`;
}
function viewHero() {
  const xp = totalXP(), L = levelOf(xp), from = xpForLevel(L), to = xpForLevel(L + 1), p = (xp - from) / (to - from), m = mood();
  return html`<section class="hero" ${heroStyle()}>${viewAxis(m.kind)}
    <div class="hero-txt">
      <div class="hero-hi"><b>Hola, ${esc(S.name)}</b><span>Nivel ${L} · ${rankFor(L)}</span></div>
      <span class="pill">${ic('xp')}Nivel ${L}</span><h1>${rankFor(L)}</h1>
      <div class="xpbar" role="progressbar" aria-valuenow="${pct(p)}" aria-valuemin="0" aria-valuemax="100" aria-label="Progreso al siguiente nivel"><i style="width:${p * 100}%"></i><span class="xpt num">${xp.toLocaleString('es-ES')} / ${to.toLocaleString('es-ES')} XP</span></div>
      <small class="num">${xp} XP · faltan ${to - xp} para el nivel ${L + 1}</small></div>
    <p class="say mood-${m.kind}">${esc(m.line)}</p>
    <div class="hero-stats"><button class="coins-btn" data-act="open" data-id="shop" aria-label="Ir a la tienda">${coinBadge(coins(), 'coins')}</button>
      <span class="hstat" title="Racha de días seguidos">${ic('racha')}<b class="num">${activeStreak()}</b></span>${S.shields ? `<span class="hstat" title="Escudos de racha">${ic('escudo')}<b class="num">${S.shields}</b></span>` : ''}</div></section>`;
}
function viewLogBanner() {
  if (!ui.logDay) return '';
  const d = new Date(logDate() + 'T12:00').toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric' });
  return `<div class="log-banner"><span>✏️ Apuntando para <b>${dayWord(ui.logDay)}</b> (${d})</span><button data-act="logDay" data-k="0">Volver a hoy</button></div>`;
}
function viewDaily() {
  const date = logDate(), quests = dailyQuests(date), done = quests.filter(q => questDone(q, date)).length, chest = (S.daily[date] || {}).chest, ready = done >= QUEST_NEED && !chest, edit = ui.dailyEdit;
  return html`<section class="daily"><div class="edit-row spread"><h2 class="sec-t">Misiones ${deDay(ui.logDay || 0)}</h2><span class="label num">${Math.min(done, QUEST_NEED)}/${QUEST_NEED}</span>
      <button class="btn ghost sm" data-act="dailyEdit">${edit ? 'Listo' : 'Editar'}</button></div>
    <p class="hint q-hint">Elige: haz ${QUEST_NEED} cualesquiera y abres el cofre.</p>
    <ul class="quests">${quests.map(q => {
      const ok = questDone(q, date), t = questText(q);
      if (q.kind === 'item') return `<li><button class="quest di ${ok ? 'done' : ''}" data-pk="q-${esc(q.key)}" ${edit ? '' : `data-act="dailyToggle" data-id="${q.id}"`}><span class="check">${GLYPH.check}</span>${ic('mision', 'q-ic')}<span class="txt"><b>${esc(t.title)}</b><small>${esc(t.sub)}</small>${itemDots(q.id, date)}</span>${edit ? `<span class="di-x" data-act="dailyDelete" data-id="${q.id}" role="button" aria-label="Borrar">${ui.armed === q.id ? '¿Borrar?' : '✕'}</span>` : ''}</button></li>`;
      const act = q.kind === 'habit' ? `data-act="toggleHabit" data-k="${q.key}"` : q.kind === 'train' && ui.logDay ? 'data-act="toggleTrainedToday"' : q.kind === 'advance' ? `data-act="open" data-id="${q.cid}"` : 'data-act="open" data-id="fisico"';
      return `<li><button class="quest ${ok ? 'done' : ''}" data-pk="q-${esc(q.key || q.cid || q.kind)}" ${act}><span class="check">${GLYPH.check}</span>${ic(q.kind === 'train' ? 'pesa' : q.kind === 'advance' ? 'diana' : q.kind === 'habit' ? 'racha' : 'mision', 'q-ic')}<span class="txt"><b>${esc(t.title)}</b><small>${esc(t.sub)}</small></span>${q.kind === 'habit' || (q.kind === 'train' && ui.logDay) ? '' : `<span class="go">${GLYPH.chev}</span>`}</button></li>`;
    })}</ul>
    ${ui.dailyForm ? viewDailyForm() : edit || !S.dailyItems.length ? `<button class="btn add-ex" data-act="dailyForm">+ Añadir algo tuyo de cada día${S.dailyItems.length ? '' : ' (pastilla, creatina…)'}</button>` : ''}
    <div class="chest ${ready ? 'ready' : chest ? 'opened' : ''}"><img src="${chest ? IMG.chestOpen : IMG.chest}" alt="">
      <div class="txt">${chest ? `<b>Cofre abierto</b><small class="num">+${chest.coins} monedas · +${chest.xp} XP${chest.gold ? ' · ¡dorado!' : ''}</small>`
        : ready ? `<b>¡Cofre listo!</b><small>Has hecho ${QUEST_NEED}. Ábrelo.</small>` : `<b>Cofre del día</b><small>${done ? `Te ${QUEST_NEED - done === 1 ? 'falta 1' : 'faltan ' + (QUEST_NEED - done)}` : `Haz ${QUEST_NEED} misiones cualesquiera`} para abrirlo</small>`}</div>
      ${when(ready, '<button class="btn dark" data-act="openChest">Abrir</button>')}</div></section>`;
}
/** Los últimos 14 días de una cosa diaria, como puntitos: de un vistazo se ve la constancia. */
function itemDots(id, date) {
  const end = dayNum(date), n = [...Array(14)].map((_, i) => dayKey(end - 13 + i));
  const done = n.filter(d => (S.dailyDone[d] || []).includes(id)).length;
  return `<span class="di-dots" aria-label="${done} de los últimos 14 días">${n.map(d => `<i class="${(S.dailyDone[d] || []).includes(id) ? 'on' : ''}"></i>`).join('')}<em class="num">${done}/14</em></span>`;
}
function viewDailyForm() {
  const items = S.dailyItems;
  return html`<div class="di-form"><div class="chips">${DAILY_PRESETS.filter(([, n]) => !items.some(i => i.name === n)).map(([e, n]) => `<button class="chip-btn" data-act="dailyPreset" data-k="${esc(e + '|' + n)}">${e} ${esc(n)}</button>`).join('')}</div>
      <div class="emoji-row">${DAILY_EMOJIS.map(e => `<button data-act="dailyEmoji" data-k="${e}" aria-pressed="${ui.dailyForm.emoji === e}">${e}</button>`).join('')}</div>
      <div class="inrow"><input id="di-name" autocomplete="off" maxlength="40" placeholder="Ej: Tomar la pastilla" value="${esc(ui.dailyForm.name || '')}"></div>
      <label class="fld inline"><span>Avisarme a las</span><select id="di-hour"><option value="">Sin aviso</option>${Array.from({ length: 18 }, (_, i) => i + 6).map(h => `<option value="${h}" ${ui.dailyForm.hour === h ? 'selected' : ''}>${h}:00</option>`).join('')}</select></label>
      <div class="edit-row"><button class="btn primary" data-act="dailySave">Añadir</button><button class="btn ghost" data-act="dailyForm">Cancelar</button></div></div>`;
}
function viewWeek() {
  const trained = new Set(S.train), names = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'], days = weekDays();
  const n = days.filter(d => trained.has(d.key)).length;
  return html`<section class="stack"><div class="edit-row spread"><h2 class="sec-t">Esta semana</h2><span class="label">${n} ${n === 1 ? 'entreno' : 'entrenos'} · racha ${streak()}</span></div>
    <div class="week" role="tablist" aria-label="Elige el día que apuntas">${days.map((d, i) => {
      const back = Math.round((new Date(today() + 'T12:00') - new Date(d.key + 'T12:00')) / 86400000), can = back >= 0 && back <= maxBack(), sel = can && back === (ui.logDay || 0);
      return html`<button class="day ${d.isToday ? 'today' : ''} ${sel ? 'sel' : ''} ${back < 0 ? 'future' : ''}" ${can ? `data-act="logDay" data-k="${back}"` : 'disabled'} role="tab" aria-selected="${sel}" aria-label="${names[i]} ${d.date.getDate()}${trained.has(d.key) ? ', entrenado' : ''}">${trained.has(d.key) ? GLYPH.star : '<span class="ph"></span>'}<span class="d">${names[i]}</span><b>${d.date.getDate()}</b></button>`;
    })}</div>
    <p class="hint week-hint">${ui.logDay ? `Estás apuntando lo ${deDay(ui.logDay)}. Toca hoy para volver.` : 'Toca un día de esta semana para apuntar lo que se te olvidó.'}</p></section>`;
}
function viewCampaignCard(c) {
  const li = currentLevelIndex(c), l = c.levels[li], next = l && l.missions.find(m => !isDone(m)), p = campaignProgress(c);
  return html`<button class="cc" style="background:${colorVar(c)}" data-act="open" data-id="${c.id}"><span class="ico">${ICONS[c.icon] || ICONS.star}</span>
    <span class="lv">${c.shared ? `${ic('doble')} ${esc(c.shared.withName)} · ` : ''}${c.paused ? '⏸ En espera · ' : ''}Nivel ${li + 1}${l ? ' · ' + esc(l.name) : ''}</span><b>${esc(c.name)}</b>
    ${next ? `<span class="next">Siguiente: ${esc(next.name)}</span>` : when(p >= 1, '<span class="next">Campaña completada</span>')}
    <span class="big num">${pct(p)}%</span>${bar(p)}</button>`;
}
function viewInventory() {
  const own = ownedItems(), worn = wearing(), pend = pendingPicks();
  const choose = pend.length ? html`<div class="pick-item"><b>${ic('regalo')} Nivel ${pend[0]}: elige un objeto</b><small>Te quedas con uno. Los otros podrán salirte al subir de nivel.</small>
    <div class="pick-opts">${pickOptions(pend[0]).map(i => `<button class="item got" data-act="pickItem" data-l="${pend[0]}" data-k="${i.key}"><img src="${itemImg(i.key)}" alt=""><small>${i.name}</small></button>`).join('')}</div>${pend.length > 1 ? `<small>Te quedan ${pend.length} por elegir.</small>` : ''}</div>` : '';
  return html`<section class="inv"><h3>Inventario <span>${own.size}/${ALL_ITEMS.length} objetos · ${worn.length}/${SHOW_MAX} a la vista</span></h3>${choose}<div class="items">${ALL_ITEMS.map(i => {
    const ok = own.has(i.key), on = worn.includes(i.key);
    const inner = `<img src="${itemImg(i.key)}" alt="">${when(on, '<em>A la vista</em>')}<small>${ok ? i.name : '?'}</small>`;
    return ok ? `<button class="item got ${on ? 'on' : ''}" data-act="toggleWear" data-k="${i.key}" aria-pressed="${on}" aria-label="${on ? 'Ocultar' : 'Enseñar'} ${i.name}">${inner}</button>`
      : `<div class="item locked" title="Puede salirte al subir de nivel">${inner}</div>`;
  })}</div><p class="hint inv-hint">Cada nivel nuevo eliges un objeto. Toca los tuyos para enseñarlos junto a tu personaje u ocultarlos (hasta ${SHOW_MAX} a la vez).</p></section>`;
}
/** Hucha: cuánto lleváis y quién ha puesto qué. En una campaña doble la veis los dos. */
function viewBank(c) {
  const b = c.bank, total = bankTotal(c), list = b.entries.filter(e => !e.del).slice(-6).reverse(), me = cloud.user && cloud.user.id;
  if (!b.goal || ui.bankGoal === c.id) return html`<section class="panel bank"><h3><span>${ic('hucha')} Hucha</span></h3>
    <p class="hint">${c.tpl === 'casa' ? '¿Cuánto necesitáis juntar? Entrada y gastos de compra (notaría, impuestos…).' : '¿Cuánto quieres juntar?'}</p>
    <div class="inrow"><input id="bank-goal" type="number" inputmode="numeric" min="1" placeholder="Ej: 40000" value="${b.goal || ''}" aria-label="Objetivo en euros"><button class="btn primary" data-act="bankGoal">Guardar</button></div></section>`;
  const p = clamp(total / b.goal);
  return html`<section class="panel bank"><h3><span>${ic('hucha')} Hucha</span> <button class="btn ghost sm" data-act="bankEditGoal">Cambiar objetivo</button></h3>
    <div class="bank-big"><b class="num">${euros(total)}</b><small>de ${euros(b.goal)} · ${pct(p)}%</small></div>${bar(p)}
    <div class="inrow"><input id="bank-amt" type="number" inputmode="decimal" placeholder="Cantidad en €" aria-label="Cantidad"><button class="btn primary" data-act="bankAdd">＋ Añadir</button><button class="btn ghost" data-act="bankAdd" data-neg="1">Sacar</button></div>
    ${list.length ? `<ul class="bank-list">${list.map(e => `<li><span>${e.amt < 0 ? '↘' : '↗'} <b class="num">${euros(Math.abs(e.amt))}</b> · ${esc(e.who === me || !c.shared ? 'Tú' : e.name || '')}</span><small>${new Date(e.d + 'T12:00').toLocaleDateString('es-ES', { day: 'numeric', month: 'short' })}${e.who === me || !c.shared ? ` · <button class="lnk" data-act="bankDel" data-id="${e.id}">${ui.armed === 'bank:' + e.id ? '¿Quitar?' : 'quitar'}</button>` : ''}</small></li>`).join('')}</ul>` : '<p class="hint">Apunta lo que vais metiendo y aquí veréis cómo crece.</p>'}</section>`;
}
const coopMates = () => (cloud.user && ui.sharedState === 'ok' ? (ui.ranking || []).filter(r => r.user_id !== cloud.user.id) : []);
/** Último paso al empezar una campaña: ¿sola o con alguien? */
function viewWhoPick(k, g, owned) {
  return `<div class="goal-pick who-pick"><b class="goal-q">¿Con quién la quieres hacer?</b>
    ${owned ? '' : `<button class="goal-opt" data-act="addTemplate" data-k="${k}" data-g="${g || ''}" data-w="solo"><b>🙋 Solo yo</b><small>Tu campaña, a tu ritmo</small></button>`}
    ${coopMates().map(r => `<button class="goal-opt" data-act="addTemplate" data-k="${k}" data-g="${g || ''}" data-w="${r.user_id}"><b>${ic('doble')} Con ${esc(r.name)}</b><small>Mismas misiones y mismo jefe, XP para los dos. Le llega una invitación</small></button>`).join('')}</div>`;
}
function viewGoalPick(tpl, cur, title, camp) {
  return `<div class="goal-pick">${title ? `<b class="goal-q">${title}</b>` : ''}${TEMPLATE_GOALS[tpl].map(g => `<button class="goal-opt" data-act="${camp ? 'setGoal' : 'addTemplate'}" data-k="${tpl}" data-g="${g.key}" aria-pressed="${g.key === cur}"><b>${g.label}${camp && ui.armed === 'goal:' + g.key ? ' · ¿Cambiar?' : ''}</b><small>${g.sub}</small></button>`).join('')}</div>`;
}
/** En las campañas con varios objetivos: elegirlo si aún no lo tiene, o cambiarlo en «Editar». */
function viewGoal(c) {
  if (!TEMPLATE_GOALS[c.tpl] || (c.goal && !ui.editing)) return '';
  return html`<section class="panel goal-panel"><h3>${ic('diana')} ${c.goal ? 'Objetivo de la campaña' : '¿Qué quieres conseguir con esta campaña?'}</h3>
    ${viewGoalPick(c.tpl, c.goal, '', true)}<p class="hint">Lo que ya llevas hecho se guarda: lo que encaja sigue contando y el resto conserva su XP.</p></section>`;
}
function viewNewCampaign() {
  const have = new Set(S.campaigns.filter(c => !c.shared).map(c => c.tpl || c.id));
  const base = defaultCampaigns().filter(c => !have.has(c.id)).map(c => ({ key: c.id, emoji: c.id === 'carnet' ? '🚗' : '💪', name: c.name, sub: c.sub, levels: () => c.levels, base: true }));
  const mates = coopMates();
  // Las que ya tienes sola siguen saliendo si hay con quién hacerlas (como campaña doble)
  const list = [...base, ...TEMPLATES.filter(t => !have.has(t.key) || mates.length).map(t => Object.assign({}, t, { owned: have.has(t.key) }))];
  return html`<section class="panel new-camp"><h3>Nueva campaña</h3>
    ${list.length ? html`<span class="label">Elige una ya montada</span><ul class="tpl-list">${list.map(t => { const art = bossArt({ id: t.key, tpl: t.key, name: t.name, tracker: t.key === 'fisico' ? 'body' : undefined, levels: [] }); return `<li><button class="tpl" data-act="addTemplate" data-k="${t.key}" aria-expanded="${ui.goalFor === t.key}"><span class="tpl-boss"><img src="${art.base}" alt="" loading="lazy"><i>${t.emoji}</i></span><span class="txt"><b>${esc(t.name)}</b><small>${TEMPLATE_GOALS[t.key] ? 'Eliges qué quieres conseguir' : esc(t.sub)} · ${t.levels().length} niveles</small><small class="tpl-bn">Jefe: ${art.name}${t.owned ? ' · ya la tienes, puedes hacerla con alguien' : ''}</small></span><span class="tpl-add">${GLYPH.plus}</span></button>${ui.whoFor && ui.whoFor.k === t.key ? viewWhoPick(t.key, ui.whoFor.g, t.owned) : ui.goalFor === t.key ? viewGoalPick(t.key, null, '¿Qué quieres conseguir?') : ''}</li>`; }).join('')}</ul>` : ''}
    <span class="label">O créala desde cero</span>
    <input id="nc-name" placeholder="Ej: Ahorrar 3.000 €" maxlength="40">
    <div class="icons">${Object.keys(ICONS).map(k => `<button data-act="pickIcon" data-k="${k}" aria-pressed="${k === ui.newIcon}" aria-label="${k}">${ICONS[k]}</button>`)}</div>
    <div class="swatches">${COLORS.map(k => `<button data-act="pickColor" data-k="${k}" aria-pressed="${k === ui.newColor}" aria-label="Color ${k}" style="background:var(--${k})"></button>`)}</div>
    ${mates.length ? `<span class="label">¿Con quién la quieres hacer?</span><div class="chips coop-with"><button class="chip-btn" data-act="coopWith" aria-pressed="${!ui.coopWith}">Solo yo</button>${mates.map(r => `<button class="chip-btn" data-act="coopWith" data-k="${r.user_id}" aria-pressed="${ui.coopWith === r.user_id}">🤝 ${esc(r.name)}</button>`).join('')}</div>` : ''}
    <div class="edit-row"><button class="btn primary" data-act="createCampaign">Crear campaña</button><button class="btn ghost" data-act="toggleNewCampaign">Cancelar</button></div>
    <p class="hint">Las ya montadas las puedes editar después: cambiar misiones, añadir niveles… Las de cero empiezan con un nivel vacío.</p></section>`;
}
// Inicio: arriba siempre tu personaje; el resto, en el orden que cada uno quiera
const HOME_PANELS = {
  daily: { name: 'Misiones de hoy', view: () => viewDaily() },
  camps: { name: 'Tus campañas', view: () => viewCampaignsHome() },
  group: { name: 'Jefe de la semana (en grupo)', view: () => viewGroupChallenge() },
  week: { name: 'Esta semana (apuntar días pasados)', view: () => viewWeek() },
  duels: { name: 'Duelos', view: () => viewDuels() },
  rank: { name: 'Liga de la semana', view: () => viewRankTeaser() },
  feed: { name: 'Actividad de tus amigos', view: () => viewFeed(3) },
  inv: { name: 'Inventario', view: () => viewInventory() },
  vouchers: { name: 'Invitaciones', view: () => viewMyVouchers(true) },
  food: { name: 'Nutrición', view: () => viewMacros() },
  np: { name: 'Propósitos del año', view: () => (npJanuary() ? '' : viewNewYear()) },
};
const HOME_DEFAULT = ['daily', 'camps', 'food', 'group', 'feed', 'week', 'duels', 'vouchers', 'rank', 'inv', 'np'];
const homePanels = () => { const saved = (S.homeOrder || []).filter(k => HOME_PANELS[k]); return [...saved, ...HOME_DEFAULT.filter(k => !saved.includes(k))]; };
/** Reacciones que te han hecho los demás desde la última vez que miraste. */
function reactsToMe() {
  if (!cloud.user || !ui.feed) return [];
  return ui.feed.filter(f => f.user_id === cloud.user.id).flatMap(f => (f.feed_reactions || []).filter(r => r.user_id !== cloud.user.id).map(r => ({ ...r, post: f.id })));
}
function viewReactCard() {
  const all = reactsToMe(), fresh = all.length - (S.reactSeen || 0);
  if (fresh <= 0) return '';
  const names = [...new Set(all.slice(-fresh).map(r => ((ui.ranking || []).find(x => x.user_id === r.user_id) || {}).name).filter(Boolean))];
  const who = names.length ? (names.length === 1 ? names[0] : names.slice(0, -1).join(', ') + ' y ' + names[names.length - 1]) : 'Alguien';
  const emojis = [...new Set(all.slice(-fresh).map(r => r.emoji))].join(' ');
  return html`<section class="panel nofold react-card"><div class="rc-txt"><b>${emojis} ${esc(who)} ${names.length > 1 ? 'han' : 'ha'} reaccionado a lo tuyo</b><small>${fresh === 1 ? '1 reacción nueva' : fresh + ' reacciones nuevas'}. Devuélveles el ánimo en «Lo último».</small></div><button class="btn ghost sm" data-act="reactSeen">Visto</button></section>`;
}
function viewGiftCard() {
  if (!S.giftNew) return '';
  return html`<section class="panel nofold react-card"><div class="rc-txt"><b>${ic('escudo')} Te regalamos un escudo de racha</b><small>Si un día no haces nada, se gasta solo y tu racha sigue.</small></div><button class="btn ghost sm" data-act="giftSeen">Genial</button></section>`;
}

/* ---------- Propósitos de año nuevo: cada uno escribe los suyos y los ve todo el grupo ---------- */
const NP_YEAR = () => { const d = new Date(); return d.getMonth() === 11 && d.getDate() >= 26 ? d.getFullYear() + 1 : d.getFullYear(); };
const npJanuary = () => { const d = new Date(); return d.getMonth() === 0 || (d.getMonth() === 11 && d.getDate() >= 26); };
const npMine = () => ((S.np || {})[NP_YEAR()] || {}).items || [];
const npPub = () => ({ y: NP_YEAR(), i: npMine().slice(0, 10).map(x => ({ t: x.t, d: !!x.done })) });
const NP_IDEAS = ['Entrenar 3 días a la semana', 'Leer 12 libros', 'Ahorrar para un viaje', 'Aprender un idioma', 'Dormir más', 'Correr una carrera', 'Cocinar más en casa', 'Menos móvil'];
function npOthers() {
  if (!cloud.user) return [];
  return (ui.ranking || []).filter(r => r.user_id !== cloud.user.id && r.look && r.look.np && r.look.np.y === NP_YEAR() && (r.look.np.i || []).length);
}
function viewNewYear(force) {
  if (!S.onboarded) return '';
  const y = NP_YEAR(), mine = npMine(), others = npOthers();
  if (!force && !npJanuary() && !mine.length && !others.length) return '';
  const done = mine.filter(x => x.done).length;
  const otherList = others.map(r => `<li class="np-friend"><b>${esc(r.name)}</b><ul>${r.look.np.i.map(x => `<li class="${x.d ? 'ok' : ''}"><span class="np-dot">${x.d ? '✓' : '•'}</span>${esc(x.t)}</li>`).join('')}</ul></li>`).join('');
  const mates = cloud.user ? (ui.ranking || []).filter(r => r.user_id !== cloud.user.id) : [];
  const missing = mates.filter(r => !others.some(o => o.user_id === r.user_id)).map(r => r.name);
  return html`<section class="panel np-panel"><div class="np-head"><span class="np-fw">🎆</span><div><span class="label">Año nuevo</span><h3>Propósitos ${y}</h3></div>${mine.length ? `<span class="np-count num">${done}/${mine.length}</span>` : ''}</div>
    <p class="hint">${mine.length ? 'Los ve todo el grupo. Márcalos cuando los cumplas.' : '¿Qué te propones este año? Lo verá todo el grupo, y tú los suyos.'}</p>
    ${mine.length ? `<ul class="np-list">${mine.map(x => `<li class="${x.done ? 'ok' : ''}"><button class="np-check" data-act="npToggle" data-id="${x.id}" aria-pressed="${!!x.done}" aria-label="Cumplido">${x.done ? '✓' : ''}</button><span>${esc(x.t)}</span><button class="lnk" data-act="deleteNp" data-id="${x.id}">${ui.armed === 'np:' + x.id ? '¿Quitar?' : '✕'}</button></li>`).join('')}</ul>` : ''}
    ${mine.length < 10 ? html`<form class="np-add" data-form="np"><input name="t" maxlength="80" placeholder="${mine.length ? 'Otro propósito…' : 'Ej: correr una media maratón'}" autocomplete="off"><button class="btn primary">Añadir</button></form>
      ${!mine.length ? `<div class="chips np-ideas">${NP_IDEAS.map(t => `<button class="chip-btn" data-act="npIdea" data-k="${esc(t)}">${esc(t)}</button>`).join('')}</div>` : ''}` : ''}
    ${others.length ? `<span class="label np-sub">Los del grupo</span><ul class="np-friends">${otherList}</ul>` : ''}
    ${missing.length && (mine.length || others.length) ? `<small class="hint">Faltan por escribir: ${esc(missing.join(', '))}</small>` : ''}</section>`;
}
function viewNewYearSheet() {
  const y = NP_YEAR();
  if (!S.onboarded || !npJanuary() || (S.npSeen || {})[y] || npMine().length || ui.qmark || ui.qlog || ui.startPick || ui.exZoom) return '';
  const others = npOthers();
  return html`<div class="sheet-bg" data-act="npSheetClose"></div><section class="sheet coop-sheet np-sheet" role="dialog" aria-label="Propósitos de año nuevo"><div class="sheet-grip"></div>
    <div class="coop-hero np-fw big">🎆</div><span class="label">Feliz ${y}</span><h3>¿Qué te propones este año?</h3>
    <p>Hay un apartado nuevo en el inicio para escribir tus propósitos. Los verá todo el grupo, y tú los suyos.</p>
    ${others.length ? `<p class="hint">${esc(others.map(r => r.name).slice(0, 3).join(', '))}${others.length > 3 ? ' y más' : ''} ya ${others.length === 1 ? 'ha escrito los suyos' : 'han escrito los suyos'}.</p>` : ''}
    <div class="edit-row"><button class="btn primary wide" data-act="npGo">Escribir los míos</button><button class="btn ghost" data-act="npSheetClose">Luego</button></div></section>`;
}
let npTimer = null;
/** La primera vez que alguien escribe sus propósitos, les llega un aviso a los demás (un minuto después, por si añade más). */
function npScheduleNotify() {
  const y = NP_YEAR();
  if ((S.npNotified || {})[y] || !npMine().length) return;
  clearTimeout(npTimer);
  npTimer = setTimeout(async () => {
    if ((S.npNotified || {})[y] || !cloud.user || !npMine().length) return;
    await publishProfile();
    const mates = (ui.ranking || []).filter(r => r.user_id !== cloud.user.id);
    if (!mates.length) return;
    const n = npMine().length;
    mates.forEach(r => notify(r.user_id, 'invite', `🎆 ${S.name || 'Alguien'} ha escrito sus propósitos para ${y}`, `${n === 1 ? 'Tiene 1 propósito' : `Tiene ${n} propósitos`}. Entra a verlos y escribe los tuyos.`));
    update(s => { s.npNotified = Object.assign({}, s.npNotified, { [y]: true }); }, { reward: false });
  }, 60000);
}
function viewHome() {
  const list = homePanels();
  return viewCoopInvites() + viewInstallCard() + viewHero() + (npJanuary() ? viewNewYear() : '') + viewGiftCard() + viewReactCard() + viewStarter() + viewPushCard() + list.map(k => HOME_PANELS[k].view()).join('')
    + (ui.sortHome ? html`<section class="panel nofold porder"><h3>Orden del inicio <span class="label">Toca las flechas</span></h3>
      <ol>${list.map((k, i) => `<li><span>${HOME_PANELS[k].name}</span><span class="pbtns"><button class="icon-b" data-act="homeMove" data-k="${k}" data-d="-1" ${i ? '' : 'disabled'} aria-label="Subir">↑</button><button class="icon-b" data-act="homeMove" data-k="${k}" data-d="1" ${i < list.length - 1 ? '' : 'disabled'} aria-label="Bajar">↓</button></span></li>`).join('')}</ol>
      <div class="edit-row">${when(S.homeOrder, '<button class="btn ghost sm" data-act="homeReset">Orden de siempre</button>')}<button class="btn primary sm" data-act="sortHome">Listo</button></div></section>`
      : '<button class="btn ghost sm home-sort" data-act="sortHome">↕ Ordenar el inicio</button>');
}
function viewCampaignsHome() {
  return html`<section class="stack"><h2 class="sec-t spread-t">Tus campañas${when(S.campaigns.length > 1, `<button class="btn ghost sm" data-act="sortCamps">${ui.sortCamps ? 'Listo' : 'Ordenar'}</button>`)}</h2>
    ${ui.sortCamps ? `<ol class="porder-list">${S.campaigns.map((c, i) => `<li><span class="dot" style="background:${colorVar(c)}">${ICONS[c.icon] || ICONS.star}</span><span class="nm">${esc(c.name)}</span><span class="pbtns"><button class="icon-b" data-act="campMove" data-id="${c.id}" data-d="-1" ${i ? '' : 'disabled'} aria-label="Subir ${esc(c.name)}">↑</button><button class="icon-b" data-act="campMove" data-id="${c.id}" data-d="1" ${i < S.campaigns.length - 1 ? '' : 'disabled'} aria-label="Bajar ${esc(c.name)}">↓</button></span></li>`).join('')}</ol><p class="hint">Este orden es el de aquí y el de la barra de abajo.</p>`
    : `<div class="grid">${S.campaigns.map(viewCampaignCard).join('')}
    <button class="cc add" data-act="toggleNewCampaign">${GLYPH.plus}Nueva campaña</button></div>`}</section>${when(ui.addingCampaign, viewNewCampaign())}`;
}
// ---------- Reto de grupo: un objetivo semanal entre todos, con premio para todos ----------
const GROUP_PRIZE = { xp: 20, coins: 60 };
const groupTotals = () => Object.values(S.groupWins || {}).reduce((t, v) => ({ xp: t.xp + (v.xp || 0), coins: t.coins + (v.coins || 0) }), { xp: 0, coins: 0 });
/** Lo que aporto yo esta semana (se publica en el perfil para que lo vean los demás). */
function groupMine() {
  const mon = mondayKey(), days = activeDays();
  return { w: mon, trains: new Set(S.train.filter(d => d >= mon)).size, active: [...days].filter(d => d >= mon && d <= today()).length };
}
// Cada semana sale un jefe: tiene tanta vida como el objetivo y cada cosa que hacéis le quita
const GROUP_KINDS = [
  { k: 'trains', per: 2, boss: 'El Sofá', img: 'sofa', how: 'Cada día de entreno le quita 1 de vida', unit: 'entrenos', val: r => r.wk.trains },
  { k: 'active', per: 4, boss: 'La Pereza', img: 'pereza', how: 'Cada día que alguien hace algo le quita 1', unit: 'días', val: r => r.wk.active },
  { k: 'chests', per: 3, boss: 'El Dragón Avaro', img: 'dragon', how: 'Cada cofre que abrís le quita 1', unit: 'cofres', val: r => r.chests_week || 0 },
  { k: 'xp', per: 120, boss: 'La Sombra del Lunes', img: 'lunes', how: 'Cada XP que ganáis es un golpe', unit: 'XP', val: r => r.week_xp || 0 },
];
function groupChallenge() {
  if (!cloud.user || ui.rankingState !== 'ok') return null;
  const mon = mondayKey(), prev = dayKey(dayNum(mon) - 7);
  const rows = rankedPlayers('week').map(r => ({ ...r, wk: r.me ? groupMine() : (r.look && r.look.wk && r.look.wk.w === mon ? r.look.wk : { trains: 0, active: 0 }) }));
  if (rows.length < 2) return null;
  // Cuenta a los que han jugado esta semana o la anterior, para que los que no entran no suban el objetivo
  const n = Math.max(2, rows.filter(r => r.me || r.week === mon || r.week === prev).length);
  const kind = GROUP_KINDS[hash(mon) % GROUP_KINDS.length];
  // Evoluciona: cada vez que el grupo ya lo tumbó otra semana, vuelve en la fase siguiente y con más vida
  const won = new Set([...Object.keys(S.groupWins || {}), ...rows.flatMap(r => (r.look && Array.isArray(r.look.gw) ? r.look.gw : []))]);
  const stage = Math.min(4, 1 + [...won].filter(w => w < mon && GROUP_KINDS[hash(w) % GROUP_KINDS.length] === kind).length);
  const target = Math.round(kind.per * n * (1 + 0.25 * (stage - 1)));
  const parts = rows.map(r => ({ r, v: kind.val(r) })).filter(x => x.v > 0).sort((a, b) => b.v - a.v);
  const total = parts.reduce((a, x) => a + x.v, 0);
  return { mon, kind, stage, target, total, parts, done: total >= target, claimed: !!(S.groupWins || {})[mon] };
}
// ---------- Primeros pasos: un reto corto para que quien empieza no se pierda ----------
const STARTER_PRIZE = { coins: 50, shields: 1 };
function starterSteps() {
  const body = S.campaigns.find(c => c.tracker === 'body');
  const anyQuest = Object.keys(S.daily).some(d => Object.values(S.daily[d].habits || {}).some(Boolean)) || Object.keys(S.dailyDone || {}).length > 0 || Object.keys(S.activity || {}).length > 0;
  const steps = [
    { k: 'quest', t: 'Haz tu primera misión', sub: 'Cualquiera de las de hoy, aquí abajo', ok: anyQuest || S.train.length > 0, act: 'data-act="scrollDaily"' },
    body ? { k: 'train', t: 'Apunta tu primer entreno', sub: 'Aunque sea un paseo: cuenta', ok: S.train.length > 0, act: `data-act="open" data-id="${body.id}"` }
      : { k: 'adv', t: 'Avanza en una campaña', sub: 'Marca una misión de tu campaña', ok: Object.keys(S.activity || {}).length > 0, act: `data-act="open" data-id="${(S.campaigns[0] || {}).id || 'home'}"` },
    { k: 'chest', t: 'Abre tu primer cofre', sub: `Con ${QUEST_NEED} misiones del día`, ok: Object.values(S.daily).some(v => v.chest), act: 'data-act="scrollDaily"' },
  ];
  if (cloud.user) steps.push({ k: 'push', t: 'Activa los avisos', sub: 'Para que no se te escape la racha', ok: !!avisos.endpoint, act: 'data-act="open" data-id="profile"' });
  return steps;
}
const starterVisible = () => S.onboarded && !S.starterDone && activeDays().size < 6;
function viewStarter() {
  if (!starterVisible()) return '';
  const steps = starterSteps(), n = steps.filter(x => x.ok).length, all = n === steps.length;
  return html`<section class="panel nofold starter-card"><h3>Primeros pasos <span class="label num">${n}/${steps.length}</span></h3>
    <p class="hint">Hazlos y te llevas +${STARTER_PRIZE.coins} monedas y un escudo de racha.</p>
    <ul class="quests">${steps.map(x => `<li><button class="quest ${x.ok ? 'done' : ''}" ${x.ok ? '' : x.act}><span class="check">${GLYPH.check}</span><span class="txt"><b>${x.t}</b><small>${x.sub}</small></span>${x.ok ? '' : `<span class="go">${GLYPH.chev}</span>`}</button></li>`).join('')}</ul>
    ${when(all, `<button class="btn primary wide" data-act="starterClaim">Recoger premio</button>`)}</section>`;
}
function viewGroupChallenge() {
  const g = groupChallenge();
  if (!g) return '';
  const hp = Math.max(0, g.target - g.total), p = hp / g.target, daysLeft = 7 - (dayNum(today()) - dayNum(g.mon));
  const top = g.parts[0];
  return html`<section class="panel nofold gboss ${g.done ? 'dead' : ''}"><div class="gb-head"><span class="label">Jefe de la semana</span><span class="label">${g.done ? '¡Derrotado!' : `quedan ${daysLeft} ${daysLeft === 1 ? 'día' : 'días'}`}</span></div>
    <div class="gb-main"><img class="gb-img" src="${g.stage > 1 ? `assets/bosses/evo/${g.kind.img}_f${g.stage}.webp` : `assets/bosses/${g.kind.img}.png`}" alt="" onerror="this.onerror=null;this.src='assets/bosses/${g.kind.img}.png'">
      <div class="gb-txt"><b class="gb-name">${g.kind.boss}${g.stage > 1 ? ' ' + ['', '', 'II', 'III', 'IV'][g.stage] : ''}</b>${g.stage > 1 ? `<small class="gb-evo">Ha vuelto más fuerte: fase ${g.stage}</small>` : ''}<small>${g.kind.how}. Entre todos tenéis que quitarle ${g.target}.</small>
        <div class="gb-hp" role="progressbar" aria-valuenow="${hp}" aria-valuemin="0" aria-valuemax="${g.target}" aria-label="Vida del jefe"><i style="width:${(p * 100).toFixed(1)}%"></i><b class="num">${g.done ? 'KO' : `${hp}/${g.target} de vida`}</b></div></div></div>
    ${when(g.parts.length, `<div class="g-parts"><span class="label">Golpes</span>${g.parts.map(({ r, v }) => `<span class="g-p ${top && r === top.r && !g.done ? 'mvp' : ''}">${avatar(r)}<b class="num">−${v}</b></span>`).join('')}</div>`)}
    ${g.done ? (g.claimed ? `<p class="hint">Botín recogido: +${GROUP_PRIZE.coins} monedas y +${GROUP_PRIZE.xp} XP para cada uno.</p>` : `<button class="btn primary" data-act="groupClaim">Recoger el botín: +${GROUP_PRIZE.coins} monedas · +${GROUP_PRIZE.xp} XP</button>`)
      : `<p class="hint">Si lo tumbáis antes del domingo, cada uno se lleva +${GROUP_PRIZE.coins} monedas y +${GROUP_PRIZE.xp} XP. Todos los golpes cuentan.</p>`}</section>`;
}
function viewNav() {
  const body = S.campaigns.find(c => c.tracker === 'body'), cur = ui.view.startsWith('rt:') && body ? body.id : ui.view;
  const item = (id, label, icon) => `<button data-act="open" data-id="${id}" aria-label="${esc(label)}" ${cur === id ? 'aria-current="page"' : ''}>${icon}</button>`;
  return item('home', 'Inicio', GLYPH.home) + item('ranking', 'Ranking', GLYPH.trophy) + item('shop', 'Tienda', GLYPH.bag) + S.campaigns.map(c => item(c.id, c.name, ICONS[c.icon] || ICONS.star)).join('');
}

// --- Físico
// ---------- Peso: gráfica por fechas, tendencia y a qué ritmo vas ----------
const dayNum = d => Math.round(new Date(d + 'T12:00').getTime() / 864e5);
const dayKey = n => new Date(n * 864e5).toISOString().slice(0, 10);
/** Media de los últimos 7 días para cada registro: quita el ruido de un día a otro (agua, sal…). */
function weightTrend(log) {
  return log.map(p => { const n = dayNum(p.d), win = log.filter(q => { const m = dayNum(q.d); return m <= n && m > n - 7; }); return { d: p.d, kg: win.reduce((a, q) => a + q.kg, 0) / win.length }; });
}
/** Kilos por semana según la tendencia de las últimas ~3 semanas (negativo = bajando). */
function weightPace(log) {
  if (log.length < 3) return null;
  const tr = weightTrend(log), last = tr[tr.length - 1], end = dayNum(last.d);
  const from = tr.find(p => dayNum(p.d) >= end - 21) || tr[0], days = end - dayNum(from.d);
  return days >= 6 ? (last.kg - from.kg) / days * 7 : null;
}
/** Plan: desde el primer registro, a tu ritmo objetivo (kg/semana) hasta llegar al objetivo. */
function weightPlanAt(d) {
  const w = S.weight; if (!w.pace || w.goal == null || !w.log.length) return null;
  const st = w.log[0], dir = Math.sign(w.goal - st.kg) || -1, kg = st.kg + dir * w.pace * (dayNum(d) - dayNum(st.d)) / 7;
  return dir < 0 ? Math.max(w.goal, kg) : Math.min(w.goal, kg);
}
function viewWeightChart() {
  const w = S.weight, all = w.log;
  if (all.length < 2) return `<div class="chart-empty">${all.length ? 'Con un registro más ya verás la gráfica.' : 'Apunta tu peso para empezar la gráfica.'}</div>`;
  const range = ui.wRange || '3m', lastD = dayNum(all[all.length - 1].d);
  const fromD = range === '1m' ? lastD - 30 : range === '3m' ? lastD - 91 : dayNum(all[0].d);
  const pts = all.filter(p => dayNum(p.d) >= fromD), trend = weightTrend(all).filter(p => dayNum(p.d) >= fromD);
  if (pts.length < 2) return '';
  // Ruta al objetivo: sigue tu ritmo actual (si vas hacia el objetivo) como mucho un 35% más de gráfica
  const pace = weightPace(all), cur = trend[trend.length - 1].kg, goal = w.goal;
  const plan = !!(w.pace && goal != null);
  const toward = !plan && goal != null && pace && Math.sign(goal - cur) === Math.sign(pace) && Math.abs(goal - cur) > 0.2;
  const d0 = dayNum(pts[0].d), span0 = Math.max(7, lastD - d0);
  const projEnd = toward ? Math.min(lastD + Math.abs((goal - cur) / pace) * 7, lastD + span0 * 0.35) : lastD;
  const projKg = toward ? cur + pace * (projEnd - lastD) / 7 : cur;
  const d1 = Math.max(lastD + 1, projEnd, plan ? lastD + Math.round(span0 * 0.2) : 0);
  const planPts = plan ? [d0, ...[...Array(24)].map((_, i) => d0 + (d1 - d0) * (i + 1) / 24)].map(d => ({ d: dayKey(d), kg: weightPlanAt(dayKey(d)) })) : [];
  // El objetivo solo entra en la escala si está cerca; si no, aplastaría la línea (sale como aviso abajo)
  const dmin = Math.min(...pts.map(p => p.kg), projKg, ...planPts.map(p => p.kg)), dmax = Math.max(...pts.map(p => p.kg), projKg, ...planPts.map(p => p.kg));
  const goalIn = goal != null && goal >= dmin - 3 && goal <= dmax + 3;
  const vals = pts.map(p => p.kg).concat(goalIn ? [goal] : [], [projKg], planPts.map(p => p.kg));
  let lo = Math.floor(Math.min(...vals) - 0.5), hi = Math.ceil(Math.max(...vals) + 0.5); if (hi - lo < 4) { lo -= 1; hi += 1; }
  const W = 340, H = 190, L = 30, R = 12, T = 14, B = 24;
  const X = d => L + (d - d0) / (d1 - d0) * (W - L - R), Y = k => T + (hi - k) / (hi - lo) * (H - T - B);
  const step = Math.max(1, Math.ceil((hi - lo) / 4));
  const grid = []; for (let k = Math.ceil(lo / step) * step; k <= hi; k += step) grid.push(`<line x1="${L}" x2="${W - R}" y1="${Y(k).toFixed(1)}" y2="${Y(k).toFixed(1)}" class="grid"/><text x="${L - 6}" y="${(Y(k) + 3.5).toFixed(1)}" text-anchor="end" class="lbl">${k}</text>`);
  const ticks = [0, 1, 2, 3].map(i => Math.round(d0 + (d1 - d0) * i / 3)).map((d, i) => `<text x="${X(d).toFixed(1)}" y="${H - 6}" text-anchor="${i === 0 ? 'start' : i === 3 ? 'end' : 'middle'}" class="lbl">${shortDate(dayKey(d))}</text>`).join('');
  const path = arr => arr.map((p, i) => `${i ? 'L' : 'M'}${X(dayNum(p.d)).toFixed(1)} ${Y(p.kg).toFixed(1)}`).join(' ');
  const lp = pts[pts.length - 1], lx = X(dayNum(lp.d)), ly = Y(lp.kg);
  const body = S.campaigns.find(c => c.tracker === 'body'), col = body ? colorVar(body) : 'var(--lime)';
  return html`<svg class="chart wchart" style="--wc:${col}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Peso de ${fmt(pts[0].kg)} a ${fmt(lp.kg)} kg">
    ${grid.join('')}
    ${when(goalIn, `<line x1="${L}" x2="${W - R}" y1="${Y(goal).toFixed(1)}" y2="${Y(goal).toFixed(1)}" class="goal"/><text x="${W - R}" y="${(Y(goal) - 5).toFixed(1)}" text-anchor="end" class="lbl goal-t">Objetivo ${fmt(goal)}</text>`)}
    ${when(plan, `<path d="${path(planPts)}" class="plan"/>`)}
    ${when(toward, `<path d="M${X(lastD).toFixed(1)} ${Y(cur).toFixed(1)} L${X(projEnd).toFixed(1)} ${Y(projKg).toFixed(1)}" class="proj"/>`)}
    <path d="${path(trend)} L${X(dayNum(trend[trend.length - 1].d)).toFixed(1)} ${H - B} L${X(dayNum(trend[0].d)).toFixed(1)} ${H - B} Z" class="area"/>
    <path d="${path(trend)}" class="trend"/>
    ${pts.map(p => `<circle cx="${X(dayNum(p.d)).toFixed(1)}" cy="${Y(p.kg).toFixed(1)}" r="2.6" class="pt"/>`).join('')}
    <circle cx="${lx.toFixed(1)}" cy="${ly.toFixed(1)}" r="5" class="last"/>
    <text x="${Math.min(lx, W - R - 4).toFixed(1)}" y="${Math.max(12, ly - 10).toFixed(1)}" text-anchor="${lx > W - 60 ? 'end' : 'middle'}" class="val">${fmt(lp.kg)} kg</text>
    ${ticks}</svg>
    <div class="wlegend" style="--wc:${col}"><span><i class="k-pt"></i>Lo que apuntas</span><span><i class="k-tr"></i>Media de 7 días</span>${toward ? '<span><i class="k-pr"></i>A tu ritmo</span>' : ''}${plan ? `<span><i class="k-pl"></i>Ruta al objetivo (${String(w.pace).replace('.', ',')} kg/sem)</span>` : ''}${goal != null && !goalIn ? `<span>Objetivo ${fmt(goal)} kg ${goal < dmin ? '↓' : '↑'} (fuera de la gráfica)</span>` : ''}</div>`;
}

/* ---------- Nutrición: diario de comidas al estilo de las apps de macros ---------- */
// Cada apunte guarda sus valores (una "foto"): si luego cambias el alimento, tu historial no se mueve.
const MACROS = { p: { name: 'Proteína', short: 'P', kcal: 4 }, c: { name: 'Hidratos', short: 'H', kcal: 4 }, g: { name: 'Grasas', short: 'G', kcal: 9 } };
const MEALS = [['des', 'Desayuno', '☀️'], ['com', 'Comida', '🍽️'], ['mer', 'Merienda', '🍎'], ['cen', 'Cena', '🌙'], ['pic', 'Picoteo', '🍿']];
const NUT0 = () => ({ kcal: 0, p: 0, c: 0, g: 0, fib: 0, sug: 0, salt: 0 });
const food = () => { if (!S.food) S.food = { goal: null, prof: {}, days: {}, foods: {}, recipes: {}, recent: [], cache: {} }; return S.food; };
const fDate = () => addDays(today(), -(ui.fdBack || 0));
const fDay = d => (food().days[d] || { items: [], water: 0 });
const r1 = x => Math.round((+x || 0) * 10) / 10;
const sumNut = items => items.reduce((a, it) => { Object.keys(a).forEach(k => { a[k] += +(it.n && it.n[k]) || 0; }); return a; }, NUT0());
const scaleNut = (per, g) => { const o = NUT0(); Object.keys(o).forEach(k => { o[k] = r1((+per[k] || 0) * g / 100); }); o.kcal = Math.round(o.kcal); return o; };
const kcalOf = n => n.kcal != null && n.kcal !== '' && +n.kcal > 0 ? +n.kcal : Math.round((+n.p || 0) * 4 + (+n.c || 0) * 4 + (+n.g || 0) * 9);
let FOOD_BASE = null;
async function loadFoodBase() {
  if (FOOD_BASE) return FOOD_BASE;
  try {
    const rows = await (await fetch('assets/food/base.json')).json();
    FOOD_BASE = rows.map((r, i) => ({ id: 'b' + i, name: r[0], per: { kcal: r[1], p: r[2], c: r[3], g: r[4], fib: r[5] }, por: r[6].map(([n, g]) => ({ n, g })), cat: r[7], src: 'base' }));
  } catch (e) { FOOD_BASE = []; }
  return FOOD_BASE;
}
/** Cualquier alimento por su id: b… base, c… mío, o… de Open Food Facts, r… receta. */
function getFood(id) {
  if (!id) return null;
  const F = food();
  if (id[0] === 'b') return (FOOD_BASE || []).find(f => f.id === id) || null;
  if (id[0] === 'c') return F.foods[id] ? Object.assign({ id, src: 'mine' }, F.foods[id]) : null;
  if (id[0] === 'o') return F.cache[id] ? Object.assign({ id, src: 'off' }, F.cache[id]) : null;
  if (id[0] === 'r') { const r = F.recipes[id]; return r ? recipeFood(id, r) : null; }
  return null;
}
function recipeFood(id, r) {
  const tot = NUT0(); let grams = 0;
  (r.ing || []).forEach(x => { Object.keys(tot).forEach(k => { tot[k] += +(x.n && x.n[k]) || 0; }); grams += +x.g || 0; });
  const total = r.cooked > 0 ? r.cooked : grams || 100, per = NUT0();
  Object.keys(per).forEach(k => { per[k] = r1(tot[k] / total * 100); });
  return { id, src: 'recipe', name: r.name, per, por: [{ n: 'ración', g: Math.round(total / Math.max(1, r.serv || 1)) }, { n: 'receta entera', g: Math.round(total) }], servings: r.serv, ing: r.ing, total: tot };
}
const normQ = t => normTxt(t).replace(/[^a-z0-9ñ ]/g, ' ').replace(/\s+/g, ' ').trim();
function searchLocal(q, limit = 30) {
  const F = food(), words = normQ(q).split(' ').filter(Boolean);
  const mine = Object.keys(F.foods).map(getFood), recs = Object.keys(F.recipes).map(getFood), offs = Object.keys(F.cache).map(getFood);
  const all = [...recs, ...mine, ...offs, ...(FOOD_BASE || [])].filter(Boolean);
  if (!words.length) return [];
  const scored = [];
  all.forEach(f => {
    const hay = normQ(f.name + ' ' + (f.brand || '') + ' ' + (f.cat || ''));
    if (!words.every(w => hay.includes(w))) return;
    let sc = f.src === 'recipe' ? 30 : f.src === 'mine' ? 25 : f.src === 'off' ? 15 : 0;
    if (normQ(f.name).startsWith(words[0])) sc += 20;
    if (F.recent.includes(f.id)) sc += 10;
    sc -= f.name.length / 20;
    scored.push([sc, f]);
  });
  return scored.sort((a, b) => b[0] - a[0]).slice(0, limit).map(x => x[1]);
}
/* --- Open Food Facts: códigos de barras y productos de supermercado --- */
function offToFood(p) {
  if (!p) return null;
  const n = p.nutriments || {}, kc = n['energy-kcal_100g'] ?? (n.energy_100g ? n.energy_100g / 4.184 : null);
  if (kc == null && n.proteins_100g == null) return null;
  const per = { kcal: Math.round(+kc || 0), p: r1(n.proteins_100g), c: r1(n.carbohydrates_100g), g: r1(n.fat_100g), fib: r1(n.fiber_100g), sug: r1(n.sugars_100g), salt: r1(n.salt_100g) };
  const por = []; if (+p.serving_quantity > 0) { const sv = String(p.serving_size || '').replace(/\(.*?\)/g, '').replace(/[\d.,]+\s*(g|ml)\b/i, '').trim(); por.push({ n: sv && sv.length <= 16 && !/^\d+$/.test(sv) ? sv.replace(/^1\s+/, '') : 'ración', g: +p.serving_quantity }); }
  const q = String(p.quantity || ''), mq = q.match(/([\d.,]+)\s*(g|ml)\b/i); if (mq && +mq[1].replace(',', '.') > 0) por.push({ n: 'envase entero', g: +mq[1].replace(',', '.') });
  return { id: 'o' + (p.code || p._id), name: String(p.product_name_es || p.product_name || 'Producto sin nombre').slice(0, 60), brand: String(p.brands || '').split(',')[0].trim().slice(0, 30), per, por, code: p.code,
    info: { ns: p.nutriscore_grade || null, nova: p.nova_group || null, ing: String(p.ingredients_text_es || p.ingredients_text || '').slice(0, 700), alg: (p.allergens_tags || []).map(t => t.replace(/^\w\w:/, '').replace(/-/g, ' ')).slice(0, 12), img: p.image_front_small_url || null, sat: r1(n['saturated-fat_100g']), qty: q } };
}
const OFF_FIELDS = 'code,product_name,product_name_es,brands,nutriments,serving_size,serving_quantity,quantity,nutriscore_grade,nova_group,ingredients_text,ingredients_text_es,allergens_tags,image_front_small_url';
async function offBarcode(code) {
  const r = await fetch(`https://world.openfoodfacts.org/api/v2/product/${encodeURIComponent(code)}.json?fields=${OFF_FIELDS}`);
  const j = await r.json(); return j && j.status === 1 ? offToFood(j.product) : null;
}
async function offSearch(q) {
  const u = `https://world.openfoodfacts.org/cgi/search.pl?search_terms=${encodeURIComponent(q)}&search_simple=1&action=process&json=1&page_size=24&sort_by=unique_scans_n&fields=${OFF_FIELDS}&tagtype_0=countries&tag_contains_0=contains&tag_0=spain`;
  const j = await (await fetch(u)).json();
  return (j.products || []).map(offToFood).filter(Boolean);
}
const rememberOff = f => { if (f && f.id && f.id[0] === 'o') { const F = food(); const { id, src, ...rest } = f; F.cache[id] = rest; const ks = Object.keys(F.cache); if (ks.length > 300) delete F.cache[ks[0]]; } };
/* --- Objetivos: Mifflin-St Jeor con tu actividad y tu objetivo --- */
const ACT = [[1.2, 'Sedentario', 'Trabajo sentado, casi sin entrenar'], [1.375, 'Ligero', '1-3 entrenos a la semana'], [1.55, 'Moderado', '3-5 entrenos a la semana'], [1.725, 'Alto', '6-7 entrenos o trabajo físico'], [1.9, 'Muy alto', 'Dos al día o trabajo muy físico']];
const GOALS = [[-500, 'Perder ~0,5 kg/sem'], [-250, 'Perder despacio'], [0, 'Mantener'], [250, 'Ganar músculo despacio'], [400, 'Ganar ~0,4 kg/sem']];
function calcGoal(pr) {
  const kg = +pr.kg || lastKg(); if (!(kg > 30 && +pr.cm > 120 && +pr.age > 12)) return null;
  const bmr = 10 * kg + 6.25 * +pr.cm - 5 * +pr.age + (pr.sex === 'm' ? -161 : 5);
  const tdee = bmr * (+pr.act || 1.55), kcal = Math.round((tdee + (+pr.adj || 0)) / 10) * 10;
  const p = Math.round(kg * (+pr.pkg || 2)), g = Math.round(kcal * (+pr.fpc || 27) / 100 / 9), c = Math.max(40, Math.round((kcal - p * 4 - g * 9) / 4));
  return { kcal, p, c, g, fib: Math.round(kcal / 1000 * 14), water: Math.round(kg * 35 / 250) * 250, bmr: Math.round(bmr), tdee: Math.round(tdee) };
}
/* --- Vista principal del diario --- */
function ring(v, max, size = 124) {
  const r = size / 2 - 9, C = 2 * Math.PI * r, pct = max ? Math.min(1, v / max) : 0, over = max && v > max;
  return `<svg class="fring" viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" aria-hidden="true"><circle cx="${size / 2}" cy="${size / 2}" r="${r}" class="bg"/><circle cx="${size / 2}" cy="${size / 2}" r="${r}" class="fg ${over ? 'over' : ''}" stroke-dasharray="${(pct * C).toFixed(1)} ${C.toFixed(1)}" transform="rotate(-90 ${size / 2} ${size / 2})"/></svg>`;
}
function dayLabel(d) { const b = dayNum(today()) - dayNum(d); return b === 0 ? 'Hoy' : b === 1 ? 'Ayer' : b === -1 ? 'Mañana' : shortDate(d); }
function viewFood() {
  const F = food(), d = fDate(), day = fDay(d), tot = sumNut(day.items), G = F.goal;
  const left = G ? G.kcal - tot.kcal : null;
  const mbar = k => { const v = tot[k], t = G ? G[k] : 0, p = t ? Math.min(1, v / t) : 0;
    return `<div class="fm k-${k}"><span>${MACROS[k].name}</span><b class="num">${Math.round(v)}<small>${t ? ' / ' + t : ''} g</small></b><div class="mini"><i style="width:${p * 100}%"></i></div><small>${t ? (t - v >= 0 ? `quedan ${Math.round(t - v)} g` : `+${Math.round(v - t)} g`) : ''}</small></div>`; };
  const meal = ([k, name, emo]) => {
    const its = day.items.filter(x => x.meal === k), s = sumNut(its);
    return `<section class="panel nofold fmeal"><div class="fmeal-h"><h3>${emo} ${name}</h3><span class="num">${its.length ? Math.round(s.kcal) + ' kcal' : ''}</span></div>
      ${its.length ? `<small class="fmeal-m num">P ${Math.round(s.p)} · H ${Math.round(s.c)} · G ${Math.round(s.g)}</small><ul class="flist">${its.map(it => `<li><button class="fitem" data-act="fEdit" data-id="${it.id}"><span class="fi-n">${esc(it.name)}${it.brand ? `<small> · ${esc(it.brand)}</small>` : ''}</span><small class="fi-q">${esc(it.qtyTxt || (Math.round(it.grams) + ' g'))}</small><b class="num">${Math.round(it.n.kcal)}</b></button></li>`).join('')}</ul>` : ''}
      <div class="fmeal-a"><button class="btn ghost sm" data-act="fAdd" data-k="${k}">＋ Añadir</button>${!its.length && fDay(addDays(d, -1)).items.some(x => x.meal === k) ? `<button class="btn ghost sm" data-act="fCopyMeal" data-k="${k}">Repetir la de ayer</button>` : ''}</div></section>`;
  };
  const wg = (G && G.water) || 2000, w = day.water || 0;
  return html`<section class="food-top"><button class="btn ghost sm" data-act="fBack">‹ Volver</button><h2>Nutrición</h2><button class="btn ghost sm" data-act="fSheet" data-k="goal">Objetivos</button></section>
    <div class="fdate"><button class="btn ghost sm" data-act="fDay" data-d="1" aria-label="Día anterior">‹</button><b>${dayLabel(d)}</b><button class="btn ghost sm" data-act="fDay" data-d="-1" ${ui.fdBack ? '' : 'disabled'} aria-label="Día siguiente">›</button></div>
    <section class="panel nofold fsum">
      ${G ? html`<div class="fsum-top"><div class="fring-w">${ring(tot.kcal, G.kcal)}<div class="fring-t"><b class="num">${Math.abs(left)}</b><small>${left >= 0 ? 'kcal quedan' : 'kcal de más'}</small></div></div>
        <div class="fsum-eq"><div><span>Objetivo</span><b class="num">${G.kcal}</b></div><div><span>Comido</span><b class="num">${Math.round(tot.kcal)}</b></div><div><span>Fibra</span><b class="num">${Math.round(tot.fib)}<small>${G.fib ? ' / ' + G.fib : ''} g</small></b></div></div></div>
        <div class="fmacros">${mbar('p')}${mbar('c')}${mbar('g')}</div>`
      : `<p>Para ver cuánto te queda, calcula tus objetivos: calorías, proteína, hidratos y grasas según tu cuerpo y lo que quieras conseguir.</p><button class="btn primary wide" data-act="fSheet" data-k="goal">Calcular mis objetivos</button>`}
    </section>
    ${MEALS.map(meal).join('')}
    <section class="panel nofold fwater"><div class="fmeal-h"><h3>💧 Agua</h3><span class="num">${(w / 1000).toLocaleString('es-ES')} / ${(wg / 1000).toLocaleString('es-ES')} L</span></div>
      <div class="fw-glasses">${Array.from({ length: Math.max(8, Math.ceil(wg / 250)) }, (_, i) => `<span class="${i < w / 250 ? 'on' : ''}"></span>`).join('')}</div>
      <div class="edit-row"><button class="btn ghost sm" data-act="fWater" data-d="-250">− 250 ml</button><button class="btn primary sm" data-act="fWater" data-d="250">＋ Vaso (250 ml)</button><button class="btn ghost sm" data-act="fWater" data-d="500">＋ 500 ml</button></div></section>
    <div class="ftools"><button class="btn ghost" data-act="fSheet" data-k="week">📊 Semana</button><button class="btn ghost" data-act="fSheet" data-k="paste">📋 Pegar desde Claude</button><button class="btn ghost" data-act="fSheet" data-k="mine">🥫 Mis alimentos y recetas</button>${!day.items.length && fDay(addDays(d, -1)).items.length ? `<button class="btn ghost" data-act="fCopyDay">Copiar el día de ayer</button>` : ''}</div>
    ${ui.fsheet ? viewFoodSheet() : ''}`;
}
/** Resumen pequeño para el inicio y para la campaña de físico. */
function viewMacros() {
  const F = food(), d = today(), tot = sumNut(fDay(d).items), G = F.goal;
  return html`<section class="panel nofold macros fmini"><div class="fmeal-h"><h3>🍽️ Nutrición · hoy</h3><button class="btn ghost sm" data-act="fOpen">Abrir diario</button></div>
    ${G ? html`<div class="fsum-top sm"><div class="fring-w sm">${ring(tot.kcal, G.kcal, 84)}<div class="fring-t"><b class="num">${Math.abs(G.kcal - tot.kcal)}</b><small>${G.kcal - tot.kcal >= 0 ? 'quedan' : 'de más'}</small></div></div>
      <div class="fmacros sm">${Object.keys(MACROS).map(k => `<div class="fm k-${k}"><span>${MACROS[k].short}</span><b class="num">${Math.round(tot[k])}<small>/${G[k]}</small></b><div class="mini"><i style="width:${Math.min(1, tot[k] / (G[k] || 1)) * 100}%"></i></div></div>`).join('')}</div></div>`
    : `<p class="hint">Apunta lo que comes con buscador, código de barras y recetas, y mira tus calorías y macros.</p>`}
    <div class="edit-row"><button class="btn primary sm" data-act="fAddQuick">＋ Añadir comida</button><button class="btn ghost sm" data-act="fScanQuick">📷 Escanear</button></div></section>`;
}
/* --- Hojas: añadir, ficha del alimento, crear, receta, objetivos, semana, pegar, mis alimentos, escáner --- */
function foodRow(f, extra = '') {
  const por = f.por && f.por[0], ref = por ? scaleNut(f.per, por.g) : f.per;
  return `<li><button class="fres" data-act="fPick" data-id="${esc(f.id)}"><span class="fr-n">${f.src === 'recipe' ? '🍲 ' : f.src === 'mine' ? '⭐ ' : ''}${esc(f.name)}${f.brand ? `<small> · ${esc(f.brand)}</small>` : ''}</span><small class="fr-d num">${por ? `${esc(por.n)} (${Math.round(por.g)} g): ` : '100 g: '}${Math.round(ref.kcal)} kcal · P ${Math.round(ref.p)} · H ${Math.round(ref.c)} · G ${Math.round(ref.g)}${extra}</small></button></li>`;
}
function foodResultsHTML() {
  const sh = ui.fsheet, q = (sh.q || '').trim(), F = food();
  if (!q) {
    const rec = F.recent.map(getFood).filter(Boolean).slice(0, 15);
    return rec.length ? `<span class="label">Recientes</span><ul class="fresults">${rec.map(f => foodRow(f)).join('')}</ul>` : `<p class="hint">Escribe para buscar entre más de 350 alimentos, tus recetas y productos del súper, o escanea el código de barras.</p>`;
  }
  const loc = searchLocal(q);
  const online = sh.off === 'loading' ? '<p class="hint">Buscando en Open Food Facts…</p>' : Array.isArray(sh.off) ? (sh.off.length ? `<span class="label">Productos del súper</span><ul class="fresults">${sh.off.map(f => foodRow(f)).join('')}</ul>` : '<p class="hint">No hay productos con ese nombre en Open Food Facts.</p>') : sh.off === 'error' ? '<p class="hint">No se ha podido buscar en internet ahora mismo.</p>' : '';
  return `${loc.length ? `<ul class="fresults">${loc.map(f => foodRow(f)).join('')}</ul>` : '<p class="hint">No está en la lista.</p>'}
    ${Array.isArray(sh.off) || sh.off === 'loading' ? '' : `<button class="btn ghost wide" data-act="fOff">🔎 Buscar «${esc(q)}» en productos del súper</button>`}${online}
    <button class="btn ghost wide" data-act="fCreate">＋ Crear «${esc(q)}» como alimento mío</button>`;
}
function unitsFor(f) { return [{ n: 'g', g: 1 }, ...(f.por || [])]; }
function viewFoodSheet() {
  const sh = ui.fsheet, F = food(), mealName = k => (MEALS.find(m => m[0] === k) || MEALS[0])[1];
  const wrap = (title, body, cls = '') => html`<div class="sheet-bg" data-act="fClose"></div><section class="sheet fsheet ${cls}" role="dialog" aria-label="${esc(title)}"><div class="sheet-grip"></div><div class="edit-row spread"><h3>${title}</h3><button class="btn ghost" data-act="fClose">Cerrar</button></div>${body}</section>`;
  if (sh.type === 'add') return wrap(`Añadir a ${mealName(sh.meal)}`, html`
    <div class="fsearch"><input id="fs-q" type="search" placeholder="Buscar alimento, marca o receta" value="${esc(sh.q || '')}" autocomplete="off" enterkeyhint="search"></div>
    <div class="ftabs"><button class="chip-btn" data-act="fScan">📷 Código de barras</button><button class="chip-btn" data-act="fQuick">⚡ Rápido</button><button class="chip-btn" data-act="fCreate">＋ Crear alimento</button><button class="chip-btn" data-act="fRecipeNew">🍲 Nueva receta</button></div>
    <div id="fs-res">${foodResultsHTML()}</div>`);
  if (sh.type === 'food') {
    const f = getFood(sh.fid) || sh.fobj; if (!f) return '';
    const units = unitsFor(f), u = units[sh.u || 0] || units[0], grams = (+sh.qty || 0) * u.g, n = scaleNut(f.per, grams), info = f.info || {};
    const ns = info.ns && 'abcde'.includes(info.ns) ? `<span class="ns ns-${info.ns}">Nutri-Score ${info.ns.toUpperCase()}</span>` : '';
    const nova = info.nova ? `<span class="nova n${info.nova}">${['', 'Sin procesar', 'Ingrediente culinario', 'Procesado', 'Ultraprocesado'][info.nova]}</span>` : '';
    return wrap(esc(f.name), html`${f.brand ? `<p class="hint">${esc(f.brand)}${info.qty ? ' · ' + esc(info.qty) : ''}</p>` : ''}${info.img ? `<img class="fprod" src="${esc(info.img)}" alt="" loading="lazy">` : ''}${ns || nova ? `<div class="fbadges">${ns}${nova}</div>` : ''}
      <div class="fqty"><input id="fq" type="number" inputmode="decimal" step="any" min="0" value="${esc(String(sh.qty ?? ''))}"><select id="fu">${units.map((x, i) => `<option value="${i}" ${i === (sh.u || 0) ? 'selected' : ''}>${x.n === 'g' ? 'g / ml' : esc(x.n) + ` (${Math.round(x.g)} g)`}</option>`).join('')}</select></div>
      <div class="chips">${MEALS.map(([k, nm, e]) => `<button class="chip-btn" data-act="fMeal" data-k="${k}" aria-pressed="${sh.meal === k}">${e} ${nm}</button>`).join('')}</div>
      <div class="fnut" id="f-nut">${nutBlock(n, grams)}</div>
      <div class="edit-row">${sh.edit ? `<button class="btn primary" data-act="fSave">Guardar</button><button class="btn ghost" data-act="deleteFoodItem">${ui.armed === 'fi:' + sh.edit ? '¿Quitar?' : 'Quitar'}</button>` : `<button class="btn primary wide" data-act="fSave">Añadir</button>`}</div>
      <details class="finfo"><summary>Por 100 g y más datos</summary>${nutTable(f.per)}
        ${info.ing ? `<p class="fing"><b>Ingredientes:</b> ${esc(info.ing)}</p>` : ''}${info.alg && info.alg.length ? `<p class="fing"><b>Alérgenos:</b> ${esc(info.alg.join(', '))}</p>` : ''}
        ${f.src === 'recipe' ? `<p class="fing"><b>Receta:</b> ${f.servings || 1} raciones · ${(f.ing || []).map(x => esc(x.name) + ' ' + Math.round(x.g) + ' g').join(', ')}</p><button class="btn ghost sm" data-act="fRecipeEdit" data-id="${f.id}">Editar receta</button>` : ''}
        ${f.src === 'mine' ? `<button class="btn ghost sm" data-act="fCreate" data-id="${f.id}">Editar alimento</button>` : ''}
        ${f.src === 'off' || f.code ? `<small class="hint">Datos de Open Food Facts${f.code ? ' · código ' + esc(f.code) : ''}. Si algo no cuadra con la etiqueta, créalo como alimento tuyo.</small>` : f.src === 'base' ? '<small class="hint">Valores medios aproximados.</small>' : ''}</details>`);
  }
  if (sh.type === 'quick') return wrap('Añadir rápido', html`<p class="hint">Cuando solo sabes las calorías o las macros (un menú, algo de la etiqueta…).</p>
    <form data-form="fQuick" class="fform"><label class="fld"><span>Qué (opcional)</span><input name="name" maxlength="50" placeholder="Ej: Menú del día"></label>
      <div class="fgrid4"><label class="fld"><span>kcal</span><input name="kcal" type="number" inputmode="decimal"></label><label class="fld"><span>Proteína g</span><input name="p" type="number" inputmode="decimal"></label><label class="fld"><span>Hidratos g</span><input name="c" type="number" inputmode="decimal"></label><label class="fld"><span>Grasas g</span><input name="g" type="number" inputmode="decimal"></label></div>
      <button class="btn primary wide">Añadir a ${mealName(sh.meal)}</button></form>`);
  if (sh.type === 'create') {
    const f = sh.id ? F.foods[sh.id] || {} : {}, per = f.per || {}, s0 = (f.por || [])[0] || {};
    return wrap(sh.id ? 'Editar alimento' : 'Crear alimento', html`<form data-form="fCreate" class="fform">
      <label class="fld"><span>Nombre</span><input name="name" maxlength="60" required value="${esc(f.name || sh.q || '')}"></label><label class="fld"><span>Marca (opcional)</span><input name="brand" maxlength="30" value="${esc(f.brand || '')}"></label>
      <span class="label">Valores de la etiqueta</span><div class="chips"><label class="chip-btn rad"><input type="radio" name="base" value="100" checked> Por 100 g</label><label class="chip-btn rad"><input type="radio" name="base" value="serv"> Por ración</label></div>
      <div class="fgrid4"><label class="fld"><span>kcal</span><input name="kcal" type="number" step="any" inputmode="decimal" value="${per.kcal ?? ''}" placeholder="auto"></label><label class="fld"><span>Proteína g</span><input name="p" type="number" step="any" inputmode="decimal" value="${per.p ?? ''}"></label><label class="fld"><span>Hidratos g</span><input name="c" type="number" step="any" inputmode="decimal" value="${per.c ?? ''}"></label><label class="fld"><span>Grasas g</span><input name="g" type="number" step="any" inputmode="decimal" value="${per.g ?? ''}"></label>
        <label class="fld"><span>Fibra g</span><input name="fib" type="number" step="any" inputmode="decimal" value="${per.fib ?? ''}"></label><label class="fld"><span>Azúcares g</span><input name="sug" type="number" step="any" inputmode="decimal" value="${per.sug ?? ''}"></label><label class="fld"><span>Sal g</span><input name="salt" type="number" step="any" inputmode="decimal" value="${per.salt ?? ''}"></label></div>
      <span class="label">Ración (opcional)</span><div class="fgrid2"><label class="fld"><span>Nombre</span><input name="sname" maxlength="24" placeholder="unidad, lata, cacito…" value="${esc(s0.n || '')}"></label><label class="fld"><span>Gramos</span><input name="sg" type="number" step="any" inputmode="decimal" value="${s0.g ?? ''}"></label></div>
      <label class="fld"><span>Código de barras (opcional)</span><input name="code" inputmode="numeric" maxlength="14" value="${esc(f.code || sh.code || '')}"></label>
      <button class="btn primary wide">${sh.id ? 'Guardar' : 'Crear y añadir'}</button>${sh.id ? `<button type="button" class="btn ghost wide" data-act="deleteMyFood" data-id="${sh.id}">${ui.armed === 'mf:' + sh.id ? '¿Borrar este alimento?' : 'Borrar alimento'}</button>` : ''}</form>`);
  }
  if (sh.type === 'recipe') {
    const r = sh.r, tot = NUT0(); let grams = 0; r.ing.forEach(x => { Object.keys(tot).forEach(k => { tot[k] += +x.n[k] || 0; }); grams += +x.g || 0; });
    const serv = Math.max(1, +r.serv || 1), per = NUT0(); Object.keys(per).forEach(k => { per[k] = tot[k] / serv; });
    return wrap(r.id ? 'Editar receta' : 'Nueva receta', html`<label class="fld"><span>Nombre</span><input id="rc-name" maxlength="50" value="${esc(r.name || '')}" placeholder="Ej: Tortitas de avena"></label>
      <div class="fgrid2"><label class="fld"><span>Raciones</span><input id="rc-serv" type="number" min="1" step="1" value="${serv}"></label><label class="fld"><span>Peso final cocinado (g, opcional)</span><input id="rc-cooked" type="number" step="any" value="${r.cooked || ''}" placeholder="${Math.round(grams)}"></label></div>
      <span class="label">Ingredientes (${r.ing.length})</span><ul class="flist">${r.ing.map((x, i) => `<li class="ring-i"><span class="fi-n">${esc(x.name)}</span><input data-rg="${i}" type="number" step="any" inputmode="decimal" value="${Math.round(x.g)}" aria-label="Gramos"><small>g · ${Math.round(x.n.kcal)} kcal</small><button class="lnk" data-act="fRecipeDel" data-k="${i}">✕</button></li>`).join('')}</ul>
      <div class="fsearch"><input id="rc-q" type="search" placeholder="Añadir ingrediente…" value="${esc(sh.q || '')}" autocomplete="off"></div><div id="rc-res">${recipeResultsHTML()}</div>
      <div class="fnut">${r.ing.length ? `<b>Por ración:</b> ${Math.round(per.kcal)} kcal · P ${Math.round(per.p)} g · H ${Math.round(per.c)} g · G ${Math.round(per.g)} g<br><small class="hint">Receta entera: ${Math.round(tot.kcal)} kcal, ${Math.round(grams)} g de ingredientes</small>` : '<small class="hint">Busca y añade los ingredientes con sus gramos.</small>'}</div>
      <button class="btn primary wide" data-act="fRecipeSave">Guardar receta</button>${r.id ? `<button class="btn ghost wide" data-act="deleteRecipe" data-id="${r.id}">${ui.armed === 'rc:' + r.id ? '¿Borrar receta?' : 'Borrar receta'}</button>` : ''}`);
  }
  if (sh.type === 'goal') {
    const pr = Object.assign({ sex: 'h', age: '', cm: '', kg: lastKg() || '', act: 1.55, adj: 0, pkg: 2, fpc: 27 }, F.prof, sh.pr || {}), res = calcGoal(pr), G = F.goal || {};
    const ch = (k, list, fmtv) => `<div class="chips">${list.map(([v, l]) => `<button class="chip-btn" data-act="fProf" data-k="${k}" data-v="${v}" aria-pressed="${String(pr[k]) === String(v)}">${fmtv ? fmtv(l) : l}</button>`).join('')}</div>`;
    return wrap('Tus objetivos', html`<div class="fgoal">
      <span class="label">Tus datos</span>${ch('sex', [['h', 'Hombre'], ['m', 'Mujer']])}
      <div class="fgrid3"><label class="fld"><span>Edad</span><input data-pr="age" type="number" inputmode="numeric" value="${pr.age}"></label><label class="fld"><span>Altura (cm)</span><input data-pr="cm" type="number" inputmode="numeric" value="${pr.cm}"></label><label class="fld"><span>Peso (kg)</span><input data-pr="kg" type="number" step="0.1" inputmode="decimal" value="${pr.kg}"></label></div>
      <span class="label">Actividad</span>${ch('act', ACT.map(a => [a[0], a[1]]))}<small class="hint">${esc((ACT.find(a => String(a[0]) === String(pr.act)) || ACT[2])[2])}</small>
      <span class="label">Objetivo</span>${ch('adj', GOALS)}
      <span class="label">Proteína</span>${ch('pkg', [[1.6, '1,6 g/kg'], [1.8, '1,8 g/kg'], [2, '2 g/kg'], [2.2, '2,2 g/kg']])}
      <span class="label">Grasas</span>${ch('fpc', [[22, '22%'], [27, '27%'], [32, '32%']])}
      ${res ? html`<div class="fgoal-res"><div><b class="num">${res.kcal}</b><small>kcal/día</small></div><div><b class="num">${res.p}</b><small>g proteína</small></div><div><b class="num">${res.c}</b><small>g hidratos</small></div><div><b class="num">${res.g}</b><small>g grasas</small></div></div>
        <small class="hint">Metabolismo basal ~${res.bmr} kcal · gasto diario ~${res.tdee} kcal. Es una estimación: si en 2-3 semanas tu peso no va como quieres, ajusta ±150 kcal.</small>
        <button class="btn primary wide" data-act="fGoalUse">Usar estos objetivos</button>` : '<small class="hint">Rellena edad, altura y peso para calcularlo.</small>'}
      <details class="finfo" ${F.goal ? '' : ''}><summary>Ponerlos a mano</summary><form data-form="fGoalManual" class="fgrid4"><label class="fld"><span>kcal</span><input name="kcal" type="number" value="${G.kcal || ''}"></label><label class="fld"><span>Proteína</span><input name="p" type="number" value="${G.p || ''}"></label><label class="fld"><span>Hidratos</span><input name="c" type="number" value="${G.c || ''}"></label><label class="fld"><span>Grasas</span><input name="g" type="number" value="${G.g || ''}"></label><label class="fld"><span>Fibra</span><input name="fib" type="number" value="${G.fib || ''}"></label><label class="fld"><span>Agua ml</span><input name="water" type="number" step="250" value="${G.water || 2000}"></label><button class="btn wide">Guardar</button></form></details></div>`);
  }
  if (sh.type === 'week') {
    const days = Array.from({ length: 7 }, (_, i) => addDays(today(), i - 6)), G = F.goal;
    const tots = days.map(d => sumNut(fDay(d).items)), logged = tots.filter(t => t.kcal > 0), avg = k => logged.length ? Math.round(logged.reduce((a, t) => a + t[k], 0) / logged.length) : 0;
    const max = Math.max(G ? G.kcal * 1.2 : 0, ...tots.map(t => t.kcal), 1), H = 120;
    const bars = days.map((d, i) => { const t = tots[i], h = t.kcal / max * H; return `<g><rect x="${i * 44 + 8}" y="${H - h}" width="28" height="${h}" rx="6" class="${G && t.kcal > G.kcal * 1.1 ? 'over' : 'ok'}"/><text x="${i * 44 + 22}" y="${H + 16}" text-anchor="middle">${['D', 'L', 'M', 'X', 'J', 'V', 'S'][new Date(d + 'T12:00').getDay()]}</text></g>`; }).join('');
    const goalLine = G ? `<line x1="0" x2="${7 * 44}" y1="${H - G.kcal / max * H}" y2="${H - G.kcal / max * H}" class="gl"/>` : '';
    const hitP = G ? tots.filter(t => t.p >= G.p * 0.9).length : 0;
    return wrap('Últimos 7 días', html`<svg class="fweek" viewBox="0 0 ${7 * 44} ${H + 22}">${goalLine}${bars}</svg>
      <div class="fgoal-res"><div><b class="num">${avg('kcal')}</b><small>kcal de media</small></div><div><b class="num">${avg('p')}</b><small>g proteína</small></div><div><b class="num">${avg('c')}</b><small>g hidratos</small></div><div><b class="num">${avg('g')}</b><small>g grasas</small></div></div>
      <p class="hint">${logged.length} de 7 días apuntados${G ? ` · proteína cumplida ${hitP} ${hitP === 1 ? 'día' : 'días'}` : ''}. La media solo cuenta los días con algo apuntado.</p>`);
  }
  if (sh.type === 'paste') return wrap('Pegar desde Claude', html`<ol class="hint qp-steps"><li>Copia las instrucciones y pégaselas a Claude o ChatGPT.</li><li>Dile lo que has comido (vale un audio o una foto del plato).</li><li>Pega aquí lo que te devuelva.</li></ol>
    <button class="btn wide" data-act="macPrompt">Copiar instrucciones</button><textarea id="mac-text" rows="6" placeholder='{ "comidas": [ … ] }'></textarea><button class="btn primary wide" data-act="macPasteFill">Añadir al diario</button>`);
  if (sh.type === 'mine') {
    const mine = Object.keys(F.foods).map(getFood).filter(Boolean), recs = Object.keys(F.recipes).map(getFood).filter(Boolean);
    return wrap('Mis alimentos y recetas', html`<div class="edit-row"><button class="btn primary sm" data-act="fRecipeNew">🍲 Nueva receta</button><button class="btn ghost sm" data-act="fCreate">＋ Nuevo alimento</button></div>
      <span class="label">Recetas</span>${recs.length ? `<ul class="fresults">${recs.map(f => foodRow(f)).join('')}</ul>` : '<p class="hint">Guarda lo que cocinas a menudo y añádelo con un toque.</p>'}
      <span class="label">Alimentos</span>${mine.length ? `<ul class="fresults">${mine.map(f => foodRow(f)).join('')}</ul>` : '<p class="hint">Aquí salen los que crees tú.</p>'}`);
  }
  if (sh.type === 'scan') return wrap('Escanear código de barras', html`<div class="fscan"><video id="f-video" playsinline muted></video><div class="fscan-box"></div></div>
    <p class="hint" id="f-scanmsg">${esc(sh.msg || 'Apunta al código de barras del envase.')}</p>
    <div class="inrow"><input id="f-code" inputmode="numeric" maxlength="14" placeholder="O escribe el número"><button class="btn" data-act="fCodeGo">Buscar</button></div>`, 'fscan-sheet');
  return '';
}
function nutBlock(n, grams) {
  return `<div class="fnut-k"><b class="num">${Math.round(n.kcal)}</b><small>kcal</small></div><div class="fnut-m"><span class="k-p">P <b class="num">${r1(n.p)}</b> g</span><span class="k-c">H <b class="num">${r1(n.c)}</b> g</span><span class="k-g">G <b class="num">${r1(n.g)}</b> g</span></div><small class="hint">${Math.round(grams)} g · fibra ${r1(n.fib)} g${n.sug ? ` · azúcares ${r1(n.sug)} g` : ''}${n.salt ? ` · sal ${r1(n.salt)} g` : ''}</small>`;
}
function nutTable(per) {
  const row = (l, v, u = 'g') => v == null || v === '' ? '' : `<tr><th>${l}</th><td class="num">${r1(v)} ${u}</td></tr>`;
  return `<table class="fit-table one ftab"><tbody>${row('Energía', per.kcal, 'kcal')}${row('Proteína', per.p)}${row('Hidratos', per.c)}${row('· de los cuales azúcares', per.sug)}${row('Grasas', per.g)}${row('Fibra', per.fib)}${row('Sal', per.salt)}</tbody></table>`;
}
function recipeResultsHTML() {
  const q = (ui.fsheet.q || '').trim(); if (!q) return '';
  const loc = searchLocal(q, 12).filter(f => f.src !== 'recipe');
  return loc.length ? `<ul class="fresults">${loc.map(f => `<li><button class="fres" data-act="fRecipeAdd" data-id="${esc(f.id)}"><span class="fr-n">${esc(f.name)}${f.brand ? `<small> · ${esc(f.brand)}</small>` : ''}</span><small class="fr-d num">100 g: ${Math.round(f.per.kcal)} kcal · P ${Math.round(f.per.p)}</small></button></li>`).join('')}</ul>` : '<p class="hint">No está en la lista. Créalo primero como alimento tuyo.</p>';
}
/* --- Guardar en el diario --- */
function foodAddItem(f, grams, meal, qtyTxt, editId) {
  const d = fDate(), n = scaleNut(f.per, grams);
  if (f.src === 'off') rememberOff(f);
  update(s => {
    const F = s.food, day = F.days[d] = F.days[d] || { items: [], water: 0 };
    const it = { id: editId || uid(), meal, fid: f.id, name: f.name, brand: f.brand || '', grams: r1(grams), qtyTxt, q: ui.fsheet ? +ui.fsheet.qty : grams, u: ui.fsheet ? +ui.fsheet.u || 0 : 0, n, at: Date.now() };
    if (editId) day.items = day.items.map(x => x.id === editId ? it : x); else day.items.push(it);
    F.recent = [f.id, ...F.recent.filter(x => x !== f.id)].slice(0, 40);
    F.lastQty = Object.assign({}, F.lastQty, { [f.id]: { qty: ui.fsheet && ui.fsheet.qty, u: ui.fsheet && ui.fsheet.u } });
    const keep = Object.keys(F.days).sort().slice(-400); Object.keys(F.days).forEach(k => { if (!keep.includes(k)) delete F.days[k]; });
  }, { reward: false });
}
const MAC_EXAMPLE = { comidas: [{ comida: 'comida', nombre: 'Pollo con arroz', gramos: 350, proteina: 45, hidratos: 70, grasas: 12 }, { comida: 'merienda', nombre: 'Yogur griego', gramos: 125, proteina: 5, hidratos: 5, grasas: 12 }] };
const macPrompt = () => `Te voy a decir (por audio, texto o foto) lo que he comido. Calcula las macros aproximadas y devuélveme SOLO este JSON, sin explicaciones, para pegarlo en mi app:

${JSON.stringify(MAC_EXAMPLE, null, 2)}

Reglas: "comida" es desayuno, comida, merienda, cena o picoteo. Gramos de proteína, hidratos y grasas de cada cosa, números redondos. Si no digo cantidades, usa una ración normal.`;
function macParse(text) {
  const t = String(text || '').replace(/```(?:json)?/gi, '').trim(), a = t.indexOf('{'), b = t.lastIndexOf('}');
  const a2 = t.indexOf('['); const useArr = a2 >= 0 && (a < 0 || a2 < a);
  let o;
  try { o = JSON.parse((useArr ? t.slice(a2, t.lastIndexOf(']') + 1) : t.slice(a, b + 1)).replace(/,\s*([}\]])/g, '$1')); } catch (e) { throw new Error('El texto no es un JSON válido. Pídele que te lo devuelva otra vez.'); }
  const list = Array.isArray(o) ? o : o.comidas || o.alimentos || o.meals || o.items || [o];
  const n = v => { const x = parseFloat(String(v ?? '').replace(',', '.')); return isFinite(x) && x >= 0 ? Math.round(x * 10) / 10 : 0; };
  const mealOf = v => { const x = normTxt(String(v || '')); return /desay/.test(x) ? 'des' : /merien/.test(x) ? 'mer' : /cena|cen/.test(x) ? 'cen' : /pic|snack|tentem/.test(x) ? 'pic' : /comid|almuer|lunch/.test(x) ? 'com' : null; };
  return list.map(e => ({ meal: mealOf(e.comida || e.momento || e.meal), name: String(e.nombre || e.name || e.alimento || 'Comida').slice(0, 50), grams: n(e.gramos ?? e.g ?? e.cantidad), p: n(e.proteina ?? e.proteinas ?? e.protein ?? e.p), c: n(e.hidratos ?? e.carbohidratos ?? e.carbs ?? e.c), g: n(e.grasas ?? e.grasa ?? e.fat), kcal: e.kcal != null || e.calorias != null ? n(e.kcal ?? e.calorias) : null }))
    .filter(e => e.p || e.c || e.g || e.kcal);
}
function quickItems(list, meal) {
  const d = fDate();
  update(s => {
    const F = s.food, day = F.days[d] = F.days[d] || { items: [], water: 0 };
    list.forEach(e => { const n = NUT0(); n.p = e.p; n.c = e.c; n.g = e.g; n.kcal = e.kcal > 0 ? Math.round(e.kcal) : kcalOf(e); day.items.push({ id: uid(), meal: e.meal || meal, fid: null, name: e.name || 'Añadido rápido', grams: e.grams || 0, qtyTxt: e.grams ? Math.round(e.grams) + ' g' : 'rápido', n, at: Date.now() }); });
  }, { reward: false });
}
/* --- Escáner: BarcodeDetector si lo hay; si no (iPhone), ZXing --- */
let scanStop = null;
function loadScript(src) { return new Promise((ok, ko) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = ko; document.head.appendChild(s); }); }
async function startScan() {
  const v = document.getElementById('f-video'), msg = t => { const m = document.getElementById('f-scanmsg'); if (m) m.textContent = t; };
  if (!v) return;
  const done = code => { stopScan(); lookupCode(code); };
  try {
    if ('BarcodeDetector' in window) {
      const det = new window.BarcodeDetector({ formats: ['ean_13', 'ean_8', 'upc_a', 'upc_e', 'code_128'] });
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
      v.srcObject = stream; await v.play(); let live = true;
      scanStop = () => { live = false; stream.getTracks().forEach(t => t.stop()); };
      const tick = async () => { if (!live) return; try { const r = await det.detect(v); if (r && r[0]) return done(r[0].rawValue); } catch (e) {} requestAnimationFrame(tick); };
      tick(); return;
    }
    if (!window.ZXing) { msg('Preparando la cámara…'); await loadScript('vendor/zxing.min.js'); }
    const hints = new Map(); hints.set(window.ZXing.DecodeHintType.POSSIBLE_FORMATS, [window.ZXing.BarcodeFormat.EAN_13, window.ZXing.BarcodeFormat.EAN_8, window.ZXing.BarcodeFormat.UPC_A, window.ZXing.BarcodeFormat.UPC_E]);
    const reader = new window.ZXing.BrowserMultiFormatReader(hints);
    scanStop = () => { try { reader.reset(); } catch (e) {} };
    msg('Apunta al código de barras del envase.');
    await reader.decodeFromConstraints({ video: { facingMode: 'environment' } }, v, (res) => { if (res) done(res.getText()); });
  } catch (e) { msg('No puedo usar la cámara. Revisa el permiso o escribe el número del código.'); }
}
function stopScan() { if (scanStop) { try { scanStop(); } catch (e) {} scanStop = null; } }
async function lookupCode(code) {
  code = String(code || '').replace(/\D/g, ''); if (code.length < 6) { toast('Ese código no parece válido'); return; }
  const meal = (ui.fsheet && ui.fsheet.meal) || mealNow(), F = food();
  const mine = Object.entries(F.foods).find(([, f]) => f.code === code);
  if (mine) { openFood(mine[0], meal); return; }
  toast('Buscando el producto…');
  try {
    const f = await offBarcode(code);
    if (f) { rememberOff(f); persist(); openFood(f.id, meal); return; }
    ui.fsheet = { type: 'create', meal, code }; render(); toast('No lo encuentro. Créalo con los datos de la etiqueta');
  } catch (e) { ui.fsheet = { type: 'create', meal, code }; render(); toast('Sin conexión: créalo con los datos de la etiqueta'); }
}
const mealNow = () => { const h = new Date().getHours(); return h < 11 ? 'des' : h < 16 ? 'com' : h < 19 ? 'mer' : h < 23 ? 'cen' : 'pic'; };
function openFood(fid, meal, editId) {
  const f = getFood(fid); if (!f) return;
  const last = (food().lastQty || {})[fid];
  const it = editId && fDay(fDate()).items.find(x => x.id === editId);
  ui.fsheet = { type: 'food', fid, meal: it ? it.meal : meal, edit: editId || null, qty: it ? (it.q ?? it.grams) : last ? last.qty : (f.por && f.por.length ? 1 : 100), u: it ? (it.u || 0) : last ? last.u : (f.por && f.por.length ? 1 : 0) };
  if (it && it.u == null) { ui.fsheet.qty = it.grams; ui.fsheet.u = 0; }
  render();
}
function recipeCapture() {
  const r = ui.fsheet && ui.fsheet.r; if (!r) return;
  const v = id => { const i = document.getElementById(id); return i ? i.value : null; };
  if (v('rc-name') != null) r.name = v('rc-name'); if (v('rc-serv') != null) r.serv = v('rc-serv'); if (v('rc-cooked') != null) r.cooked = v('rc-cooked');
  document.querySelectorAll('[data-rg]').forEach(i => { const x = r.ing[+i.dataset.rg]; if (x) { x.g = +i.value || 0; x.n = scaleNut(x.per || (getFood(x.fid) || {}).per || scaleNut(x.n, 100 / Math.max(1, x.g) * 100), x.g); } });
}
function goalCapture() { const sh = ui.fsheet; sh.pr = sh.pr || {}; document.querySelectorAll('[data-pr]').forEach(i => { sh.pr[i.dataset.pr] = i.value; }); }
function refreshFoodNut() {
  const sh = ui.fsheet; if (!sh || sh.type !== 'food') return;
  const f = getFood(sh.fid); if (!f) return;
  const u = unitsFor(f)[sh.u || 0] || { g: 1 }, grams = (+sh.qty || 0) * u.g, box = document.getElementById('f-nut');
  if (box) box.innerHTML = nutBlock(scaleNut(f.per, grams), grams);
}
function viewWeight() {
  const w = S.weight, cur = lastKg(), log = w.log;
  const hasGoal = w.start != null && w.goal != null;
  const p = hasGoal && cur != null && w.start !== w.goal ? clamp((w.start - cur) / (w.start - w.goal)) : 0;
  const pace = weightPace(log), lossDir = hasGoal ? Math.sign(w.goal - w.start) || -1 : -1;
  // Frase de resumen como la diría un amigo
  let summary = '';
  if (log.length) {
    const first = log[0], diff = (cur ?? first.kg) - first.kg;
    summary = log.length < 2 ? `Primer registro: ${fmt(first.kg)} kg el ${shortDate(first.d)}.`
      : `${Math.abs(diff) < 0.05 ? 'Estás igual que' : diff < 0 ? `Has bajado <b>${fmt(-diff)} kg</b> desde` : `Has subido <b>${fmt(diff)} kg</b> desde`} los ${fmt(first.kg)} kg del ${shortDate(first.d)}.`;
    if (w.goal != null && cur != null) {
      const left = Math.abs(cur - w.goal);
      summary += left < 0.25 ? ' <b>¡Estás en tu objetivo!</b>' : ` Te faltan <b>${fmt(left)} kg</b> para los ${fmt(w.goal)}.`;
      if (pace && left >= 0.25 && Math.sign(w.goal - cur) === Math.sign(pace)) {
        const weeks = left / Math.abs(pace);
        if (weeks < 104) summary += ` A este ritmo, hacia el ${shortDate(dayKey(dayNum(today()) + Math.round(weeks * 7)))}.`;
      }
    }
  }
  if (w.pace && w.goal != null && log.length >= 2 && cur != null) {
    const tr = weightTrend(log), now = tr[tr.length - 1].kg, should = weightPlanAt(log[log.length - 1].d), dir = Math.sign(w.goal - log[0].kg) || -1, diff = (now - should) * dir;
    summary += Math.abs(diff) < 0.3 ? ' Vas <b>justo en tu plan</b>.' : diff > 0 ? ` Vas <b>${fmt(diff)} kg por delante</b> de tu plan.` : ` Vas <b>${fmt(-diff)} kg por detrás</b> de tu plan.`;
  }
  const paceTxt = pace == null ? '–' : Math.abs(pace) < 0.05 ? 'Estable' : `${pace > 0 ? '+' : '−'}${fmt(Math.abs(pace))}`;
  const paceGood = pace != null && Math.abs(pace) >= 0.05 && Math.sign(pace) === lossDir;
  const ranges = [['1m', '1 mes'], ['3m', '3 meses'], ['all', 'Todo']];
  const rows = log.slice().reverse().map((q, i, arr) => { const prev = arr[i + 1], d = prev ? q.kg - prev.kg : null;
    return `<li><span>${shortDate(q.d)}</span><b class="num">${fmt(q.kg)} kg${q.fat != null ? ` <small class="wfat">${fmt(q.fat)}% grasa</small>` : ''}</b><small class="num ${d == null ? '' : d < 0 ? 'down' : d > 0 ? 'up' : ''}">${d == null ? '' : (d > 0 ? '+' : d < 0 ? '−' : '') + fmt(Math.abs(d))}</small>${confirmBtn('delWeight', 'w:' + q.d, '✕')}</li>`; }).join('');
  return html`<section class="panel nofold wpanel"><h3>Peso <span class="label">${log.length} ${log.length === 1 ? 'registro' : 'registros'}</span></h3>
    <div class="inrow"><input id="kg" type="number" inputmode="decimal" step="0.1" min="30" max="250" placeholder="Peso ${deDay(ui.logDay || 0)} (kg)"><button class="btn primary" data-act="logWeight">Apuntar</button></div>
    <div class="inrow wcomp"><input id="fatp" type="number" inputmode="decimal" step="0.1" min="3" max="60" placeholder="% grasa (opcional)"><input id="musp" type="number" inputmode="decimal" step="0.1" min="10" max="70" placeholder="% músculo (opcional)"></div>
    ${when(summary, `<p class="wsum">${summary}</p>`)}
    <div class="trio"><div><b class="num">${fmt(cur)}</b><span>Actual kg</span></div><div><b class="num ${paceGood ? 'good' : ''}">${paceTxt}</b><span>kg / semana</span></div><div><b class="num">${fmt(w.goal)}</b><span>Objetivo kg</span></div></div>
    ${when(hasGoal, bar(p, 'bar2') + `<p class="hint"><b class="num">${pct(p)}%</b> del camino desde los ${fmt(w.start)} kg</p>`)}
    ${when(w.goal != null && !ui.editing, `<button class="btn ghost sm wgoal-btn" data-act="wGoalEdit">${ui.wGoalEdit ? 'Cerrar objetivo' : w.pace ? `Objetivo ${fmt(w.goal)} kg · ${String(w.pace).replace('.', ',')} kg/sem · cambiar` : 'Cambiar objetivo o marcarte un ritmo'}</button>`)}
    ${when(log.length >= 2, `<div class="chips wranges">${ranges.map(([k, t]) => `<button class="chip-btn" data-act="wRange" data-k="${k}" aria-pressed="${(ui.wRange || '3m') === k}">${t}</button>`).join('')}</div>`)}
    ${viewWeightChart()}
    ${when(w.goal == null || ui.editing || ui.wGoalEdit, `<div class="wgoal"><span class="label">Tu objetivo</span><div class="inrow"><input id="goal" type="number" inputmode="decimal" step="0.5" min="30" max="250" placeholder="Peso objetivo (kg)" value="${w.goal ?? ''}"><button class="btn" data-act="setGoal">${w.goal == null ? 'Fijar' : 'Guardar'}</button></div>
      <span class="label">Ritmo que te marcas</span><div class="chips">${[0.25, 0.5, 0.75, 1].map(k => `<button class="chip-btn" data-act="wPace" data-k="${k}" aria-pressed="${w.pace === k}">${String(k).replace('.', ',')} kg/sem</button>`).join('')}<button class="chip-btn" data-act="wPace" data-k="0" aria-pressed="${!w.pace}">Sin ritmo</button></div>
      <small class="hint">Con un ritmo, la gráfica enseña tu ruta al objetivo y si vas por delante o por detrás. Lo sano suele ser entre 0,25 y 0,75 kg por semana.</small></div>`)}
    ${when(log.length, `<details class="wlog" ${ui.wlogOpen ? 'open' : ''}><summary>Ver todos los registros</summary><ul>${rows}</ul></details>`)}
    ${when(w.start == null, '<p class="hint">El primer peso que apuntes queda como peso inicial.</p>')}</section>`;
}
// ---------- Entrenar: empezar ahora, apuntar uno ya hecho y lo último que has hecho ----------
const ACTIVITIES = ['Baile', 'Correr', 'Fútbol', 'Pádel', 'Gimnasio', 'CrossFit', 'Yoga', 'Natación', 'Bici', 'Caminar', 'Boxeo', 'Escalada', 'Skate'];
const sessionSets = se => Object.values(se.ex || {}).reduce((a, b) => a + b.length, 0);
function sessionLine(se) {
  const bits = [];
  if (se.mins) bits.push(`${se.mins} min`);
  const n = sessionSets(se); if (n) bits.push(`${n} ${n === 1 ? 'serie' : 'series'}`);
  return bits.join(' · ');
}
function viewTraining() {
  const week = new Set(weekDays().map(d => d.key)), dayName = dayWord(ui.logDay || 0), trainedDay = S.train.includes(logDate());
  const recent = S.sessions.slice(-6).reverse();
  return html`<section class="panel nofold train-panel"><h3>Tus entrenos</h3>
    <div class="trio"><div><b>${S.train.length}</b><span>Total</span></div><div><b>${S.train.filter(k => week.has(k)).length}</b><span>Esta semana</span></div><div><b>${streak()}</b><span>Días de racha</span></div></div>
    ${when(recent.length, html`<div class="stack-s"><span class="label">Últimos entrenos</span><ul class="hist sess-hist">${recent.map(se => `<li><b>${esc(se.rname || 'Entreno')}</b><span>${shortDate(se.d)}${sessionLine(se) ? ' · ' + sessionLine(se) : ''}${se.note ? ' · ' + esc(se.note) : ''}${se.d >= TRAIN_CUTOFF ? ` · +${sessionXP(se)} XP` : ''}</span>${confirmBtn('deleteSession', se.id, 'Borrar')}</li>`)}</ul></div>`)}
    <button class="link-btn" data-act="toggleTrainedToday">${trainedDay ? `${dayName[0].toUpperCase() + dayName.slice(1)} ya cuenta como entrenado · quitar` : `Solo marcar ${dayName} como entrenado (eliges cuánto rato)`}</button></section>`;
}
function viewRoutineTpl() {
  const have = new Set(S.routines.map(r => r.tpl));
  const card = t => { const ex = t.ex(); return `<li><button class="tpl" data-act="addRoutineTpl" data-k="${t.key}" ${have.has(t.key) ? 'disabled' : ''}><span class="tpl-e">${t.emoji}</span><span class="txt"><b>${esc(t.name)}</b><small>${esc(t.sub)} · ${t.clase ? t.clase.plan.map(b => esc(b[0])).join(', ') : ex.map(x => esc(x.name)).join(', ')}</small></span><span class="tpl-add">${have.has(t.key) ? GLYPH.check : GLYPH.plus}</span></button></li>`; };
  const cat = ui.tplCat || 'casa', friends = sharedFromFriends();
  const tabs = [...Object.entries(ROUTINE_CATS), ['amigos', '👥 De tus amigos']].map(([k, t]) => `<button class="chip-btn" data-act="tplCat" data-k="${k}" aria-pressed="${cat === k}">${t}</button>`).join('');
  const list = cat === 'amigos'
    ? (friends.length ? `<ul class="pick-list">${friends.map(viewSharedRoutine).join('')}</ul>` : `<p class="hint">${cloud.user ? (ui.routinesCol === false ? 'Para ver las rutinas de tus amigos falta activarlo en Supabase.' : 'Aún no hay rutinas de tus amigos. Cuando creen las suyas, saldrán aquí.') : 'Entra con tu cuenta para ver las rutinas de tus amigos.'}</p>`)
    : `<ul class="pick-list">${ROUTINE_TEMPLATES.filter(t => t.cat === cat).map(card).join('')}</ul>`;
  return html`<div class="sheet-bg" data-act="closeSheet"></div><section class="sheet" role="dialog" aria-label="Añadir rutina"><div class="sheet-grip"></div>
    <div class="edit-row spread"><h3>Añadir rutina</h3><button class="btn ghost" data-act="closeSheet">Cerrar</button></div>
    <form class="adde" data-form="addRoutine"><input name="n" autocomplete="off" placeholder="Nombre (ej: Día de piernas)" required maxlength="30" aria-label="Nombre de la nueva rutina"><button class="btn primary">Crear vacía</button></form>
    <span class="label">O elige una ya hecha</span>
    <div class="chips tpl-tabs">${tabs}</div>${list}
    <p class="hint">Después puedes cambiar series, repes o quitar ejercicios desde la rutina.</p></section>`;
}
/** Rutinas que comparten los demás (solo de tus rivales si has elegido alguno). */
function sharedFromFriends() {
  return (ui.sharedRoutines || []).filter(p => !cloud.user || p.user_id !== cloud.user.id).filter(p => isRival(p.user_id))
    .flatMap(p => (p.routines || []).map((r, i) => ({ user_id: p.user_id, name: p.name, color: p.color, idx: i, routine: r })));
}
function viewSharedRoutine(f) {
  const r = f.routine, mine = S.routines.some(x => x.from === f.user_id + ':' + r.name);
  const det = x => esc(x.name) + ' ' + (x.sets || 1) + '×' + (x.kind === 'peso' || x.kind === 'reps' ? (x.repMin === x.repMax ? x.repMax : x.repMin + '-' + x.repMax) : (x.kind === 'run' ? 'km' : x.kind === 'seg' ? 's' : 'min'));
  return `<li><div class="tpl shared"><span class="tpl-e" style="background:${esc(colorHex(f.color))};color:#111;font-weight:800">${esc((f.name || '?').charAt(0).toUpperCase())}</span><span class="txt"><b>${esc(r.name)}</b><small>de ${esc(f.name)} · ${(r.ex || []).map(det).join(', ')}</small></span>
    <button class="btn sm ${mine ? '' : 'primary'}" data-act="copyRoutine" data-id="${esc(f.user_id)}" data-k="${f.idx}" ${mine ? 'disabled' : ''}>${mine ? 'La tienes' : 'Copiar'}</button></div></li>`;
}
// Marcar como entrenado de un toque (con los minutos e intensidad de la última vez)
function viewQuickTrained(done) {
  const dayName = dayWord(ui.logDay || 0);
  return done ? `<button class="btn tq-fast again" data-act="quickTrained"><span class="tq-check">＋</span><span><b>Otro entreno ${dayName}</b><small>¿Has entrenado dos veces? Apúntalo también</small></span></button>`
    : `<button class="btn tq-fast" data-act="quickTrained"><span class="tq-check">${ic('rayo')}</span><span><b>Entrenado ${dayName}</b><small>Pones el rato y listo · la XP va según el tiempo</small></span></button>`;
}
// Lo que llevas marcado ese día: cada entreno con su «cambiar» y «quitar»
function viewQuickDone(todays, done) {
  if (!done) return '';
  const quick = todays.filter(se => se.quick);
  if (!quick.length) return todays.length ? '' : '<div class="tq-done"><span>✓ Entrenado</span><button class="link-btn" data-act="toggleTrainedToday">quitar</button></div>';
  return quick.map(se => `<div class="tq-done"><span>✓ ${se.mins} min · ${esc(se.rname || 'Entreno').toLowerCase()}</span><button class="link-btn" data-act="quickEdit" data-id="${se.id}">cambiar</button><button class="link-btn" data-act="qmDel" data-id="${se.id}">quitar</button></div>`).join('');
}
// Marcar rápido: solo el rato y qué tipo de entreno (la XP sale de ahí)
const QM_TYPES = { fuerza: { label: '🏋️ Fuerza', int: 'media', hint: 'Pesas, máquinas, calistenia' }, cardio: { label: '🏃 Cardio', int: 'fuerte', hint: 'Correr, bici, comba, boxeo, HIIT' }, actividad: { label: '⚽ Actividad', int: 'media', hint: 'Partido, baile, nadar, escalar…' } };
Object.assign(QM_TYPES, { baile: { label: '💃 Baile', int: 'media', camp: 'baile' }, correr: { label: '👟 Correr', int: 'fuerte', camp: 'correr' } });
// Deportes para marcar con un toque: cada uno elige los suyos (boxeo, CrossFit, baile…)
const QM_CATALOG = {
  gym: { label: '🏋️ Gimnasio', int: 'media' }, crossfit: { label: '🔥 CrossFit', int: 'fuerte' }, boxeo: { label: '🥊 Boxeo', int: 'fuerte' },
  baile: { label: '💃 Baile', int: 'fuerte' }, correr: { label: '👟 Correr', int: 'fuerte' }, bici: { label: '🚴 Bici', int: 'media' },
  natacion: { label: '🏊 Natación', int: 'fuerte' }, futbol: { label: '⚽ Fútbol', int: 'fuerte' }, padel: { label: '🎾 Pádel', int: 'media' },
  escalada: { label: '🧗 Escalada', int: 'media' }, calistenia: { label: '🤸 Calistenia', int: 'media' }, yoga: { label: '🧘 Yoga', int: 'suave' },
  pilates: { label: '🤍 Pilates', int: 'suave' }, caminar: { label: '🚶 Caminar', int: 'suave' }, artes: { label: '🥋 Artes marciales', int: 'fuerte' },
  baloncesto: { label: '🏀 Baloncesto', int: 'fuerte' },
};
const qmAll = () => Object.assign({}, QM_TYPES, QM_CATALOG, S.qmCustom || {});
const qmShown = () => {
  const all = qmAll(), mine = (S.qmFav || []).filter(k => all[k]);
  if (mine.length) return mine.map(k => [k, all[k]]);
  return Object.entries(QM_TYPES).filter(([, v]) => !v.camp || S.campaigns.some(c => c.tpl === v.camp));
};
const qmType = q => (qmAll()[q.type] ? q.type : q.int === 'fuerte' ? 'cardio' : 'fuerza');
function viewQuickMark() {
  const q = ui.qmark, all = qmAll(); q.type = qmType(q); q.int = q.intSet || all[q.type].int;
  const combat = COMBAT_RE.test(all[q.type].label);
  const xp = Math.max(2, Math.round(Math.min(120, q.mins) * INTENSITY[q.int].xpm)) + (combat ? Math.min(12, q.rounds || 0) * ROUND_XP : 0);
  if (q.pick) {
    const fav = S.qmFav || [];
    return html`<div class="sheet-bg" data-act="qmClose"></div><section class="sheet qmark" role="dialog" aria-label="Elegir tus deportes"><div class="sheet-grip"></div>
      <div class="edit-row spread"><h3>Tus deportes</h3><button class="btn ghost" data-act="qmPick">Listo</button></div>
      <p class="hint">Elige lo que sueles hacer y te saldrá siempre para marcarlo con un toque.</p>
      <div class="chips">${Object.entries(Object.assign({}, QM_CATALOG, S.qmCustom || {})).map(([k, v]) => `<button class="chip-btn" data-act="qmFav" data-k="${k}" aria-pressed="${fav.includes(k)}">${esc(v.label)}</button>`).join('')}</div>
      <span class="label">¿Otro?</span><div class="inrow"><input id="qm-new" maxlength="24" placeholder="Ej: Muay thai, Surf…"><button class="btn" data-act="qmNew">Añadir</button></div>
      <button class="btn primary wide" data-act="qmPick">Listo</button></section>`;
  }
  return html`<div class="sheet-bg" data-act="qmClose"></div><section class="sheet qmark" role="dialog" aria-label="Marcar entreno"><div class="sheet-grip"></div>
    <div class="edit-row spread"><h3>Entreno ${deDay(ui.logDay || 0)}</h3><button class="btn ghost" data-act="qmClose">Cerrar</button></div>
    <span class="label">¿Cuánto rato?</span><div class="chips">${[...new Set([30, 45, 60, 90, 120, q.mins])].sort((a, b) => a - b).map(m => `<button class="chip-btn" data-act="qmMins" data-k="${m}" aria-pressed="${q.mins === m}">${m < 60 ? m + ' min' : String(m / 60).replace('.', ',') + ' h'}</button>`).join('')}</div>
    <span class="label">¿Qué has hecho?</span><div class="chips">${qmShown().map(([k, v]) => `<button class="chip-btn" data-act="qmType" data-k="${k}" aria-pressed="${q.type === k}">${esc(v.label)}</button>`).join('')}<button class="chip-btn ghost" data-act="qmPick">${(S.qmFav || []).length ? '✏️ Cambiar' : '✏️ Elegir los míos'}</button></div>
    ${combat ? `<span class="label">🥊 Rounds de sparring (opcional)</span><div class="stp rounds"><button class="stp-b" data-act="qmRounds" data-d="-1" aria-label="Menos rounds">−</button><b class="num">${q.rounds || 0}</b><span class="stp-u">rounds</span><button class="stp-b" data-act="qmRounds" data-d="1" aria-label="Más rounds">+</button></div>` : ''}
    <button class="btn primary wide" data-act="qmSave">Marcar · +${xp} XP</button>
</section>`;
}
function viewStartPicker() {
  return html`<div class="sheet-bg" data-act="closeSheet"></div><section class="sheet" role="dialog" aria-label="Entrenar ahora"><div class="sheet-grip"></div>
    <div class="edit-row spread"><h3>¿Qué vas a entrenar?</h3><button class="btn ghost" data-act="closeSheet">Cerrar</button></div>
    <ul class="pick-list"><li><button class="tpl free" data-act="startFree"><span class="tpl-e">＋</span><span class="txt"><b>Entreno libre</b><small>Sin rutina: vas añadiendo ejercicios sobre la marcha</small></span></button></li></ul>
    ${S.routines.filter(r => !r.other).length ? `<ul class="pick-list">${S.routines.filter(r => !r.other).map(r => `<li><button class="tpl" data-act="startSession" data-id="${r.id}"><span class="tpl-e">${GLYPH.play}</span><span class="txt"><b>${esc(r.name)}</b><small>${r.clase ? `Clase · apuntas el tiempo (~${claseDefault(r)} min)` : `${r.exercises.length} ejercicios`}</small></span></button></li>`).join('')}</ul>` : ''}
    <p class="hint">Para baile, partidos o cualquier actividad por tiempo, mejor «Apuntar uno hecho» cuando acabes.</p></section>`;
}
// Apuntar un entreno ya hecho
const qKinds = { reps: 'Series y repes', peso: 'Con peso', min: 'Minutos', seg: 'Segundos', run: 'Distancia' };
function qRows(x, rows, key) {
  return rows.map((st, i) => {
    const inp = (f, ph, w) => `<input class="qi ${w || ''}" inputmode="decimal" data-qk="${key}" data-i="${i}" data-f="${f}" value="${esc(st[f] ?? '')}" placeholder="${ph}" aria-label="${ph} serie ${i + 1}">`;
    const k = x.kind;
    const f = k === 'peso' ? inp('kg', 'kg') + '<span>×</span>' + inp('r', 'repes') : k === 'reps' ? inp('r', 'repes') + inp('kg', '+kg', 'sm') : k === 'run' ? inp('km', 'km') + inp('t', 'min') : inp('t', k === 'seg' ? 'seg' : 'min');
    return `<div class="qrow"><span class="qn">${i + 1}</span>${f}</div>`;
  }).join('');
}
const qInt = q => q.int || guessIntensity(q.mode === 'activity' ? q.activity : ((S.routines.find(x => x.id === q.routine) || {}).name || ''), q.mode === 'activity' ? q.extra.map(e => e.name) : ((S.routines.find(x => x.id === q.routine) || {}).exercises || []).map(x => x.name));
function qEstimate(q) {
  const mins = parseInt(q.mins, 10) || 0;
  if (!mins) return 'Pon los minutos para saber cuánta XP te dará (si no, se calcula por las series).';
  const rounds = Math.min(12, q.rounds || 0);
  return `≈ +${Math.max(2, Math.round(Math.min(120, mins) * INTENSITY[qInt(q)].xpm)) + rounds * ROUND_XP} XP por ${Math.min(120, mins)} min${rounds ? ` y ${rounds} ${rounds === 1 ? 'round' : 'rounds'} de sparring` : ''}.`;
}

// ---------- Pegar el entreno como texto (JSON) ----------
// Para quien prefiere dictárselo a Claude o ChatGPT: copia las instrucciones, le manda un audio y pega lo que le devuelva.
const PASTE_EXAMPLE = {
  fecha: 'hoy', actividad: 'Gimnasio', minutos: 60, intensidad: 'media', nota: '',
  ejercicios: [
    { nombre: 'Press banca', series: [{ repes: 10, kg: 60 }, { repes: 8, kg: 65 }] },
    { nombre: 'Dominadas', series: 3, repes: 8 },
    { nombre: 'Plancha', series: [{ segundos: 45 }, { segundos: 40 }] },
    { nombre: 'Correr', series: [{ km: 5, minutos: 28 }] },
  ],
};
const pastePrompt = () => `Te voy a contar (por audio o texto) el entreno que he hecho. Devuélveme SOLO este JSON relleno, sin explicaciones, para pegarlo en mi app:

${JSON.stringify(PASTE_EXAMPLE, null, 2)}

Reglas:
- fecha: "hoy", "ayer" o AAAA-MM-DD.
- actividad: ${S.routines.filter(r => !r.other).length ? `el nombre de mi rutina si es una de estas (${S.routines.filter(r => !r.other).map(r => r.name).join(', ')}); si no, ` : ''}lo que he hecho (Gimnasio, Boxeo, Correr...).
- intensidad: "suave", "media" o "fuerte".
- En cada serie usa solo lo que toque: repes y kg (si hay peso), segundos, minutos o km.
- Si todas las series son iguales puedes poner "series": 3, "repes": 10, "kg": 60.
- Lo que no te diga, déjalo fuera.`;
function parsePasted(text) {
  let t = String(text || '').trim().replace(/^```(?:json)?/i, '').replace(/```$/, '').trim();
  const a = t.indexOf('{'), b = t.lastIndexOf('}');
  if (a < 0 || b < a) throw new Error('No encuentro el JSON. Pega todo lo que va entre { y }.');
  let o;
  try { o = JSON.parse(t.slice(a, b + 1).replace(/,\s*([}\]])/g, '$1')); } catch (e) { throw new Error('El texto no es un JSON válido. Pídele que te lo devuelva otra vez, solo el JSON.'); }
  const pick = (obj, ...keys) => { for (const k of keys) if (obj && obj[k] !== undefined && obj[k] !== '') return obj[k]; return undefined; };
  const n = v => { const x = parseFloat(String(v ?? '').replace(',', '.')); return isFinite(x) ? x : undefined; };
  const exs = (pick(o, 'ejercicios', 'exercises') || []).map(e => {
    if (typeof e === 'string') return { nombre: e, series: [] };
    const name = String(pick(e, 'nombre', 'name', 'ejercicio') || '').trim();
    let sets = pick(e, 'series', 'sets');
    const base = { r: n(pick(e, 'repes', 'reps', 'repeticiones')), kg: n(pick(e, 'kg', 'peso', 'weight')), seg: n(pick(e, 'segundos', 'seg', 'seconds')), min: n(pick(e, 'minutos', 'min', 'minutes')), km: n(pick(e, 'km', 'distancia')) };
    if (typeof sets === 'number' || typeof sets === 'string') sets = Array.from({ length: Math.max(1, Math.min(20, parseInt(sets, 10) || 1)) }, () => ({}));
    if (!Array.isArray(sets) || !sets.length) sets = [{}];
    sets = sets.map(st => typeof st === 'number' ? { r: st } : {
      r: n(pick(st, 'repes', 'reps', 'repeticiones')) ?? base.r, kg: n(pick(st, 'kg', 'peso', 'weight')) ?? base.kg,
      seg: n(pick(st, 'segundos', 'seg', 'seconds')) ?? base.seg, min: n(pick(st, 'minutos', 'min', 'minutes')) ?? base.min, km: n(pick(st, 'km', 'distancia')) ?? base.km,
    });
    return { name, sets };
  }).filter(e => e.name);
  return { fecha: pick(o, 'fecha', 'date', 'dia'), actividad: String(pick(o, 'actividad', 'rutina', 'activity') || '').trim(), mins: n(pick(o, 'minutos', 'duracion', 'minutes', 'tiempo')),
    int: String(pick(o, 'intensidad', 'intensity') || '').toLowerCase(), nota: String(pick(o, 'nota', 'notas', 'note') || '').trim(), rounds: n(pick(o, 'rounds', 'asaltos')), exs };
}
function pastedKind(sets, known) {
  if (known) return known.kind;
  if (sets.some(s => s.km)) return 'run';
  if (sets.some(s => s.seg) && !sets.some(s => s.r)) return 'seg';
  if (sets.some(s => s.min) && !sets.some(s => s.r)) return 'min';
  if (sets.some(s => s.kg) && sets.every(s => s.kg)) return 'peso';
  return 'reps';
}
function pastedRow(kind, s) {
  const v = x => x === undefined ? '' : String(x);
  if (kind === 'peso') return { kg: v(s.kg), r: v(s.r) };
  if (kind === 'reps') return { r: v(s.r), kg: v(s.kg) };
  if (kind === 'run') return { km: v(s.km), t: v(s.min) };
  if (kind === 'seg') return { t: v(s.seg ?? (s.min ? s.min * 60 : undefined)) };
  return { t: v(s.min ?? (s.seg ? Math.round(s.seg / 6) / 10 : undefined)) };
}
function fillFromPaste(q, p) {
  // día
  if (p.fecha) {
    const f = normTxt(String(p.fecha)); let back = null;
    if (/hoy|today/.test(f)) back = 0; else if (/anteayer/.test(f)) back = 2; else if (/ayer|yesterday/.test(f)) back = 1;
    else if (/^\d{4}-\d{2}-\d{2}$/.test(f)) { const d0 = new Date(dateKey(new Date()) + 'T12:00'), d1 = new Date(f + 'T12:00'); back = Math.round((d0 - d1) / 864e5); }
    if (back !== null && dayOptions().includes(back)) q.day = back;
  }
  const r = p.actividad && S.routines.find(x => !x.other && normTxt(x.name) === normTxt(p.actividad));
  if (r) {
    Object.assign(q, { mode: 'routine', routine: r.id, skip: {}, ex: {}, extra: [] });
    r.exercises.forEach(x => { q.skip[x.id] = true; q.ex[x.id] = nextSession(x).rows; });
    if (r.clase) q.int = r.clase.int;
  } else {
    Object.assign(q, { mode: 'activity', routine: null, activity: p.actividad || q.activity || 'Gimnasio', skip: {}, ex: {}, extra: [] });
  }
  if (p.mins) q.mins = String(Math.round(p.mins));
  if (p.nota) q.note = p.nota.slice(0, 60);
  if (p.rounds) q.rounds = Math.max(0, Math.min(12, Math.round(p.rounds)));
  const ik = { suave: 'suave', ligera: 'suave', baja: 'suave', media: 'media', moderada: 'media', normal: 'media', fuerte: 'fuerte', alta: 'fuerte', dura: 'fuerte', intensa: 'fuerte' }[normTxt(p.int)];
  if (ik) q.int = ik;
  const all = S.routines.flatMap(x => x.exercises);
  p.exs.forEach(e => {
    const inR = r && r.exercises.find(x => normTxt(x.name) === normTxt(e.name));
    const known = inR || all.find(x => normTxt(x.name) === normTxt(e.name));
    const kind = pastedKind(e.sets, known);
    const rows = e.sets.map(s => pastedRow(kind, s));
    if (inR) { q.skip[inR.id] = false; q.ex[inR.id] = rows; return; }
    q.extra.push({ name: known ? known.name : e.name.slice(0, 40), kind }); q.ex['n' + (q.extra.length - 1)] = rows;
  });
  // si un ejercicio de la rutina no aparece en lo pegado, se queda como «No lo hice»
}
function viewQuickLog() {
  const q = ui.qlog, r = S.routines.find(x => x.id === q.routine), isAct = q.mode === 'activity';
  const exBlock = (x, key, removable) => {
    const rows = q.ex[key] || [], off = q.skip[key];
    return html`<div class="qex ${off ? 'off' : ''}"><div class="qex-h">${exArt(x.name, 'sm')}<b>${esc(x.name)}</b><small>${qKinds[x.kind] || ''}</small>
      ${removable ? `<button class="btn ghost sm" data-act="qRemove" data-k="${key}">Quitar</button>` : `<button class="btn ghost sm" data-act="qSkip" data-k="${key}">${off ? 'Lo hice' : 'No lo hice'}</button>`}</div>
      ${off ? '' : `<div class="qrows">${qRows(x, rows, key)}</div><div class="edit-row"><button class="btn ghost sm" data-act="qSet" data-k="${key}" data-d="1">+ Serie</button>${rows.length > 1 ? `<button class="btn ghost sm" data-act="qSet" data-k="${key}" data-d="-1">− Serie</button>` : ''}</div>`}</div>`;
  };
  const extras = q.extra.map((e, i) => exBlock(e, 'n' + i, true)).join('');
  const add = q.adding ? html`<div class="qadd"><input id="qa-name" list="qa-list" placeholder="Ejercicio (ej: Giros, Flexiones…)" maxlength="40"><datalist id="qa-list">${COMMON_EXERCISES.map(n => `<option value="${esc(n)}">`).join('')}</datalist>
      <div class="chips">${Object.entries(qKinds).map(([k, t]) => `<button class="chip-btn" data-act="qKind" data-k="${k}" aria-pressed="${q.addKind === k}">${t}</button>`).join('')}</div>
      <label class="fld inline"><span>Series</span><input id="qa-sets" type="number" inputmode="numeric" min="1" max="20" value="3"></label>
      <div class="edit-row"><button class="btn primary" data-act="qAddEx">Añadir</button><button class="btn ghost" data-act="qAdding">Cancelar</button></div></div>`
    : `<button class="btn wide" data-act="qAdding">+ Añadir ejercicio${isAct ? ' (opcional)' : ''}</button>`;
  return html`<div class="sheet-bg" data-act="closeSheet"></div><section class="sheet qlog" role="dialog" aria-label="Apuntar entreno"><div class="sheet-grip"></div>
    <div class="edit-row spread"><h3>Apuntar entreno</h3><button class="btn ghost" data-act="closeSheet">Cerrar</button></div>
    ${q.paste ? html`<div class="qsec qpaste"><span class="label">📋 Pegar el entreno</span>
      <ol class="hint qp-steps"><li>Copia las instrucciones y pégaselas a Claude o ChatGPT.</li><li>Cuéntale el entreno, con un audio vale.</li><li>Pega aquí lo que te devuelva.</li></ol>
      <button class="btn wide" data-act="qPastePrompt">Copiar instrucciones</button>
      <textarea id="qp-text" rows="6" placeholder='{ "actividad": "Gimnasio", "minutos": 60, "ejercicios": [ … ] }'></textarea>
      <div class="edit-row"><button class="btn primary" data-act="qPasteFill">Rellenar</button><button class="btn ghost" data-act="qPaste">Cancelar</button></div></div>`
    : `<button class="btn ghost wide qpaste-open" data-act="qPaste">📋 Pegar el entreno como texto (desde Claude o ChatGPT)</button>`}
    <div class="qsec"><span class="label">¿Cuándo?</span><div class="day-switch">${dayOptions().map(i => `<button data-act="qDay" data-k="${i}" aria-selected="${q.day === i}">${dayChip(i)}</button>`).join('')}</div></div>
    <div class="qsec"><span class="label">¿Qué has hecho?</span><div class="chips">
      <button class="chip-btn" data-act="qMode" data-k="activity" aria-pressed="${isAct}">🏃 Una actividad (baile, correr, partido…)</button>
      ${S.routines.map(x => `<button class="chip-btn" data-act="qRoutine" data-id="${x.id}" aria-pressed="${!isAct && q.routine === x.id}">${esc(x.name)}</button>`).join('')}</div></div>
    ${isAct ? html`<div class="qsec"><label class="fld"><span>Actividad</span><input data-q="activity" list="act-list" value="${esc(q.activity)}" placeholder="Ej: Baile" maxlength="30"></label><datalist id="act-list">${ACTIVITIES.map(a => `<option value="${a}">`).join('')}</datalist>
        <div class="chips">${ACTIVITIES.slice(0, 6).map(a => `<button class="chip-btn" data-act="qAct" data-k="${a}" aria-pressed="${q.activity === a}">${a}</button>`).join('')}</div></div>` : ''}
    <div class="qsec"><span class="label">Intensidad</span><div class="chips">${Object.entries(INTENSITY).map(([k, v]) => `<button class="chip-btn" data-act="qInt" data-k="${k}" aria-pressed="${qInt(q) === k}" title="${v.hint}">${v.label}</button>`).join('')}</div>
      <small class="hint">${INTENSITY[qInt(q)].hint}. ${qEstimate(q)}</small></div>
    <div class="qsec two"><label class="fld"><span>Duración (min)</span><div class="stp"><button class="stp-b" data-act="qMins" data-d="-5" aria-label="Menos minutos">−</button><input data-q="mins" inputmode="numeric" value="${esc(q.mins)}" placeholder="0" aria-label="Minutos"><span class="stp-u">min</span><button class="stp-b" data-act="qMins" data-d="5" aria-label="Más minutos">+</button></div></label>
      <label class="fld"><span>${isAct && /baile/i.test(q.activity) ? 'Coreografía' : 'Nota (opcional)'}</span><input data-q="note" value="${esc(q.note)}" maxlength="60" placeholder="${isAct && /baile/i.test(q.activity) ? 'Ej: coreo de Rosalía' : 'Ej: me he notado fuerte'}"></label></div>
    ${COMBAT_RE.test(isAct ? q.activity || '' : r ? r.name + ' ' + (r.clase ? r.clase.act : '') : '') ? `<div class="qsec"><span class="label">🥊 Rounds de sparring</span><div class="stp rounds"><button class="stp-b" data-act="qRounds" data-d="-1" aria-label="Menos rounds">−</button><b class="num">${q.rounds || 0}</b><span class="stp-u">${(q.rounds || 0) === 1 ? 'round' : 'rounds'}</span><button class="stp-b" data-act="qRounds" data-d="1" aria-label="Más rounds">+</button></div>
      <small class="hint">Cada round de sparring o combate es esfuerzo máximo: suma +${ROUND_XP} XP aparte de los minutos. Los minutos son los de toda la sesión, con el físico incluido.</small></div>` : ''}
    ${!isAct && r && r.clase ? `<div class="qsec"><span class="label">Una clase suele ser así (aprox.)</span><ul class="clase-plan">${r.clase.plan.map(b => `<li><span>${esc(b[0])}</span><b class="num">~${b[1]} min</b></li>`).join('')}</ul><small class="hint">Cada clase es distinta: con poner cuánto has estado basta.</small></div>`
      : `<div class="qsec"><span class="label">${isAct ? 'Ejercicios y series' : 'Ejercicios de ' + esc(r ? r.name : '')}</span>
      ${!isAct && r ? r.exercises.map(x => exBlock(x, x.id, false)).join('') : ''}${extras}${add}</div>`}
    <button class="btn primary wide" data-act="qSave">Guardar entreno</button>
    <p class="hint">Lo que dejes vacío no se guarda. Los ejercicios nuevos se quedan en «Otros ejercicios» para que veas cómo mejoras.</p></section>`;
}
// Formulario de ejercicio: crear o editar, con campos según el tipo
const KIND_FIELDS = { peso: ['sets', 'reps', 'start', 'step'], reps: ['sets', 'reps'], seg: ['sets'], min: ['sets'], run: [] };
const KIND_SHORT = { peso: 'Peso', reps: 'Repes', seg: 'Segundos', min: 'Minutos', run: 'Carrera' };
const KIND_HELP = {
  peso: 'Kilos y repes. Cuando hagas todas las series al máximo de repes, te dirá que subas peso.',
  reps: 'Repes, con o sin peso. En cada serie puedes apuntar kilos extra (mochila, mancuerna) o dejarlo vacío. Te pedirá una repe más cada vez.',
  seg: 'Para aguantar tiempo, como la plancha. Te pondrá un objetivo un poco por encima de tu mejor marca.',
  min: 'Para rondas largas, como la comba. Te pondrá un objetivo un poco por encima de tu mejor marca.',
  run: 'Distancia y tiempo. Para ir a más kilómetros o a mejor ritmo.',
};
// Ilustraciones de ejercicios (assets/ex/<clave>_0 y _1: posición de inicio y de final, se alternan como una animación).
// Hechas en ComfyUI a partir de las fotos de free-exercise-db (dominio público), con el mismo muñeco en todas.
const EX_ART = {"abdominales":"crunches","chin-ups":"chin-up","curl de biceps":"barbell-curl","curl martillo":"hammer-curls","dominadas":"pullups","dominadas australianas":"inverted-row","remo invertido":"inverted-row","elevaciones laterales":"side-lateral-raise","elevacion de gemelos":"standing-calf-raises","elevacion de piernas":"flat-bench-lying-leg-raise","elevacion de piernas colgado":"hanging-leg-raise","extension de triceps":"standing-dumbbell-triceps-extension","flexiones":"pushups","flexiones diamante":"diamond-push-up","flexiones en pino":"handstand-push-ups","flexiones inclinadas":"incline-push-up","flexiones pseudo planche":"pseudo-planche-push-up","fondos en banco":"bench-dips","fondos en silla":"chair-dips","fondos en paralelas":"dips-triceps-version","hip thrust":"barbell-hip-thrust","jalon al pecho":"wide-grip-lat-pulldown","mountain climbers":"mountain-climbers","muscle-up":"muscle-up","peso muerto":"barbell-deadlift","peso muerto rumano":"romanian-deadlift","pino contra la pared":"wall-handstand","pino libre":"handstand","plancha":"plank","plancha lateral":"side-bridge","prensa de piernas":"leg-press","press banca":"barbell-bench-press-medium-grip","press inclinado":"barbell-incline-bench-press-medium-grip","press militar":"standing-military-press","puente de gluteo":"barbell-glute-bridge","puente de gluteo a una pierna":"single-leg-glute-bridge","remo con barra":"bent-over-barbell-row","remo con mancuerna":"one-arm-dumbbell-row","saltar a la comba":"rope-jumping","sentadilla":"barbell-squat","sentadillas":"bodyweight-squat","sentadillas sin peso":"bodyweight-squat","sentadilla bulgara":"split-squat-with-dumbbells","zancadas":"bodyweight-walking-lunge","zancadas con salto":"split-jump","colgarse de la barra":"dead-hang","pistol squat":"kettlebell-pistol-squat","burpees":"burpees","jumping jacks":"jumping-jacks","l-sit":"l-sit","dragon flag":"dragon-flag","front lever":"front-lever","back lever":"back-lever","planche lean":"planche-lean","hollow hold":"hollow-hold","pike push-ups":"pike-push-up","flexiones arqueras":"archer-push-up","pistol squat asistida":"pistol-squat-assisted","muscle-up negativas":"muscle-up-negative","dragon flag negativas":"dragon-flag-negative"};
function exArtKey(name) {
  const n = normTxt(name || '').trim();
  if (EX_ART[n]) return EX_ART[n];
  // nombres parecidos (ej: "Press banca con mancuernas", "Sentadilla goblet"): la clave más larga que aparezca en el nombre
  const k = Object.keys(EX_ART).filter(k => n.includes(k)).sort((a, b) => b.length - a.length)[0];
  return k ? EX_ART[k] : null;
}
const EX_MUSCLES = {"barbell-curl":"Bíceps","hammer-curls":"Bíceps y antebrazo","standing-military-press":"Hombros y tríceps","standing-dumbbell-triceps-extension":"Tríceps","standing-calf-raises":"Gemelos","side-lateral-raise":"Hombros","bodyweight-squat":"Cuádriceps y glúteos","barbell-squat":"Cuádriceps y glúteos","freehand-jump-squat":"Piernas y glúteos","kettlebell-pistol-squat":"Cuádriceps y glúteos","bodyweight-walking-lunge":"Cuádriceps y glúteos","split-jump":"Cuádriceps y glúteos","split-squat-with-dumbbells":"Cuádriceps y glúteos","barbell-deadlift":"Glúteos, isquios y lumbar","romanian-deadlift":"Isquiotibiales y glúteos","bent-over-barbell-row":"Espalda y bíceps","crunches":"Abdomen","flat-bench-lying-leg-raise":"Abdomen","barbell-hip-thrust":"Glúteos","barbell-glute-bridge":"Glúteos e isquios","single-leg-glute-bridge":"Glúteos e isquios","pushups":"Pecho, tríceps y hombros","incline-push-up":"Pecho y tríceps","plank":"Abdomen y core","mountain-climbers":"Abdomen y piernas","side-bridge":"Oblicuos y core","barbell-bench-press-medium-grip":"Pecho y tríceps","barbell-incline-bench-press-medium-grip":"Pecho alto y hombros","one-arm-dumbbell-row":"Espalda y bíceps","bench-dips":"Tríceps","pullups":"Espalda y bíceps","hanging-leg-raise":"Abdomen","muscle-up":"Espalda, pecho y tríceps","inverted-row":"Espalda y bíceps","dips-triceps-version":"Tríceps y pecho","handstand-push-ups":"Hombros y tríceps","wide-grip-lat-pulldown":"Espalda y bíceps","leg-press":"Cuádriceps y glúteos","rope-jumping":"Gemelos y cardio","jumping-jacks":"Cuerpo entero y cardio","burpees":"Cuerpo entero","l-sit":"Abdomen y tríceps","dragon-flag":"Abdomen","front-lever":"Espalda y abdomen","back-lever":"Espalda y pecho","planche-lean":"Hombros","pseudo-planche-push-up":"Hombros y pecho","hollow-hold":"Abdomen","pike-push-up":"Hombros y tríceps","handstand":"Hombros y equilibrio","diamond-push-up":"Tríceps y pecho","archer-push-up":"Pecho y tríceps (un brazo cada vez)","chin-up":"Bíceps y espalda","dead-hang":"Agarre y espalda","chair-dips":"Tríceps","pistol-squat-assisted":"Cuádriceps y glúteos","muscle-up-negative":"Espalda, pecho y tríceps (bajando lento)","dragon-flag-negative":"Abdomen (bajando lento)","wall-handstand":"Hombros"};
const EX_STILL = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
const exArt = (name, cls = '') => { const k = exArtKey(name); return k ? `<button class="ex-art ${cls}" data-act="exZoom" data-n="${esc(name)}" aria-label="Ver cómo se hace ${esc(name)}"><img src="assets/ex/${k}${EX_STILL ? '_1' : ''}.webp" alt=""></button>` : ''; };
function viewExZoom() {
  const k = exArtKey(ui.exZoom); if (!k) return '';
  const mus = EX_MUSCLES[k];
  return html`<div class="sheet-bg" data-act="exZoomClose"></div><section class="sheet ex-zoom" role="dialog" aria-label="Cómo se hace ${esc(ui.exZoom)}"><div class="sheet-grip"></div>
    <div class="edit-row spread"><h3>${esc(ui.exZoom)}</h3><button class="btn ghost" data-act="exZoomClose">Cerrar</button></div>
    <div class="ex-art big"><img src="assets/ex/${k}${EX_STILL ? '_1' : ''}.webp" alt="Cómo se hace ${esc(ui.exZoom)}"></div>
    ${mus ? `<p class="ex-mus"><span class="dot"></span>Trabaja: <b>${esc(mus)}</b></p>` : ''}
    <div class="ex-steps"><figure><img src="assets/ex/${k}_0.webp" alt=""><figcaption>1 · Empiezas así</figcaption></figure><figure><img src="assets/ex/${k}_1.webp" alt=""><figcaption>2 · Y llegas a esto</figcaption></figure></div></section>`;
}
const COMMON_EXERCISES = ['Flexiones', 'Flexiones diamante', 'Flexiones inclinadas', 'Dominadas', 'Dominadas australianas', 'Fondos en paralelas', 'Fondos en silla', 'Sentadillas sin peso', 'Sentadilla búlgara', 'Zancadas', 'Puente de glúteo', 'Elevación de gemelos', 'Plancha', 'Plancha lateral', 'Abdominales', 'Elevación de piernas', 'Mountain climbers', 'Burpees', 'Jumping jacks', 'Saltar a la comba', 'Correr', 'Bici', 'Sentadilla', 'Peso muerto', 'Peso muerto rumano', 'Press banca', 'Press inclinado', 'Press militar', 'Remo con barra', 'Remo con mancuerna', 'Jalón al pecho', 'Curl de bíceps', 'Curl martillo', 'Extensión de tríceps', 'Elevaciones laterales', 'Prensa de piernas', 'Hip thrust', 'Baile', 'Yoga', 'Pilates', 'Estiramientos', 'Natación', 'Caminar', 'Pádel', 'Fútbol', 'Baloncesto', 'Escalada', 'Patinar', 'Boxeo', 'Giros', 'Saltos', 'Footwork', 'Aislamientos', 'Ondas', 'Freezes', 'Pasadas de coreografía', 'Cardio de baile', 'Estiramientos de baile', 'Pike push-ups', 'Flexiones arqueras', 'Flexiones pseudo planche', 'Chin-ups', 'Remo invertido', 'Elevación de piernas colgado', 'Colgarse de la barra', 'Hollow hold', 'L-sit', 'Pistol squat', 'Pistol squat asistida', 'Dragon flag', 'Dragon flag negativas', 'Muscle-up', 'Muscle-up negativas', 'Front lever tuck', 'Back lever tuck', 'Pino contra la pared', 'Pino libre (intentos)', 'Flexiones en pino', 'Planche lean', 'Fondos en banco', 'Zancadas con salto', 'Puente de glúteo a una pierna'];

function viewExerciseForm(r, x, inSession) {
  const kind = x ? x.kind : 'reps';
  const field = (name, label, value, min, max, step = 1) =>
    `<label class="fld"><span>${label}</span><input name="${name}" type="number" inputmode="decimal" min="${min}" max="${max}" step="${step}" value="${value}"></label>`;
  const group = (key, inner) => `<div class="fgroup" data-needs="${key}" ${KIND_FIELDS[kind].includes(key) ? '' : 'hidden'}>${inner}</div>`;
  const hasHistory = x && S.sessions.some(s => s.ex[x.id]);
  return html`<form class="exform" data-form="saveExercise" data-r="${r.id}" ${x ? `data-x="${x.id}"` : ''} ${inSession ? 'data-session="1"' : ''}>
    <b>${x ? 'Editar ejercicio' : 'Nuevo ejercicio'}</b>
    <label class="fld wide"><span>Nombre</span><input name="n" list="ex-list" autocomplete="off" placeholder="Ej: Dominadas" maxlength="50" required value="${x ? esc(x.name) : ''}"></label>
    <div class="fld wide"><span>Tipo</span><div class="seg" role="radiogroup" aria-label="Tipo de ejercicio">${Object.keys(KIND_SHORT).map(k =>
      `<label><input type="radio" name="k" value="${k}" ${k === kind ? 'checked' : ''}><span>${KIND_SHORT[k]}</span></label>`)}</div></div>
    <p class="hint kind-help">${KIND_HELP[kind]}</p>
    <div class="fgrid">
      ${group('sets', field('s', 'Series', x ? x.sets : 3, 1, 10))}
      ${group('reps', field('a', 'Repes mín', x && x.repMin ? x.repMin : 8, 1, 100) + field('b', 'Repes máx', x && x.repMax ? x.repMax : 12, 1, 100))}
      ${group('start', field('kg0', 'Peso con el que empiezas (kg)', x && x.startKg ? x.startKg : '', 0, 500, 0.5))}
      ${group('step', field('st', 'Cuánto subir cada vez (kg)', x ? x.step : 2.5, 0.5, 20, 0.5))}
    </div>
    ${group('step', '<p class="hint">«Cuánto subir» es el salto de peso cuando ya te sale fácil: normalmente 2,5 kg, o 1 kg en mancuernas pequeñas.</p>')}
    ${when(hasHistory, '<p class="hint">Tu historial y tus récords se mantienen aunque cambies el ejercicio.</p>')}
    <div class="edit-row"><button class="btn primary">${x ? 'Guardar' : 'Añadir'}</button><button type="button" class="btn ghost" data-act="closeExerciseForm">Cancelar</button>
      ${when(x && !inSession, confirmBtn('deleteExercise', x ? x.id : '', 'Borrar ejercicio', `type="button" data-r="${r.id}"`))}</div>
  </form>`;
}
const formOpenFor = (routineId, exId = null) => ui.exForm && ui.exForm.routine === routineId && ui.exForm.id === exId;

function viewRoutines() {
  const lastOf = r => { const se = [...S.sessions].reverse().find(x => x.routine === r.id); return se ? shortDate(se.d) : null; };
  const rows = S.routines.map(r => html`<li><button class="rt-row" data-act="openRoutine" data-id="${r.id}"><span class="txt"><b>${esc(r.name)}</b><small>${r.clase ? `Clase · ~${claseDefault(r)} min` : `${r.exercises.length} ${r.exercises.length === 1 ? 'ejercicio' : 'ejercicios'}`}${lastOf(r) ? ' · última vez ' + lastOf(r) : ''}</small></span><span class="go">${GLYPH.chev}</span></button></li>`).join('');
  const CLASS_WORDS = /baile|bailar|danza|heels|jazz|salsa|bachata|zumba|ballet|hip ?hop|contempor|yoga|pilates|spinning|boxeo|kick|muay|clase|crossfit|aquagym|nataci/i;
  const cand = S.routines.find(r => !r.clase && !r.other && CLASS_WORDS.test(r.name) && !(S.claseNo || []).includes(r.id));
  const hint = cand ? `<div class="clase-hint"><span>¿<b>${esc(cand.name)}</b> es una clase? Conviértela y al apuntarla solo pondrás el tiempo, sin ejercicios.</span><span class="edit-row"><button class="btn dark sm" data-act="toClase" data-id="${cand.id}">Convertir</button><button class="btn ghost sm" data-act="claseNo" data-id="${cand.id}">No</button></span></div>` : '';
  return html`<section class="panel"><h3>Rutinas <span class="label">+${XP.record} XP por récord</span></h3>${hint}
    ${S.routines.length ? `<ul class="rt-list">${rows}</ul>` : '<p class="hint">No tienes rutinas todavía.</p>'}
    <button class="btn wide" data-act="openRoutineTpl">+ Añadir rutina</button>
    ${when(cloud.user, `<button class="link-btn" data-act="toggleShareRoutines">${S.shareRoutines === false ? 'Tus rutinas son privadas · compartirlas con tus amigos' : 'Tus amigos pueden ver y copiar tus rutinas · hacerlas privadas'}</button>`)}</section>`;
}
/** Pantalla de una rutina: ver qué toca hoy, empezar, apuntarla hecha o editarla. */
function viewRoutinePage(r) {
  if (r.clase) return viewClasePage(r);
  const editing = ui.editing, body = S.campaigns.find(c => c.tracker === 'body');
  const back = `<button class="back-btn" data-act="open" data-id="${body ? body.id : 'home'}">${GLYPH.prev} ${body ? esc(body.name) : 'Inicio'}</button>`;
  const last = [...S.sessions].reverse().find(x => x.routine === r.id);
  const items = r.exercises.map((x, i) => {
    if (editing && formOpenFor(r.id, x.id) && !ui.exForm.inSession) return `<li class="formli">${viewExerciseForm(r, x, false)}</li>`;
    const st = exerciseStats(x.id), next = nextSession(x), today = next.rows.map(row => parseSet(x.kind, row)).filter(Boolean).map(setText);
    const toca = !today.length ? `${x.sets || 1} ${x.sets === 1 ? 'serie' : 'series'} · primera vez, elige tú` : today.every(t => t === today[0]) ? `${today.length} × ${today[0]}` : today.join(' · ');
    return html`<li class="rx-card ${editing ? 'editing' : ''}"><div class="rx-h">${exArt(x.name, 'sm')}<b>${esc(x.name)}</b><small>${scheme(x)}</small>
        ${editing ? `<span class="rx-tools"><button class="icon-b" data-act="moveExercise" data-r="${r.id}" data-id="${x.id}" data-d="-1" ${i === 0 ? 'disabled' : ''} aria-label="Subir">↑</button><button class="icon-b" data-act="moveExercise" data-r="${r.id}" data-id="${x.id}" data-d="1" ${i === r.exercises.length - 1 ? 'disabled' : ''} aria-label="Bajar">↓</button><button class="btn sm" data-act="editExercise" data-r="${r.id}" data-id="${x.id}">Editar</button></span>` : ''}</div>
      ${editing ? '' : html`<div class="rx-b"><span class="rx-toca"><span class="label">Hoy toca</span>${esc(toca)}</span>${st.best ? `<button class="pr" data-act="openStats" data-id="${x.id}">${GLYPH.chart}${esc(setText(st.best))}</button>` : ''}</div>
      <small class="hint">${esc(next.tip)}</small>`}</li>`;
  }).join('');
  return html`${back}<section class="rt-hero" ${heroStyle()}><span class="label">Rutina</span>
      ${editing ? `<form class="inrow" data-form="renameRoutine" data-id="${r.id}"><input name="rn" value="${esc(r.name)}" maxlength="30" autocomplete="off" aria-label="Nombre de la rutina"><button class="btn">Guardar</button></form>` : `<h2>${esc(r.name)}</h2>`}
      <p>${r.exercises.length} ${r.exercises.length === 1 ? 'ejercicio' : 'ejercicios'} · ${r.exercises.reduce((a, x) => a + (x.sets || 1), 0)} series${last ? ' · última vez ' + shortDate(last.d) : ' · aún no la has hecho'}</p>
      ${editing ? '' : `<div class="train-cta"><button class="btn on-color" data-act="startSession" data-id="${r.id}">${GLYPH.play} Empezar</button><button class="btn dark" data-act="openLog" data-id="${r.id}">✏️ Apuntar hecha</button></div>`}</section>
    <section class="panel nofold"><h3>Ejercicios <button class="btn ${editing ? 'primary' : ''} sm" data-act="toggleEditing">${editing ? 'Listo' : 'Editar'}</button></h3>
      ${r.exercises.length ? `<ul class="rx-list">${items}</ul>` : '<p class="hint">Sin ejercicios todavía. Dale a Editar para añadirlos.</p>'}
      ${editing ? (formOpenFor(r.id) && !ui.exForm.inSession ? viewExerciseForm(r, null, false) : `<button class="btn add-ex" data-act="newExercise" data-r="${r.id}">+ Ejercicio</button>`) : ''}
      ${editing ? `<div class="danger-zone">${confirmBtn('deleteRoutine', r.id, 'Borrar esta rutina')}<small class="hint">Tu historial de entrenos no se borra.</small></div>` : ''}</section>`;
}
/** Rutina tipo clase (boxeo…): un plan orientativo y un botón para apuntar el tiempo. */
function viewClasePage(r) {
  const editing = ui.editing, body = S.campaigns.find(c => c.tracker === 'body');
  const back = `<button class="back-btn" data-act="open" data-id="${body ? body.id : 'home'}">${GLYPH.prev} ${body ? esc(body.name) : 'Inicio'}</button>`;
  const ses = S.sessions.filter(x => x.routine === r.id), last = ses[ses.length - 1];
  const month = ses.filter(x => x.d.slice(0, 7) === today().slice(0, 7));
  const plan = r.clase.plan.map((b, i) => editing
    ? `<li><form class="inrow" data-form="claseBlock" data-id="${r.id}" data-k="${i}"><input name="bn" value="${esc(b[0])}" maxlength="30" aria-label="Bloque"><input name="bm" value="${b[1]}" inputmode="numeric" maxlength="3" class="mins" aria-label="Minutos"><button class="btn sm">Guardar</button><button type="button" class="icon-b" data-act="claseDel" data-id="${r.id}" data-k="${i}" aria-label="Quitar bloque">✕</button></form></li>`
    : `<li><span>${esc(b[0])}</span><b class="num">~${b[1]} min</b></li>`).join('');
  return html`${back}<section class="rt-hero" ${heroStyle()}><span class="label">Clase</span>
      ${editing ? `<form class="inrow" data-form="renameRoutine" data-id="${r.id}"><input name="rn" value="${esc(r.name)}" maxlength="30" autocomplete="off" aria-label="Nombre"><button class="btn">Guardar</button></form>` : `<h2>${esc(r.name)}</h2>`}
      <p>${ses.length ? `${ses.length} ${ses.length === 1 ? 'clase' : 'clases'} · ${month.reduce((a, x) => a + (x.mins || 0), 0)} min este mes · última ${shortDate(last.d)}` : 'Aún no has apuntado ninguna'}</p>
      ${editing ? '' : `<div class="train-cta"><button class="btn on-color" data-act="openLog" data-id="${r.id}">✏️ Apuntar clase</button></div>`}</section>
    <section class="panel nofold"><h3>Así suele ser <button class="btn ${editing ? 'primary' : ''} sm" data-act="toggleEditing">${editing ? 'Listo' : 'Editar'}</button></h3>
      <ul class="clase-plan">${plan}</ul>
      ${editing ? `<button class="btn add-ex" data-act="claseAdd" data-id="${r.id}">+ Bloque</button><div class="danger-zone">${confirmBtn('deleteRoutine', r.id, 'Borrar esta rutina')}<small class="hint">Tu historial no se borra.</small></div>`
        : '<p class="hint">Es orientativo: cada clase es distinta. Al apuntarla solo pones cuánto has estado.</p>'}</section>`;
}
function setInput(x, i, field, value, placeholder, label, mode = 'decimal') {
  return `<input inputmode="${mode}" data-x="${x}" data-i="${i}" data-f="${field}" value="${esc(value ?? '')}" placeholder="${placeholder}" aria-label="${label}">`;
}
// ---------- Progreso de un ejercicio: gráfica y sesiones ----------
const METRIC = {
  peso: { label: 'Kilos máximos', unit: 'kg', of: sets => Math.max(...sets.map(st => +st.kg || 0)) },
  reps: { label: 'Repes máximas en una serie', unit: 'repes', of: sets => Math.max(...sets.map(st => +st.r || 0)) },
  seg: { label: 'Mejor tiempo', unit: 's', of: sets => Math.max(...sets.map(st => +st.t || 0)) },
  min: { label: 'Mejor tiempo', unit: 'min', of: sets => Math.max(...sets.map(st => +st.t || 0)) },
  run: { label: 'Distancia', unit: 'km', of: sets => Math.max(...sets.map(st => +st.km || 0)) },
};
const findExercise = id => { for (const r of S.routines) { const x = r.exercises.find(e => e.id === id); if (x) return x; } return null; };
function viewChart(points, unit) {
  if (points.length < 2) return `<div class="chart-empty">${points.length ? 'Con una sesión más ya verás la línea.' : 'Aún no hay sesiones de este ejercicio.'}</div>`;
  const W = 320, H = 150, P = 14, vals = points.map(p => p.v), lo = Math.min(...vals), hi = Math.max(...vals), span = hi - lo || 1;
  const xy = points.map((p, i) => [P + i * (W - 2 * P) / (points.length - 1), H - P - (p.v - lo) / span * (H - 2 * P - 16)]);
  const line = xy.map((q, i) => `${i ? 'L' : 'M'}${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join(' ');
  let best = -Infinity;
  const dots = xy.map((q, i) => { const pr = points[i].v > best; best = Math.max(best, points[i].v); return `<circle cx="${q[0].toFixed(1)}" cy="${q[1].toFixed(1)}" r="${pr && i ? 5 : 3.5}" class="${pr && i ? 'pr' : ''}"/>`; }).join('');
  const last = xy[xy.length - 1];
  return html`<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Evolución de ${fmt(points[0].v)} a ${fmt(points[points.length - 1].v)} ${unit}">
    <defs><linearGradient id="cg" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="var(--accent)" stop-opacity=".55"/><stop offset="1" stop-color="var(--accent)" stop-opacity="0"/></linearGradient></defs>
    <line x1="${P}" x2="${W - P}" y1="${H - P}" y2="${H - P}" class="axis"/>
    <path d="${line} L${last[0].toFixed(1)} ${H - P} L${P} ${H - P} Z" fill="url(#cg)"/>
    <path d="${line}" class="ln"/>${dots}
    <text x="${P}" y="12" class="lbl">${fmt(hi)} ${unit}</text><text x="${P}" y="${H - P - 4}" class="lbl">${fmt(lo)}</text>
    <text x="${last[0].toFixed(1)}" y="${Math.max(12, last[1] - 10).toFixed(1)}" text-anchor="end" class="val">${fmt(points[points.length - 1].v)}</text></svg>`;
}
function viewExerciseStats() {
  const x = findExercise(ui.exStats);
  if (!x) return '';
  const M = METRIC[x.kind] || METRIC.reps, list = S.sessions.filter(se => se.ex[x.id] && se.ex[x.id].length);
  const points = list.map(se => ({ d: se.d, v: M.of(se.ex[x.id]) }));
  const st = exerciseStats(x.id), first = points[0], last = points[points.length - 1];
  const diff = first && last ? last.v - first.v : 0;
  const volume = x.kind === 'peso' ? list.reduce((a, se) => a + se.ex[x.id].reduce((b, set) => b + (+set.kg || 0) * (+set.r || 0), 0), 0) : 0;
  const day = d => new Date(d + 'T12:00').toLocaleDateString('es-ES', { day: 'numeric', month: 'short' });
  return html`<div class="sheet-bg" data-act="closeStats"></div><section class="sheet" role="dialog" aria-label="Progreso de ${esc(x.name)}">
    <div class="sheet-grip"></div>
    <div class="edit-row spread"><div><span class="label">${M.label}</span><h3>${esc(x.name)}</h3></div><button class="btn ghost" data-act="closeStats">Cerrar</button></div>
    ${viewChart(points, M.unit)}
    <div class="trio"><div class="stat"><b class="num">${st.best ? esc(setText(st.best)) : '–'}</b><small>Récord</small></div>
      <div class="stat"><b class="num ${diff > 0 ? 'up' : ''}">${first ? (diff > 0 ? '+' : '') + fmt(diff) + ' ' + M.unit : '–'}</b><small>Desde el principio</small></div>
      <div class="stat"><b class="num">${x.kind === 'peso' && volume ? fmt(volume) + ' kg' : list.length}</b><small>${x.kind === 'peso' && volume ? 'Kilos movidos' : 'Sesiones'}</small></div></div>
    ${list.length ? html`<h4>Últimas sesiones</h4><ul class="exhist">${list.slice(-8).reverse().map(se => `<li><span>${day(se.d)}</span><b>${esc(se.ex[x.id].map(setText).join(' · '))}</b></li>`)}</ul>` : ''}</section>`;
}

// ---------- Modo entrenamiento: un ejercicio cada vez, series con botones grandes, descanso y cronómetro ----------
const STEP = { r: 1, kg: 2.5, km: 0.5, t: 5 };
const mmss = sec => { sec = Math.max(0, Math.round(sec)); return `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`; };
function freePush(x) {
  const d = ui.draft; d.list = d.list || [];
  if (!d.list.includes(x.id)) { d.list.push(x.id); d.ex[x.id] = nextSession(x).rows; }
  d.cur = d.list.indexOf(x.id); ui.freeAdd = null; saveDraft(); render();
  const c = document.querySelector('.ws-card'); if (c) c.scrollIntoView({ block: 'start', behavior: 'smooth' });
}
// Entreno libre: sin rutina, vas añadiendo ejercicios de tu lista (se guardan en «Otros ejercicios»)
const FREE = 'free';
const sessionRoutine = () => ui.draft.routine === FREE
  ? { id: FREE, name: 'Entreno libre', free: true, exercises: (ui.draft.list || []).map(findExercise).filter(Boolean) }
  : S.routines.find(x => x.id === ui.draft.routine);
/** Todos tus ejercicios (de cualquier rutina), sin repetir nombres; los más usados primero. */
function myExercises() {
  const seen = new Map(), uses = {};
  S.sessions.forEach(se => Object.keys(se.ex || {}).forEach(id => { uses[id] = (uses[id] || 0) + 1; }));
  S.routines.forEach(r => r.exercises.forEach(x => {
    const k = x.name.toLowerCase(), prev = seen.get(k);
    if (!prev || (uses[x.id] || 0) > (uses[prev.id] || 0)) seen.set(k, x);
  }));
  return [...seen.values()].sort((a, b) => (uses[b.id] || 0) - (uses[a.id] || 0) || a.name.localeCompare(b.name));
}
/** Tipo que se le supone a un ejercicio nuevo por su nombre. */
function guessKind(name) {
  const n = name.toLowerCase();
  if (/correr|carrera|running/.test(n)) return 'run';
  if (/plancha|hold|l-sit|lever|pino|colgarse|planche|isom/.test(n)) return 'seg';
  if (/bici|caminar|nataci|baile|yoga|pilates|comba|cardio|el[ií]ptica|remo erg|estiramiento|p[aá]del|f[uú]tbol|baloncesto|escalada|patinar|boxeo/.test(n)) return 'min';
  if (/flexion|dominada|fondos|sin peso|burpee|abdominal|mountain|jumping|chin-up|muscle-up|pistol|dragon|hollow|australian|elevaci[oó]n de piernas|zancadas con salto|puente de gl[uú]teo a una/.test(n)) return 'reps';
  return 'peso';
}
function viewFreeAdd() {
  const fa = ui.freeAdd, inList = new Set(ui.draft.list || []), mine = myExercises(), mineNames = new Set(mine.map(x => x.name.toLowerCase()));
  const last = x => { const st = exerciseStats(x.id); return st.last ? 'Última vez: ' + st.last.sets.map(setText).join(', ') : KIND_SHORT[x.kind] || ''; };
  const item = (name, sub, attrs, tag) => `<li data-n="${esc(name.toLowerCase())}"><button class="fa-it" ${attrs}><span class="txt"><b>${esc(name)}</b><small>${esc(sub)}</small></span>${tag || ''}</button></li>`;
  const list = mine.filter(x => !inList.has(x.id)).map(x => item(x.name, last(x), `data-act="freeAdd" data-id="${x.id}"`, '<em class="fa-tag">tuyo</em>'))
    .concat(COMMON_EXERCISES.filter(n => !mineNames.has(n.toLowerCase())).map(n => item(n, KIND_SHORT[fa.kind === 'auto' ? guessKind(n) : fa.kind], `data-act="freeAddNew" data-k="${esc(n)}"`))).join('');
  const filter = "var q=this.value.trim().toLowerCase();this.closest('.fa').querySelectorAll('.fa-list li').forEach(function(li){li.hidden=q&&li.dataset.n.indexOf(q)<0});var c=this.closest('.fa').querySelector('.fa-new');c.hidden=!q;c.querySelector('b').textContent=this.value.trim()";
  return html`<div class="fa panel"><div class="edit-row spread"><h3>Añadir ejercicio</h3><button class="btn ghost" data-act="freeAddToggle">Cerrar</button></div>
    <input id="fa-q" type="search" placeholder="Buscar ejercicio" autocomplete="off" maxlength="40" oninput="${filter}" aria-label="Buscar ejercicio">
    <div class="chips"><span class="label">Tipo si es nuevo</span>${[['auto', 'Automático'], ...Object.entries(KIND_SHORT)].map(([k, t]) => `<button class="chip-btn" data-act="freeKind" data-k="${k}" aria-pressed="${fa.kind === k}">${t}</button>`).join('')}</div>
    <button class="btn primary fa-new" data-act="freeAddNew" hidden>+ Crear «<b></b>»</button>
    <ul class="fa-list">${list}</ul></div>`;
}
function stepper(x, i, field, value, unit, label, step) {
  return `<div class="stp"><button class="stp-b" data-act="wsStep" data-x="${x}" data-i="${i}" data-f="${field}" data-d="-${step}" aria-label="Menos ${label}">−</button>
    ${setInput(x, i, field, value, '0', label, field === 'r' ? 'numeric' : 'decimal')}<span class="stp-u">${unit}</span>
    <button class="stp-b" data-act="wsStep" data-x="${x}" data-i="${i}" data-f="${field}" data-d="${step}" aria-label="Más ${label}">+</button></div>`;
}
function viewSetRow(x, s, i, best) {
  const k = x.kind, parsed = parseSet(k, s), pr = s.done && parsed && best != null && setScore(parsed) > best + 0.001;
  const sw = ui.draft.sw && ui.draft.sw.x === x.id && ui.draft.sw.i === i;
  let fields;
  if (k === 'peso') fields = stepper(x.id, i, 'kg', s.kg, 'kg', `kilos serie ${i + 1}`, x.step || STEP.kg) + stepper(x.id, i, 'r', s.r, 'repes', `repes serie ${i + 1}`, 1);
  else if (k === 'reps') fields = stepper(x.id, i, 'r', s.r, 'repes', `repes serie ${i + 1}`, 1) + `<label class="extra-kg">+ ${setInput(x.id, i, 'kg', s.kg, '0', `kilos extra serie ${i + 1}`)} kg extra</label>`;
  else if (k === 'run') fields = stepper(x.id, i, 'km', s.km, 'km', 'kilómetros', STEP.km) + stepper(x.id, i, 't', s.t, 'min', 'minutos', 1);
  else fields = stepper(x.id, i, 't', s.t, k === 'seg' ? 's' : 'min', `tiempo serie ${i + 1}`, k === 'seg' ? 5 : 0.5)
    + `<button class="sw ${sw ? 'on' : ''}" data-act="wsWatch" data-x="${x.id}" data-i="${i}">${sw ? GLYPH.stop : GLYPH.play}<span data-sw="${x.id}-${i}">${sw ? mmss((Date.now() - ui.draft.sw.start) / 1000) : 'Cronómetro'}</span></button>`;
  return `<div class="wset ${s.done ? 'done' : ''} ${pr ? 'pr' : ''}" data-pk="s-${x.id}-${i}"><span class="wset-n">${i + 1}</span><div class="wset-f">${fields}</div>
    <button class="wset-ok check" data-act="wsDone" data-x="${x.id}" data-i="${i}" aria-pressed="${!!s.done}" aria-label="Serie ${i + 1} hecha">${GLYPH.check}</button>${pr ? '<em class="pr-badge">¡Récord!</em>' : ''}</div>`;
}
function sessionCounts() {
  const r = sessionRoutine(); let total = 0, done = 0;
  r.exercises.forEach(x => (ui.draft.ex[x.id] || []).forEach(s => { total++; if (s.done) done++; }));
  return { total, done };
}
function viewSession() {
  const d = ui.draft, r = sessionRoutine(), xs = r.exercises;
  if (!d.started) d.started = Date.now();
  d.cur = Math.min(d.cur || 0, Math.max(0, xs.length - 1));
  const { total, done } = sessionCounts(), x = xs[d.cur];
  const allDone = ex => { const rows = d.ex[ex.id] || []; return rows.length && rows.every(s => s.done); };
  const tabs = xs.map((e, i) => `<button class="ws-tab ${i === d.cur ? 'on' : ''} ${allDone(e) ? 'ok' : ''}" data-act="wsGo" data-k="${i}">${allDone(e) ? GLYPH.check : `<span>${i + 1}</span>`}${esc(e.name)}</button>`).join('');
  let card = `<p class="hint">${r.free ? 'Añade el primer ejercicio que vayas a hacer. Se guardan en tu lista para la próxima vez.' : 'Esta rutina no tiene ejercicios. Añade uno abajo.'}</p>`;
  if (x) {
    const st = exerciseStats(x.id), next = nextSession(x), rows = d.ex[x.id] || (d.ex[x.id] = []);
    const best = st.best ? setScore(st.best) : null;
    card = html`<div class="ws-card"><div class="ws-h"><span class="label">Ejercicio ${d.cur + 1} de ${xs.length}</span><h3>${esc(x.name)}</h3>${exArt(x.name, 'ws')}
        <small>${scheme(x)}${st.last ? ' · la última vez: ' + esc(st.last.sets.map(setText).join(', ')) : ''}</small>${when(st.last, `<button class="link-btn" data-act="openStats" data-id="${x.id}">${GLYPH.chart} Ver progreso</button>`)}</div>
      <div class="ws-tips"><span class="sug ${next.levelUp ? '' : 'keep'}">${esc(next.tip)}</span>${st.best ? `<span class="best">${ic('trofeo')} Récord: ${esc(setText(st.best))}</span>` : ''}</div>
      <div class="wsets">${rows.map((row, i) => viewSetRow(x, row, i, best))}</div>
      <div class="edit-row"><button class="btn" data-act="addSet" data-x="${x.id}">+ Serie</button>${when(rows.length > 1, `<button class="btn ghost" data-act="removeSet" data-x="${x.id}">− Serie</button>`)}</div>
      <div class="ws-nav"><button class="btn" data-act="wsGo" data-k="${d.cur - 1}" ${d.cur === 0 ? 'disabled' : ''}>${GLYPH.prev}</button>
        ${d.cur < xs.length - 1 ? `<button class="btn ${allDone(x) ? 'primary' : ''} grow" data-act="wsGo" data-k="${d.cur + 1}">Siguiente: ${esc(xs[d.cur + 1].name)} ${GLYPH.next}</button>` : `<button class="btn primary grow" data-act="saveSession">Terminar entreno</button>`}</div></div>`;
  }
  const rest = d.rest && d.rest.until > Date.now() ? d.rest : null;
  return html`<section class="ws">
    <div class="ws-top" ${heroStyle()}><div class="ws-row"><div><span class="label">${ui.logDay ? `Apuntando para ${dayWord(ui.logDay)}` : 'Entrenando'}</span><b>${esc(r.name)}</b></div>
      <div class="ws-clock num" data-clock="${d.started}">${mmss((Date.now() - d.started) / 1000)}</div></div>
      <div class="ws-prog"><div class="xpbar"><i style="width:${total ? done / total * 100 : 0}%"></i></div><span class="num">${done}/${total} series</span></div></div>
    <div class="ws-tabs">${tabs}</div>
    ${card}
    ${r.free ? (ui.freeAdd ? viewFreeAdd() : `<button class="btn add-ex ${xs.length ? '' : 'primary'}" data-act="freeAddToggle">+ Añadir ejercicio</button>${when(x && !(d.ex[x.id] || []).some(s => s.done), `<button class="btn ghost" data-act="freeRemove" data-x="${x ? x.id : ''}">Quitar ${x ? esc(x.name) : ''} de este entreno</button>`)}`)
      : formOpenFor(r.id) && ui.exForm.inSession ? `<div class="panel">${viewExerciseForm(r, null, true)}</div>` : '<button class="btn add-ex" data-act="newExercise" data-r="' + r.id + '" data-session="1">+ Añadir ejercicio a esta sesión</button>'}
    <div class="ws-end"><button class="btn primary wide" data-act="saveSession">Terminar y guardar</button>
      <button class="btn ghost" data-act="discardSession">${ui.armed === 'session' ? '¿Seguro? Toca otra vez para descartar' : 'Descartar entreno'}</button>
      <p class="hint">Marca cada serie con ✓ al hacerla y empieza el descanso. Lo que dejes vacío no se guarda. ${r.free ? 'Los ejercicios nuevos se quedan guardados en «Otros ejercicios», con su historial.' : 'Los ejercicios que añadas se quedan en la rutina.'}</p></div>
    <div class="rest ${rest ? 'on' : ''}" role="timer" aria-live="off"><span class="label">Descanso</span><b class="num" data-rest>${rest ? mmss((rest.until - Date.now()) / 1000) : ''}</b>
      <button class="rest-b" data-act="wsRest" data-d="-15">−15</button><button class="rest-b" data-act="wsRest" data-d="15">+15</button><button class="rest-b skip" data-act="wsRest" data-d="0">Saltar</button>
      <i class="rest-bar" data-restbar style="width:${rest ? (rest.until - Date.now()) / 1000 / rest.total * 100 : 0}%"></i></div></section>`;
}
// Reloj de la sesión, descanso y cronómetro: se actualizan solos sin repintar la pantalla
setInterval(() => {
  const d = ui.draft; if (!d) return;
  document.querySelectorAll('[data-clock]').forEach(e => { e.textContent = mmss((Date.now() - +e.dataset.clock) / 1000); });
  if (d.sw) { const e = document.querySelector(`[data-sw="${d.sw.x}-${d.sw.i}"]`); if (e) e.textContent = mmss((Date.now() - d.sw.start) / 1000); }
  const bar = document.querySelector('.rest');
  if (d.rest && bar) {
    const left = (d.rest.until - Date.now()) / 1000;
    if (left <= 0) {
      d.rest = null; saveDraft(); bar.classList.remove('on');
      try { navigator.vibrate && navigator.vibrate([200, 100, 200]); } catch (e) { /* sin vibración */ }
      beep(); toast('¡Descanso terminado! A por la siguiente');
    } else { bar.querySelector('[data-rest]').textContent = mmss(left); bar.querySelector('[data-restbar]').style.width = `${left / d.rest.total * 100}%`; }
  }
}, 250);
let audioCtx = null;
function beep() {
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    [0, 0.18].forEach(t => { const o = audioCtx.createOscillator(), g = audioCtx.createGain(); o.frequency.value = 880; o.connect(g); g.connect(audioCtx.destination);
      g.gain.setValueAtTime(0.0001, audioCtx.currentTime + t); g.gain.exponentialRampToValueAtTime(0.25, audioCtx.currentTime + t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + t + 0.15);
      o.start(audioCtx.currentTime + t); o.stop(audioCtx.currentTime + t + 0.16); });
  } catch (e) { /* sin sonido */ }
}
function showWorkoutSummary(sum) {
  const el = document.createElement('div');
  el.className = 'lvlup ws-sum';
  el.innerHTML = html`<div><span class="pill">${GLYPH.star}Entreno completado</span><h2>${esc(sum.name)}</h2>
    <div class="sum-grid"><div><b class="num">${mmss(sum.secs)}</b><small>duración</small></div><div><b class="num">${sum.sets}</b><small>series</small></div>
      <div><b class="num">${sum.volume ? fmt(sum.volume) : '–'}</b><small>kg movidos</small></div><div><b class="num">+${sum.xp}</b><small>XP</small></div></div>
    ${sum.records ? `<p class="sum-pr">${ic('trofeo')} ${sum.records === 1 ? '1 récord nuevo' : sum.records + ' récords nuevos'}</p>` : ''}
    <button class="btn dark wide" data-close>¡Genial!</button></div>`;
  el.addEventListener('click', e => { if (e.target === el || e.target.closest('[data-close]')) el.remove(); });
  document.body.appendChild(el);
}
const sessionOpen = () => !!ui.draft && (ui.draft.routine === FREE || S.routines.some(r => r.id === ui.draft.routine));

// --- Mapa de niveles
function viewMission(c, l, m) {
  const done = isDone(m), p = progress(m);
  let control = '', detail = '', title = esc(m.name);
  if (m.type === 'count') {
    title += ` (${m.target})`;
    control = `<div class="counter"><button data-act="decrement" aria-label="Restar">−</button><span class="num">${m.count}/${m.target}</span><button data-act="increment" aria-label="Sumar">+</button></div>`;
    detail = bar(p, 'mbar');
  } else if (m.type === 'auto') {
    control = '<span class="auto">auto</span>';
    if (COUNTERS[m.auto]) { title += `: ${autoGoal(m)}`; detail = `<small class="num">${Math.min(autoDone(m), autoGoal(m))}/${autoGoal(m)}</small>` + bar(p, 'mbar') + (m.linked ? `<small class="m-link">Se suma solo al apuntar un entreno de ${m.auto === 'dance' ? 'baile' : 'correr'}</small>` : ''); }
    else if (m.auto === 'wloss' || m.auto === 'wreach') detail = `<small class="num">${pct(p)}%</small>` + bar(p, 'mbar');
    else if (m.auto === 'save') { const c2 = campOfMission(m); detail = c2 && c2.bank && c2.bank.goal ? `<small class="num">${euros(Math.min(bankTotal(c2), c2.bank.goal * (m.pct || 1)))} de ${euros(c2.bank.goal * (m.pct || 1))}</small>` + bar(p, 'mbar') : '<small class="m-link">Pon el objetivo en la hucha</small>'; }
    else if (m.auto === 'savegoal') detail = '<small class="m-link">Se marca sola al poner el objetivo en la hucha</small>';
  }
  const box = !m.type || m.type === 'check'
    ? `<button class="check" data-act="toggleMission" aria-pressed="${done}" aria-label="Marcar ${esc(m.name)}">${GLYPH.check}</button>`
    : `<span class="check" aria-hidden="true">${GLYPH.check}</span>`;
  const doneDate = done && m.doneAt && m.type !== 'auto' ? `<small>${new Date(m.doneAt).toLocaleDateString('es-ES', { day: 'numeric', month: 'short' })}</small>` : '';
  return html`<li class="m ${done ? 'done' : ''}" data-c="${c.id}" data-l="${l.id}" data-m="${m.id}">${box}
    <div class="txt"><span>${title}</span>${detail}${doneDate}</div>
    ${ui.editing ? confirmBtn('deleteMission', m.id, 'Quitar') : control}<span class="xp">${m.linked ? 'entreno' : m.type === 'count' ? `+${unitXP(m)} c/u` : `+${m.xp}`}</span></li>`;
}
function viewLevel(c, l, i, current, forceOpen = false) {
  const p = levelProgress(l), done = l.missions.length && p >= 1, state = done ? 'done' : i === current ? 'current' : 'upcoming';
  const key = c.id + l.id, open = forceOpen || (ui.open[key] ?? state === 'current');
  const left = l.missions.filter(m => !isDone(m)).length, xp = l.missions.reduce((a, m) => a + missionMaxXP(m), 0);
  const status = !l.missions.length ? 'Sin misiones' : `${done ? 'Superado' : (state === 'current' ? 'En curso · ' : '') + left + ' por hacer'} · ${xp} XP`;
  return html`<div class="lv-card ${state}" data-open="${open ? 1 : 0}" ${state === 'current' ? `style="--cbg:${colorVar(c)}"` : ''}>
    <button class="lv-h" ${forceOpen ? 'tabindex="-1"' : `data-act="toggleLevel" data-k="${key}" aria-expanded="${open}"`}><span class="lv-n">${done ? GLYPH.star : i + 1}</span><div class="t"><b>${esc(l.name)}</b><small>${status}</small></div>${forceOpen ? '' : `<span class="chev">${GLYPH.chev}</span>`}</button>
    ${when(open, html`<ul class="missions">${l.missions.map(m => viewMission(c, l, m))}</ul>
      ${when(ui.editing, html`<form class="addm" data-form="addMission" data-c="${c.id}" data-l="${l.id}"><input name="n" placeholder="Nueva misión" maxlength="80" required>
        <input name="t" type="number" min="1" max="999" placeholder="Veces" title="Déjalo vacío si es de una sola vez">
        <select name="x" aria-label="Esfuerzo">${Object.entries(EFFORT).map(([k, e]) => `<option value="${k}" ${k === 'normal' ? 'selected' : ''}>${e.label}</option>`).join('')}</select>
        <button class="btn">Añadir</button><small class="hint addm-hint">La XP va por esfuerzo para que sea justo para todos. Si pones «Veces», suma un poco por cada vez (máx. ${COUNT_XP_MAX}).</small>${when(c.levels.length > 1, confirmBtn('deleteLevel', l.id, 'Borrar nivel', `data-c="${c.id}" type="button"`))}</form>`)}`)}</div>`;
}
function viewMap(c) {
  const current = currentLevelIndex(c);
  const head = html`<div class="edit-row spread"><h2 class="sec-t">Niveles</h2>${when(ui.editing, '<button class="btn" data-act="addLevel">+ Nivel</button>')}</div>`;
  // Editando: la lista de siempre, que es más cómoda para añadir y borrar
  if (ui.editing) return html`<section class="stack">${head}<div class="map">${c.levels.map((l, i) => viewLevel(c, l, i, current))}</div></section>`;
  // Jugando: un camino con un nodo por nivel, tu personaje en el que vas y el jefe al final
  const n = c.levels.length, ROW = 104, X = [50, 76, 50, 24], sel = Math.min((ui.mapSel || {})[c.id] ?? current, n - 1);
  const pts = c.levels.map((_, i) => [X[i % 4], i * ROW + ROW / 2]);
  const seg = (a, b) => `M${a[0]} ${a[1]} C${a[0]} ${a[1] + ROW / 2} ${b[0]} ${b[1] - ROW / 2} ${b[0]} ${b[1]}`;
  const all = pts.slice(1).map((p, i) => seg(pts[i], p)).join(' ');
  const walked = pts.slice(1, current + 1).map((p, i) => seg(pts[i], p)).join(' ');
  const b = boss(c), m = mood();
  const nodes = c.levels.map((l, i) => {
    const p = levelProgress(l), done = l.missions.length && p >= 1, state = done ? 'done' : i === current ? 'current' : i < current ? 'done' : 'upcoming';
    const isBoss = b && b.level === l, side = X[i % 4] > 50 ? 'left' : 'right';
    const face = isBoss && !done ? `<img class="node-boss ${b.hp === 0 ? 'weak' : ''}" src="${bossArt(c).img}" alt="${esc(bossArt(c).name)}" onerror="if(this.dataset.f){this.onerror=null;this.src='${IMG.boss}';this.classList.add('pix')}else{this.dataset.f=1;this.src='${bossArt(c).base}'}">` : done ? GLYPH.star : i + 1;
    const ring = state === 'current' && l.missions.length ? `<svg class="node-ring" viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="16" pathLength="100" stroke-dasharray="${Math.round(p * 100)} 100"/></svg>` : '';
    return html`<div class="node-wrap" style="left:${X[i % 4]}%;top:${i * ROW + ROW / 2}px">
      <button class="node ${state} ${i === sel ? 'sel' : ''} ${isBoss ? 'is-boss' : ''}" data-act="pickLevel" data-k="${i}" aria-pressed="${i === sel}" aria-label="Nivel ${i + 1}: ${esc(l.name)}" ${state === 'current' ? `style="--node:${colorVar(c)}"` : ''}>${ring}<span>${face}</span></button>
      <span class="node-name ${side}">${esc(l.name)}</span>
      ${when(i === current && !(b && b.defeated), `<div class="node-me ${side === 'left' ? 'right' : 'left'} mood-${m.kind} ${S.avatarUrl ? 'ill' : ''}" aria-hidden="true">${S.avatarUrl ? illImg(S.avatarUrl, Character.image(S.look, { items: wearing(), mood: m.kind }), '', wearing()) : `<img src="${Character.image(S.look, { items: wearing(), mood: m.kind })}" alt="">`}</div>`)}</div>`;
  });
  return html`<section class="stack">${head}
    <div class="path" style="height:${n * ROW}px;--cc:${colorVar(c)}"><div class="path-bg" style="background-image:url(assets/map/${bossKey(c) || 'x'}.webp),url(assets/map/pradera.webp)"></div>
      <svg class="path-line" viewBox="0 0 100 ${n * ROW}" preserveAspectRatio="none" aria-hidden="true"><path class="todo" d="${all}"/>${when(walked, `<path class="walked" d="${walked}"/>`)}</svg>
      ${nodes}</div>
    <div class="map">${viewLevel(c, c.levels[sel], sel, current, true)}</div></section>`;
}
// Cada campaña tiene su jefe (criaturas pintadas generadas en ComfyUI)
const BOSS_ART = {
  carnet: ['carnet', 'El Diablillo del Volante'], fisico: ['fisico', 'El Ogro Vago'], ahorro: ['ahorro', 'El Sapo Tacaño'], examen: ['tachon', 'El Tachón Rojo'],
  leer: ['libro', 'El Búho Sabihondo'], movil: ['movil', 'El Fantasma de la Pantalla'], baile: ['baile', 'El Espíritu Llama'], correr: ['correr', 'El Espíritu del Viento'],
  idioma: ['idioma', 'El Charlatán'], casa: ['casero', 'El Gólem del Alquiler'], clientes: ['bandeja', 'El Dragón del Ya Te Diré'],
  proyecto: ['procrastina', 'La Procrastinación'], dormir: ['insomnio', 'El Insomnio'], musica: ['desafinado', 'El Desafinado'], crear: ['hoja', 'La Hoja en Blanco'],
  orden: ['desorden', 'El Monstruo del Desorden'], dieta: ['antojo', 'El Antojo'], calma: ['estres', 'La Nube del Estrés'], viaje: ['maleta', 'La Maleta Glotona'], skate: ['skate', 'El Trasgo'], fumar: ['humo', 'El Diablo de Humo'], cocina: ['cocina', 'El Fueguito'],
};
// Campañas hechas a mano: el jefe se elige por el nombre (gana la primera que encaje)
const BOSS_WORDS = [[/coche|carnet|conduc/, 'carnet'], [/ordenar|limpi|desorden|armario|minimal/, 'orden'], [/casa|piso|vivienda|hipoteca|alquiler|entrada/, 'casa'], [/client|negocio|ventas|freelance|emprend|captac/, 'clientes'],
  [/examen|oposic|selectividad|aprobar|evau|carrera universit/, 'examen'], [/gym|fisic|muscul|peso|entren/, 'fisico'], [/viaj|vuelo|mochiler|vacacion/, 'viaje'], [/ahorr|dinero|gasto/, 'ahorro'],
  [/dormir|sueno|descans|insomn|madrug/, 'dormir'], [/music|guitarra|piano|cantar|bateria|instrumento|ukelele|violin/, 'musica'],
  [/dibuj|escrib|pintar|novela|blog|youtube|contenido|podcast|ilustr|tiktok|instagram/, 'crear'],
  [/dieta|comer sano|comer mejor|azucar|nutric|adelgaz|antojo|alimenta/, 'dieta'], [/estres|ansiedad|medit|mindful|calma|yoga|relaj/, 'calma'],
  [/leer|libro|lectura|estudi/, 'leer'], [/movil|pantalla|redes/, 'movil'], [/baile|bail|danza/, 'baile'], [/correr|running|carrera|km/, 'correr'], [/idioma|ingles|frances|aleman|italiano|japones/, 'idioma'], [/skate|patin/, 'skate'], [/fumar|humo|tabaco|vape/, 'fumar'], [/cocin|receta|comer/, 'cocina'], [/proyecto|trabajo|tarea|productiv|procrastin|tfg|tfm|startup|\bapp\b|\bweb\b/, 'proyecto']];
// Evolución del jefe: al tumbarlo, vuelve más fuerte con los objetivos repetibles más difíciles (el doble).
// Las misiones de una sola vez (foto, apuntar peso…) no se repiten.
function evolveLevels(c) {
  const x15 = v => Math.max(5, Math.round(v * 1.5 / 5) * 5);
  const out = c.levels.map(l => level(l.name, l.missions.flatMap(m => {
    if (m.type === 'count') { const unit = unitAt(m, today()), target = Math.max(2, Math.round(m.target * 2)); return [count(m.name, unit * target, target)].map(n => Object.assign(n, { unit })); }
    if (m.type === 'auto' && COUNTERS[m.auto]) { const now = COUNTERS[m.auto](), goal = Math.round(autoGoal(m) * 1.5); return [auto(m.name, x15(m.xp), m.auto, { from: now, target: now + goal, linked: m.linked })]; }
    if (m.type === 'auto' && m.auto === 'wloss') return [auto(m.name.replace(/[\d,.]+ ?kg/, `${String(m.kg * 1.6).replace('.', ',')} kg`), x15(m.xp), 'wloss', { kg: Math.round(m.kg * 1.6 * 2) / 2 })];
    return [];
  }))).filter(l => l.missions.length);
  if (out.length < 2) return null;
  out[out.length - 1].name = c.levels[c.levels.length - 1].name;
  return out;
}
const bossKey = c => c.tracker === 'body' ? 'fisico' : BOSS_ART[c.id] ? c.id : BOSS_ART[c.tpl] ? c.tpl : (BOSS_WORDS.find(([re]) => re.test(normTxt(c.name))) || [])[1];
// Campañas con final (el carnet, un examen…): una vez conseguido no tiene sentido volver a empezar.
// Ahí el jefe va cambiando de fase mientras avanzas por los niveles. Las infinitas (entrenar, ahorrar, leer…)
// son las que, al tumbarlo, pueden hacerlo evolucionar con objetivos más difíciles.
const bossFinite = c => !!(goalOf(c.tpl, c.goal) || {}).finite || ['casa', 'viaje', 'proyecto'].includes(c.tpl) || ['carnet', 'examen'].includes(bossKey(c)) || /carnet|examen|oposici|aprobar/.test(normTxt(c.name)) || !evolveLevels(c);
function bossStage(c) {
  if (!bossFinite(c)) return (c.past || []).length + 1;
  const b = boss(c), n = c.levels.length;
  if (b && b.defeated) return 4;
  return Math.min(4, 1 + Math.floor(currentLevelIndex(c) * 4 / Math.max(1, n)));
}
function bossArt(c) {
  const a = BOSS_ART[bossKey(c)] || ['golem', 'El Gólem'], stage = bossStage(c);
  // Cada jefe tiene 4 fases dibujadas (la 1 es la normal); a partir de la 4 se queda con la última
  return { img: stage > 1 ? `assets/bosses/evo/${a[0]}_f${Math.min(stage, 4)}.webp` : `assets/bosses/${a[0]}.png`, base: `assets/bosses/${a[0]}.png`, name: a[1] + (stage > 1 ? ' ' + ['', '', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'][Math.min(stage, 10)] : ''), stage };
}
function viewBoss(c) {
  const b = boss(c);
  if (!b) return '';
  const art = bossArt(c), hp = Math.round(b.hp * 100), weak = !b.defeated && b.pts === 0;
  const msg = b.defeated ? 'Derrotado. Campaña superada.'
    : weak ? 'Está sin vida: remátalo completando el último nivel.'
    : bossFinite(c) ? `Se hace más fuerte a medida que avanzas: fase ${art.stage} de 4. Cada misión le quita lo que vale.`
    : art.stage > 1 ? `Ha evolucionado: fase ${art.stage}. ` + (c.tracker === 'body' ? 'Cada entreno le pega el doble de su XP.' : 'Cada misión le quita lo que vale.')
    : c.tracker === 'body' ? 'Cada entreno le pega el doble de su XP, y cada misión lo que vale.' : 'Cada misión le quita lo que vale: las grandes pegan más.';
  return html`<section class="cboss ${b.defeated ? 'dead' : ''} ${art.stage > 1 ? 'evo' : ''} ${weak ? 'weak' : ''} ${ui.bossHit === c.id ? 'hit' : ''}">
    <div class="cb-art"><img src="${art.img}" alt="" onerror="if(this.dataset.f){this.onerror=null;this.src='${IMG.boss}'}else{this.dataset.f=1;this.src='${art.base}'}">${b.defeated ? '<span class="cb-ko">KO</span>' : ''}</div>
    <div class="cb-txt"><span class="label">${/jefe/i.test(b.level.name) ? 'Jefe final' : 'Jefe final · ' + esc(b.level.name)}${art.stage > 1 ? ` · fase ${art.stage}` : ''}</span><b class="cb-name">${art.name}</b>
      <div class="cb-hp" role="meter" aria-valuenow="${b.pts}" aria-valuemin="0" aria-valuemax="${b.max}" aria-label="Vida del jefe"><i style="width:${hp}%"></i><b class="num">${b.defeated ? 'KO' : `${b.pts}/${b.max}`}</b></div>
      <small>${msg}</small>${when(!b.defeated && b.target, `<small class="cb-goal">Para tumbarlo: <b>${esc(b.target)}</b></small>`)}
      ${when(b.defeated && !bossFinite(c), `<button class="btn ${ui.armed === 'evo:' + c.id ? 'primary' : 'dark'} cb-evo" data-act="campEvolve">${ui.armed === 'evo:' + c.id ? '¿Seguro? Empieza la fase ' + (art.stage + 1) : '🔥 Hacerlo evolucionar'}</button><small class="hint">Vuelve más fuerte con objetivos más difíciles. Tu XP y lo que ya hiciste se quedan.</small>`)}</div></section>`;
}
function viewShop() {
  const have = coins(), recent = S.purchases.slice(-6).reverse();
  return html`<section class="c-hero shop-hero"><span class="pill">${GLYPH.bag}Tienda</span>
    <h2>Tus recompensas</h2><p>Canjea monedas por planes con tus amigos, escudos para tu racha y cosas para tu personaje.</p>
    <div class="row"><span class="big num coins-big"><img src="${IMG.coin}" alt=""><span data-count="shop">${have}</span></span></div></section>
    <section class="shield-card ${S.shields ? 'has' : ''}"><div class="shield-ico">${ic('escudo', 'big')}<b class="num">${S.shields}</b></div>
      <div class="txt"><b>Escudo de racha</b><small>Si un día no haces nada, se gasta solo y tu racha sigue. Puedes tener ${SHIELD_MAX}.</small>${coinBadge(SHIELD_COST)}</div>
      ${S.shields >= SHIELD_MAX ? '<span class="owned">Al máximo</span>' : have >= SHIELD_COST ? `<button class="btn ${ui.armed === 'buy:shield' ? 'primary' : 'dark'}" data-act="buyShield">${ui.armed === 'buy:shield' ? '¿Comprar?' : 'Comprar'}</button>` : `<span class="need num">Te faltan ${SHIELD_COST - have}</span>`}</section>
    ${viewInviteShop(have)}${viewMyVouchers(false)}
    <section class="panel"><h3>Armario especial <span class="label">para tu personaje</span></h3>
      <ul class="wardrobe">${Object.entries(Character.PREMIUM).map(([key, def]) => {
        const [field, value] = key.split(':'), st = unlockState(key), armed = ui.armed === 'ward:' + key;
        
        const action = st.ok ? '<span class="owned">Lo tienes</span>'
          : st.cost ? (have >= st.cost ? `<button class="btn ${armed ? 'primary' : ''}" data-act="buyWardrobe" data-k="${key}">${armed ? '¿Comprar?' : 'Comprar'}</button>` : `<span class="need num">Te faltan ${st.cost - have}</span>`)
          : `<span class="need">${esc(st.how)}</span>`;
        return `<li class="${st.ok ? 'got' : ''}"><img class="w3d" src="assets/wardrobe/${field}_${value}.png" alt="" loading="lazy"><div class="txt"><b>${esc(def.name)}</b>${when(st.cost, coinBadge(st.cost || 0))}</div>${action}</li>`;
      })}</ul></section>
    ${when(recent.length, html`<section class="panel"><h3>Canjeado</h3><ul class="hist">${recent.map(p =>
      `<li><b>${esc(p.name)}</b><span class="num">${shortDate(p.d)} · ${p.cost}</span>${when(ui.editing, confirmBtn('deletePurchase', p.id, 'Devolver'))}</li>`)}</ul></section>`)}`;
}
function viewDayCheck(c) {
  const cfg = dayCheckOf(c); if (!cfg) return '';
  const date = logDate(), ok = (c.checkDays || []).includes(date), st = dayCheckStreak(c);
  const title = ui.logDay ? `${cfg.past} ${dayWord(ui.logDay)}?` : ok ? cfg.yes : cfg.q;
  return html`<section class="day-check"><ul class="quests"><li><button class="quest di ${ok ? 'done' : ''}" data-act="dayCheck" data-id="${c.id}"><span class="check">${ok ? GLYPH.check : `<span class="di-e">${cfg.emoji}</span>`}</span><span class="txt"><b>${esc(title)}</b><small>${st > 1 ? `🔥 ${st} días seguidos` : ok ? 'Suma un día a tus misiones de días leyendo' : 'Márcalo y suma un día a tus misiones de días leyendo'}</small></span></button></li></ul></section>`;
}
function viewCampaign(c) {
  const p = campaignProgress(c), inSession = c.tracker === 'body' && sessionOpen();
  if (inSession) return viewSession();
  return html`<section class="c-hero camp-hero" style="background:${colorVar(c)};--cc:${colorVar(c)}"><span class="ico">${ICONS[c.icon] || ICONS.star}</span>
    <span class="pill">${GLYPH.star}Nivel ${currentLevelIndex(c) + 1} de ${c.levels.length}</span>
    <h2>${esc(c.name)}</h2>${when(c.sub, `<p>${esc(c.sub)}</p>`)}${c.shared ? `<span class="pill coop-pill">${ic('doble')}${c.shared.status === 'pending' ? `Esperando a que ${esc(c.shared.withName)} acepte` : c.shared.status === 'declined' ? `${esc(c.shared.withName)} no se ha unido` : `Con ${esc(c.shared.withName)}`}</span>` : ''}
    <div class="row"><span class="big num">${pct(p)}%</span>
      <div class="edit-row">${when(ui.editing && S.campaigns.length > 1, `<button class="btn danger on-color" data-act="deleteCampaign">${ui.armed === c.id ? '¿Borrar campaña?' : 'Borrar'}</button>`)}<button class="btn dark" data-act="toggleEditing">${ui.editing ? 'Listo' : 'Editar'}</button></div></div>
    ${bar(p)}${when(ui.editing, `<div class="swatches camp-col" role="radiogroup" aria-label="Color de la campaña"><span class="label">Color</span>${COLORS.map(k => `<button data-act="campColor" data-k="${k}" aria-pressed="${k === c.color}" aria-label="Color ${k}" style="background:var(--${k})"></button>`).join('')}</div>`)}
    ${when(c.tracker !== 'body' && (ui.editing || c.paused), `<div class="pause-row ${c.paused ? 'on' : ''}"><span>${c.paused ? '⏸ <b>En espera.</b> No te salen misiones suyas cada día y no cuenta en tu contra.' : '¿Ahora no puedes avanzar aquí (esperando clases, fechas…)?'}</span><button class="btn ${c.paused ? 'dark' : 'ghost'} sm" data-act="campPause">${c.paused ? 'Reanudar' : 'Poner en espera'}</button></div>`)}</section>
    ${viewGoal(c)}${when(ui.editing, viewPanelOrder(c))}
    ${c.tracker === 'body' && !ui.editing ? viewFisicoTabs(c) : campaignPanels(c).map(k => PANELS[k].view(c)).join('')}
    ${viewCampaignInfo(c)}`;
}
// Paneles de cada campaña: cada uno puede cambiar el orden en «Editar»
const PANELS = {
  train: { name: 'Entrenar y apuntar', body: true, view: () => viewTrainQuick() },
  check: { name: 'Check de hoy', view: c => viewDayCheck(c), has: c => !!dayCheckOf(c) },
  map: { name: 'Niveles y misiones', view: c => viewMap(c) },
  plan: { name: 'Tu semana (plan)', body: true, view: () => viewPlan() },
  routines: { name: 'Rutinas', body: true, view: () => viewRoutines() },
  bank: { name: 'Hucha', view: c => viewBank(c), has: c => !!c.bank },
  boss: { name: 'Jefe final', view: c => viewBoss(c), has: c => !!boss(c) },
  weight: { name: 'Peso', body: true, view: () => viewWeight() },
  macros: { name: 'Macros', view: () => viewMacros(), has: c => c.tracker === 'body' || c.tpl === 'dieta' },
  history: { name: 'Tus entrenos', body: true, view: () => viewTraining() },
};
const PANEL_DEFAULT = ['train', 'check', 'bank', 'plan', 'map', 'routines', 'boss', 'weight', 'macros', 'history'];
// En Físico los paneles van en tres pestañas para que no sea un lío
const FTABS = [['entrenar', 'Entrenar', ['train', 'plan', 'routines']], ['progreso', 'Progreso', ['weight', 'history']], ['comida', 'Comida', ['macros']], ['misiones', 'Misiones', ['check', 'map', 'boss']]];
/** Orden de paneles de una campaña: el que guardó, más los nuevos que no conocía, sin los que no aplican. */
function campaignPanels(c) {
  const fits = k => PANELS[k] && (!PANELS[k].body || c.tracker === 'body') && (!PANELS[k].has || PANELS[k].has(c));
  const saved = (c.panels || []).filter(k => PANELS[k]);
  return [...saved, ...PANEL_DEFAULT.filter(k => !saved.includes(k))].filter(fits);
}
function viewFisicoTabs(c) {
  const tab = FTABS.find(t => t[0] === ui.ftab) || FTABS[0];
  return html`<div class="seg-tabs ftabs" role="tablist">${FTABS.map(([k, n]) => `<button role="tab" data-act="ftab" data-k="${k}" aria-selected="${tab[0] === k}">${n}</button>`).join('')}</div>
    ${campaignPanels(c).filter(k => tab[2].includes(k)).map(k => PANELS[k].view(c)).join('')}`;
}
function viewPanelOrder(c) {
  const list = campaignPanels(c);
  if (list.length < 2) return '';
  return html`<section class="panel nofold porder"><h3>Orden de los paneles <span class="label">Toca las flechas</span></h3>
    <ol>${list.map((k, i) => `<li><span>${PANELS[k].name}</span><span class="pbtns"><button class="icon-b" data-act="panelMove" data-k="${k}" data-d="-1" ${i ? '' : 'disabled'} aria-label="Subir ${PANELS[k].name}">↑</button><button class="icon-b" data-act="panelMove" data-k="${k}" data-d="1" ${i < list.length - 1 ? '' : 'disabled'} aria-label="Bajar ${PANELS[k].name}">↓</button></span></li>`).join('')}</ol>
    ${when(c.panels, '<button class="btn ghost sm" data-act="panelReset">Volver al orden de siempre</button>')}</section>`;
}
/** Todo lo que explica cómo va la campaña, recogido en un desplegable al final. */
function viewCampaignInfo(c) {
  const body = c.tracker === 'body';
  const items = [
    ['🗺️ Niveles y misiones', 'Cada nivel tiene sus misiones. Al completarlas se abre el siguiente. Las misiones de «Veces» suman un poco cada vez que les das a +, aunque no las acabes.'],
    boss(c) && ['👾 El jefe final', 'Cada misión que completas de los niveles anteriores le quita vida. Cuando llega a 0, te toca rematarlo en el último nivel.'],
    body && ['🏋️ Apuntar o entrenar ahora', '«Apuntar entreno» es para lo que ya hiciste: una rutina, una clase de boxeo, 40 min de baile, un partido… «Entrenar ahora» te guía serie a serie con descansos mientras entrenas.'],
    body && ['⚡ XP de los entrenos', `Va por minutos e intensidad (1 h de comba da mucho más que 20 min caminando) y cada récord suma +${XP.record}. Puedes entrenar varias veces al día: a partir de 60 XP en un día, lo demás cuenta la mitad.`],
    body && ['🗓️ Tu semana', 'En «Tu semana» eliges qué rutina toca cada día. Arriba verás qué te toca hoy y cuántos entrenos del plan llevas. Cuenta cualquier entreno de ese día, aunque cambies de rutina.'],
    body && ['📋 Rutinas', 'Toca una rutina para ver qué toca hoy, empezarla o editarla. Las clases (como boxeo) solo piden el tiempo. Con «Entreno libre» puedes ir añadiendo ejercicios sin rutina.'],
    body && ['⚖️ Peso', 'El primer peso que apuntes queda como inicial. Pésate siempre en las mismas condiciones, por ejemplo al levantarte.'],
    c.tracker !== 'body' && ['⏸ En espera', 'Si ahora no puedes avanzar (esperando clases, una fecha…), ponla en espera desde «Editar». No te saldrán misiones diarias de ella y tu racha no lo nota.'],
    ['🔥 Racha', 'Cuenta los días seguidos que haces algo: entrenar, un hábito, una misión… Si un día fallas, un escudo de la tienda la salva.'],
    ['✏️ Editar', 'Con «Editar» arriba puedes cambiar niveles, misiones, el color, el orden de los paneles y el nombre de la campaña.'],
  ].filter(Boolean);
  return html`<details class="panel c-info"><summary>ℹ️ Cómo funciona</summary><dl>${items.map(([t, d]) => `<dt>${t}</dt><dd>${d}</dd>`).join('')}</dl></details>`;
}
/** Lo primero que se ve en Físico: entrenar ya, o apuntar algo hecho con un toque. */
// ---------- Plan semanal: qué rutina toca cada día y cómo lo vas cumpliendo ----------
const WD = ['L', 'M', 'X', 'J', 'V', 'S', 'D'], WD_LONG = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];
const wdOf = d => (new Date(d + 'T12:00').getDay() + 6) % 7;     // 0 = lunes
const planFor = d => { const id = (S.plan || {})[wdOf(d)]; return id ? (id === 'libre' ? { id: 'libre', name: 'Lo que quieras' } : S.routines.find(r => r.id === id) || null) : null; };
const hasPlan = () => Object.values(S.plan || {}).some(Boolean);
/** ¿Se cumplió el plan ese día? */
function planDone(d) {
  const p = planFor(d); if (!p) return null;
  // Se cuenta cualquier entreno de ese día: si cambias la rutina por otra, el plan sigue cumplido
  return S.train.includes(d) || S.sessions.some(x => x.d === d);
}
function planWeek() {
  const mon = dayNum(mondayKey()), t = today();
  return WD.map((w, i) => { const d = dayKey(mon + i), p = planFor(d), done = planDone(d);
    return { i, d, w, p, done, past: d < t, isToday: d === t }; });
}
function viewPlanStrip() {
  const wk = planWeek(), planned = wk.filter(x => x.p), hit = planned.filter(x => x.done).length;
  return html`<div class="plan-strip">${wk.map(x => `<span class="ps ${x.isToday ? 'ps-today' : ''} ${x.p ? (x.done ? 'ps-done' : x.past ? 'ps-miss' : 'ps-todo') : 'ps-rest'}" title="${WD_LONG[x.i]}: ${x.p ? esc(x.p.name) : 'descanso'}"><b>${x.w}</b><i>${x.p ? (x.done ? '✓' : x.past ? '✕' : '•') : '–'}</i></span>`).join('')}</div>
    <p class="hint plan-sum">Esta semana: <b>${hit} de ${planned.length}</b> entrenos del plan${hit >= planned.length && planned.length ? ' 🔥 ¡semana cumplida!' : ''}.</p>`;
}
function viewPlan() {
  if (!ui.planEdit) {
    if (!hasPlan()) return html`<section class="panel nofold plan-empty"><h3>Tu semana</h3><p class="hint">Márcate qué rutina toca cada día y la app te dirá cada mañana qué te toca y cómo vas.</p><button class="btn primary wide" data-act="planEdit">Montar mi plan semanal</button></section>`;
    const wk = planWeek();
    return html`<section class="panel nofold"><h3>Tu semana <button class="btn ghost sm" data-act="planEdit">Cambiar</button></h3>
      <ul class="plan-list">${wk.map(x => `<li class="${x.isToday ? 'pl-today' : ''}"><span class="pl-d">${WD_LONG[x.i]}</span><span class="pl-r">${x.p ? esc(x.p.name) : '<em>Descanso</em>'}</span><span class="pl-s">${x.p ? (x.done ? '✓' : x.past ? '✕' : '') : ''}</span></li>`).join('')}</ul></section>`;
  }
  const opts = [['', 'Descanso'], ['libre', 'Lo que quieras'], ...S.routines.filter(r => !r.other).map(r => [r.id, r.name])];
  return html`<section class="panel nofold plan-edit"><h3>Tu semana <button class="btn primary sm" data-act="planEdit">Listo</button></h3>
    <p class="hint">Elige qué toca cada día. «Lo que quieras» cuenta con cualquier entreno.</p>
    ${WD_LONG.map((w, i) => `<div class="pe-row"><span class="pl-d">${w}</span><div class="chips">${opts.map(([id, n]) => `<button class="chip-btn" data-act="planSet" data-d="${i}" data-k="${id}" aria-pressed="${((S.plan || {})[i] || '') === id}">${esc(n)}</button>`).join('')}</div></div>`).join('')}
    ${when(hasPlan(), '<button class="btn ghost sm" data-act="planClear">Borrar el plan</button>')}</section>`;
}
function viewTrainQuick() {
  const date = logDate(), done = S.train.includes(date), dayName = dayWord(ui.logDay || 0);
  const todays = S.sessions.filter(se => se.d === date);
  const lastUse = r => { const se = [...S.sessions].reverse().find(x => x.routine === r.id); return se ? se.d : ''; };
  const rts = S.routines.filter(r => !r.other).sort((a, b) => (lastUse(b) > lastUse(a) ? 1 : lastUse(b) < lastUse(a) ? -1 : 0));
  const status = todays.length ? `${dayName[0].toUpperCase() + dayName.slice(1)}: ${todays.map(se => esc(se.rname || 'Entreno')).join(', ')} ✓` : done ? `${dayName[0].toUpperCase() + dayName.slice(1)} ya cuenta como entrenado ✓` : `${dayName[0].toUpperCase() + dayName.slice(1)} aún no has entrenado`;
  const p = hasPlan() ? planFor(date) : null, pDone = p && planDone(date);
  const planTop = !hasPlan() ? '' : p && !pDone ? html`<div class="tq-plan"><span class="label">${ui.logDay ? 'Ese día tocaba' : 'Hoy toca'}</span><b>${esc(p.name)}</b>
      ${p.id === 'libre' ? '' : `<div class="edit-row"><button class="btn dark sm" data-act="openLog" data-id="${p.id}">✏️ Ya la he hecho</button>${p.clase ? '' : `<button class="btn ghost sm" data-act="startSession" data-id="${p.id}">${GLYPH.play} Empezar ahora</button>`}</div>`}</div>`
    : `<div class="tq-plan ${p ? 'ok' : 'rest'}"><span class="label">${ui.logDay ? 'Ese día' : 'Hoy'}</span><b>${p ? `${esc(p.name)} ✓ hecho` : 'Toca descanso 😌'}</b></div>`;
  if (p && !pDone && p.id !== 'libre') return html`<section class="panel nofold tq"><p class="tq-status">${status}</p>${planTop}${viewPlanStrip()}
    ${viewQuickDone(todays, done)}${viewQuickTrained(done)}<div class="tq-other"><span>¿Otra cosa?</span><button class="btn ghost sm" data-act="openLog">✏️ Apuntar otra</button><button class="btn ghost sm" data-act="openStart">${GLYPH.play} Entrenar otra</button></div></section>`;
  return html`<section class="panel nofold tq"><p class="tq-status ${done ? 'ok' : ''}">${status}</p>${planTop}${when(hasPlan(), viewPlanStrip())}
    ${viewQuickDone(todays, done)}${viewQuickTrained(done)}
    <button class="btn ${done ? 'primary' : 'ghost'} tq-main ${done ? '' : 'second'}" data-act="openLog">✏️<span><b>Apuntar entreno</b><small>Con detalle: rutina, clase, series y pesos…</small></span></button>
    ${when(rts.length, `<span class="label">Apuntar rápido</span><div class="tq-chips">${rts.map(r => `<button class="chip-btn" data-act="openLog" data-id="${r.id}">${r.clase ? '🥊 ' : ''}${esc(r.name)}</button>`).join('')}</div>`)}
    <button class="tq-now" data-act="openStart">${GLYPH.play}<span><b>O entrenar ahora</b> · la app te guía serie a serie con descansos</span></button></section>`;
}

// Al repintar se rehace todo el HTML; las imágenes que ya estaban cargadas se reutilizan tal cual
// (si no, el móvil las deja en blanco un instante y se ve un parpadeo)
function keepImages(root) {
  const m = new Map();
  root.querySelectorAll('img').forEach(i => { if (i.complete && i.naturalWidth && !i.closest('[data-p3]')) { const a = m.get(i.src) || []; a.push(i); m.set(i.src, a); } });
  return m;
}
function reuseImages(root, m) {
  if (!m.size) return;
  root.querySelectorAll('img').forEach(n => {
    const a = m.get(n.src); if (!a || !a.length || n.closest('[data-p3]')) return;
    const o = a.shift();
    [...o.attributes].forEach(at => { if (!n.hasAttribute(at.name)) o.removeAttribute(at.name); });
    [...n.attributes].forEach(at => { if (at.name !== 'src' && o.getAttribute(at.name) !== at.value) o.setAttribute(at.name, at.value); });
    n.replaceWith(o);
  });
}
const lastPaint = { app: '', nav: '' };
function render() {
  const campaign = S.campaigns.find(c => c.id === ui.view);
  if (!campaign && !['shop', 'ranking', 'profile', 'player', 'ideas', 'food'].includes(ui.view) && !S.routines.some(r => 'rt:' + r.id === ui.view)) ui.view = 'home';
  const y = scroller().scrollTop;
  const nav = document.getElementById('nav');
  if (!S.onboarded) {
    lastPaint.app = lastPaint.nav = '';
    document.getElementById('app').innerHTML = viewAccount() + viewOnboarding();
    nav.hidden = true;
    return;
  }
  nav.hidden = false;
  const appEl = document.getElementById('app'), oldImgs = keepImages(appEl);
  const main = campaign ? viewCampaign(campaign) : ui.view === 'shop' ? viewShop() : ui.view === 'ranking' ? viewRanking() : ui.view === 'profile' ? viewProfile() : ui.view === 'player' ? viewPlayer() : ui.view === 'ideas' ? viewIdeas() : ui.view === 'food' ? viewFood() : ui.view.startsWith('rt:') && S.routines.some(r => 'rt:' + r.id === ui.view) ? viewRoutinePage(S.routines.find(r => 'rt:' + r.id === ui.view)) : viewHome();
  const htmlApp = viewTop() + viewLogBanner() + viewAccount() + main + (ui.exStats ? viewExerciseStats() : '') + (ui.qlog ? viewQuickLog() : '') + (ui.qmark ? viewQuickMark() : '') + (ui.exZoom ? viewExZoom() : '') + (viewCoopSheet() || viewNewYearSheet()) + (ui.startPick ? viewStartPicker() : '') + (ui.routineTpl ? viewRoutineTpl() : '')
    + `<datalist id="ex-list">${COMMON_EXERCISES.map(n => `<option value="${n}">`).join('')}</datalist>`;
  const htmlNav = viewNav();
  // Si no ha cambiado nada visible, no se toca la pantalla: al entrar llegan muchos datos seguidos
  // (nube, muro, ranking, duelos…) y cada repintado reiniciaba las animaciones y se veía un parpadeo.
  const changed = htmlApp !== lastPaint.app;
  if (changed) { appEl.innerHTML = htmlApp; lastPaint.app = htmlApp; }
  if (htmlNav !== lastPaint.nav) { nav.innerHTML = htmlNav; lastPaint.nav = htmlNav; }
  if (changed) {
    reuseImages(appEl, oldImgs);
    enhance();
    dressAvatars();
  }
  syncPlaza3d();
  if (changed) scroller().scrollTop = y;
}

// ---------- Detalles visuales tras pintar: paneles plegables, animaciones de entrada y de "hecho" ----------
const FOLD_KEY = 'modo-campana-plegados';
const FOLD_CLOSED = ['Canjeado'];   // empiezan cerrados
const NO_FOLD = ['Nueva campaña', 'Mandar una idea', 'Para Claude'];
let folds = {}; try { folds = JSON.parse(localStorage.getItem(FOLD_KEY) || '{}'); } catch { folds = {}; }
const fx = { view: null, done: null, counts: {} };
const reduceMotion = () => window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function enhance() {
  const app = document.getElementById('app');
  document.documentElement.style.setProperty('--accent', colorHex(S.color));
  applyTone();
  // Paneles plegables: el título abre y cierra, y se recuerda cómo lo dejaste
  app.querySelectorAll('section.panel').forEach(p => {
    const h = p.firstElementChild;
    if (!h || h.tagName !== 'H3' || p.classList.contains('nofold')) return;
    const title = (h.childNodes[0] && h.childNodes[0].textContent || '').trim();
    if (!title || NO_FOLD.includes(title)) return;
    const key = (S.campaigns.some(c => c.id === ui.view) ? 'c' : ui.view) + ':' + title;
    const open = key in folds ? folds[key] : !FOLD_CLOSED.includes(title);
    const body = document.createElement('div'); body.className = 'fold-body';
    const inner = document.createElement('div'); inner.className = 'fold-in';
    while (h.nextSibling) inner.appendChild(h.nextSibling);
    body.appendChild(inner); p.appendChild(body);
    p.classList.add('fold'); p.classList.toggle('open', open);
    Object.assign(h.dataset, { act: 'fold', k: key });
    h.setAttribute('role', 'button'); h.setAttribute('tabindex', '0'); h.setAttribute('aria-expanded', String(open));
    h.insertAdjacentHTML('beforeend', `<span class="fold-chev" aria-hidden="true">${GLYPH.chev}</span>`);
  });
  // Al cambiar de pantalla, los bloques entran escalonados y las barras se llenan
  // Solo al cambiar tú de pantalla (no al abrir la app, ni cuando se repinta la misma pantalla al llegar datos de la nube:
  // eso reiniciaba la animación varias veces seguidas y la pantalla daba saltos)
  const key = ui.view;
  if (fx.view !== null && fx.view !== key && !reduceMotion()) {
    app.classList.remove('enter'); void app.offsetWidth; app.classList.add('enter');
    clearTimeout(fx.t); fx.t = setTimeout(() => app.classList.remove('enter'), 700);
  } else if (fx.view === key) { app.classList.remove('enter'); clearTimeout(fx.t); }
  // Lo que acabas de completar hace "pop"
  const doneNow = new Set([...app.querySelectorAll('.done[data-pk], .m.done[data-m]')].map(e => e.dataset.pk || 'm' + e.dataset.m));
  if (fx.done && fx.view === key) app.querySelectorAll('.done[data-pk], .m.done[data-m]').forEach(e => { if (!fx.done.has(e.dataset.pk || 'm' + e.dataset.m)) e.classList.add('pop'); });
  fx.done = doneNow;
  // Los números que cambian (monedas) cuentan hasta su valor nuevo
  app.querySelectorAll('[data-count]').forEach(e => {
    const k = e.dataset.count, to = +e.textContent.replace(/\D/g, ''), from = fx.counts[k];
    fx.counts[k] = to;
    if (from == null || from === to || reduceMotion()) return;
    const t0 = performance.now(), dur = 700;
    const step = now => { const t = Math.min(1, (now - t0) / dur), v = Math.round(from + (to - from) * (1 - (1 - t) ** 3)); e.textContent = v; if (t < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step); e.classList.add('bump');
  });
  // Las hojas que suben desde abajo solo se animan al abrirse, no cada vez que cambias algo dentro
  const sheet = app.querySelector('.sheet');
  if (sheet && fx.sheet) { sheet.classList.add('still'); const bg = app.querySelector('.sheet-bg'); if (bg) bg.classList.add('still'); }
  fx.sheet = !!sheet;
  document.body.classList.toggle('sheet-open', !!sheet);   // la barra de abajo se esconde mientras hay una hoja abierta
  fx.view = key;
}

let toastTimer = null;
function toast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg; t.classList.add('show');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), 1900);
}
function showChest(chest) {
  const el = document.createElement('div');
  el.className = 'lvlup chest-pop';
  el.innerHTML = html`<div class="${chest.gold ? 'gold' : ''}"><span class="pill">${GLYPH.star}${chest.gold ? '¡Cofre dorado!' : 'Cofre del día'}</span>
    <img src="${IMG.chestOpen}" alt=""><div class="loot"><span class="num">+${chest.coins}</span><img src="${IMG.coin}" alt="monedas"></div>
    <p class="hint on-lilac num">+${chest.xp} XP · Vuelve mañana a por otro</p><button class="btn dark wide">Genial</button></div>`;
  el.addEventListener('click', () => el.remove());
  document.body.appendChild(el);
}
function showLevelUp(L) {
  const pick = pendingPicks().includes(L), el = document.createElement('div');
  el.className = 'lvlup';
  el.innerHTML = html`<div><span class="pill">${GLYPH.star}Subes de nivel</span><div class="big">${L}</div><h2>${rankFor(L)}</h2>
    ${pick ? `<div class="lv-opts">${pickOptions(L).map(i => `<img src="${itemImg(i.key)}" alt="">`).join('')}</div><p class="hint on-lilac">Toca <b>Elegir objeto</b> y quédate con uno de estos tres.</p><button class="btn wide" data-go-inv>Elegir objeto</button>` : ''}
    <button class="btn dark wide">Seguir</button></div>`;
  el.addEventListener('click', e => { el.remove(); if (e.target.closest('[data-go-inv]')) { ui.view = 'home'; render(); const inv = document.querySelector('.inv'); if (inv) inv.scrollIntoView({ behavior: 'smooth', block: 'start' }); } });
  document.body.appendChild(el);
}

/* =========================================================
   8. Acciones (data-act="nombre" en el HTML)
   ========================================================= */
const findCampaign = id => S.campaigns.find(c => c.id === id);
const activeCampaign = () => findCampaign(ui.view);
function findMission(el) {
  const row = el.closest('.m'), c = findCampaign(row.dataset.c), l = c.levels.find(x => x.id === row.dataset.l);
  return { c, l, m: l.missions.find(x => x.id === row.dataset.m) };
}
/** Borrado en dos toques: el primero arma el botón, el segundo confirma. */
function confirmTwice(id, change) {
  if (ui.armed === id) { ui.armed = null; update(change, { reward: false }); }
  else { ui.armed = id; render(); }
}
const repaint = fn => (...args) => { fn(...args); render(); };
/** Cambia una misión y, si le quita vida al jefe de su campaña, lo enseña. */
function hitBoss(el, change) {
  const { c } = findMission(el), before = boss(c), st0 = bossStage(c);
  update(change);
  const after = boss(c), st1 = bossStage(c);
  if (st1 > st0 && !(after && after.defeated)) setTimeout(() => toast(`😈 ¡${bossArt(c).name} se ha hecho más fuerte! Fase ${st1} de 4`), 2600);
  if (c.tracker === 'body' || !before || !after || after.defeated || after.pts >= before.pts) return;   // Físico lo avisa update()
  ui.bossHit = c.id; render();
  setTimeout(() => toast(`💥 −${before.pts - after.pts} a ${bossArt(c).name}`), 1900);
  setTimeout(() => { ui.bossHit = null; render(); }, 700);
}

const actions = {
  syncInfo: repaint(() => { ui.account = !ui.account; }),
  toggleAccount: repaint(() => { ui.account = false; }),
  syncNow: () => { pull(); toast('Sincronizando…'); },
  signOut: async () => {
    if (avisos.endpoint) { await cloud.client.from('push_subs').delete().eq('endpoint', avisos.endpoint); avisos.endpoint = null; savePushLocal(); }
    await cloud.client.auth.signOut();
    // Lo tuyo ya está en tu cuenta: el dispositivo se queda limpio para que otra persona pueda entrar con la suya
    S = defaultState(); storage.set(STORAGE.state, S); ui.draft = null; saveDraft();
    Object.assign(ui, { account: false, view: 'home' }); render();
    toast('Sesión cerrada. Tu progreso está guardado en tu cuenta');
  },
  signUp: async el => {
    const F = el.closest('form').elements;
    if (!F.email.checkValidity() || !F.password.checkValidity()) { toast('Pon un email y una contraseña de 6 caracteres o más'); return; }
    const { data, error } = await cloud.client.auth.signUp({ email: F.email.value.trim(), password: F.password.value, options: { emailRedirectTo: location.origin + location.pathname } });
    if (error) { ui.authMsg = { text: authError(error) }; toast(authError(error)); render(); return; }
    if (!data.session) { ui.authMsg = { ok: true, text: 'Cuenta creada, pero falta confirmarla: abre el correo que te ha llegado, toca el enlace y luego vuelve aquí y dale a Entrar. Si no llega en unos minutos, mira en spam o avisa a Pau.' }; render(); }
    else ui.authMsg = null;
  },
  open: el => { if (el.dataset.id === 'ranking') loadRanking(); if (el.dataset.id === 'ideas') loadIdeas(); ui.view = el.dataset.id; ui.addingCampaign = false; ui.editing = false; ui.exForm = null; ui.addingReward = false; render(); scrollTop0(); },
  toggleEditing: repaint(() => { ui.editing = !ui.editing; }),
  pickLevel: el => { ui.mapSel = ui.mapSel || {}; ui.mapSel[ui.view] = +el.dataset.k; render(); const card = document.querySelector('.map .lv-card'); if (card) { card.classList.add('swap'); if (card.getBoundingClientRect().top > window.innerHeight - 160) card.scrollIntoView({ behavior: 'smooth', block: 'center' }); } },
  toggleLevel: el => { const card = el.closest('.lv-card'); ui.open[el.dataset.k] = card.dataset.open !== '1'; render(); },

  // Misiones
  toggleMission: el => hitBoss(el, s => { const { c, m } = findMission(el); m.done = !m.done; m.doneAt = m.done ? Date.now() : null; logActivity(s, c.id, m.done ? 1 : -1); if (m.done && ui.logDay) m.doneAt = new Date(logDate() + 'T20:00').getTime(); }),
  increment: el => hitBoss(el, s => { const { c, m } = findMission(el); if (m.count < m.target) { m.count++; countLog(m, 1); logActivity(s, c.id, 1); if (m.count >= m.target) m.doneAt = Date.now(); } }),
  decrement: el => hitBoss(el, s => { const { c, m } = findMission(el); if (m.count > 0) { m.count--; countLog(m, -1); logActivity(s, c.id, -1); if (m.count < m.target) m.doneAt = null; } }),

  // Perfil, bienvenida y ranking
  toggleStarter: el => {
    const k = el.dataset.k, on = !ui.onboardCamps[k];
    // Empezar con muchas campañas abruma (quien eligió 4 no volvió): como mucho 2, luego se añaden más
    if (on && Object.values(ui.onboardCamps).filter(Boolean).length >= 2) { toast('Empieza con 2 como mucho. Luego puedes añadir más'); return; }
    ui.onboardCamps[k] = on; el.classList.toggle('on', on); el.setAttribute('aria-pressed', on);
  },
  setProfileColor: el => update(s => { s.color = colorHex(el.dataset.k); }, { reward: false }),
  setTone: el => update(s => { s.tone = el.dataset.k; }, { reward: false }),
  setLook: el => update(s => {
    const v = el.dataset.v;
    s.look = Object.assign({}, Character.upgrade(s.look), { [el.dataset.f]: v === 'true' ? true : v === 'false' ? false : v === 'null' ? null : v });
  }, { reward: false }),
  lookTab: repaint(el => { ui.lookTab = el.dataset.k; }),
  randomLook: () => update(s => { s.look = Character.randomLook(); }, { reward: false }),
  removePhoto: () => update(s => { s.photo = null; }, { reward: false }),
  rankTab: repaint(el => { ui.rankTab = el.dataset.k; }),
  lockedLook: el => { const st = unlockState(el.dataset.k); toast(`${Character.PREMIUM[el.dataset.k].name}: ${st.how.charAt(0).toLowerCase() + st.how.slice(1)}`); },
  buyWardrobe: el => {
    const key = el.dataset.k, def = Character.PREMIUM[key];
    if (!def || !def.cost || coins() < def.cost || S.wardrobe.includes(key)) return;
    if (ui.armed !== 'ward:' + key) { ui.armed = 'ward:' + key; render(); return; }
    ui.armed = null;
    // Se lo pone y, si tiene personaje dibujado, se vuelve a dibujar con ello partiendo del suyo (misma cara y cuerpo), gratis
    const [field, val] = key.split(':');
    update(s => { s.wardrobe.push(key); s.purchases.push({ id: uid(), name: def.name, cost: def.cost, d: today(), wardrobe: key }); s.look = Object.assign({}, s.look, { [field]: val }); }, { reward: false });
    if (S.avatarUrl && cloud.user) requestAvatar('accesorio', `añadir solo: ${def.name}, sin cambiar nada más`, { free: true }).then(ok => ok && toast(`¡${def.name} es tuyo! Lo estamos dibujando en tu personaje`));
    else toast(`¡${def.name} es tuyo! Ya lo llevas puesto`);
  },
  nudge: async el => {
    const to = el.dataset.id;
    if (!cloud.user || S.nudgesSent[to] === today()) return;
    const { error } = await cloud.client.from('nudges').insert({ from_id: cloud.user.id, to_id: to });
    if (error) { toast(missingTable(error) ? 'Para esto falta ejecutar supabase-social.sql en Supabase' : 'No se ha podido enviar. Prueba otra vez'); return; }
    update(s => { s.nudgesSent[to] = today(); }, { reward: false });
    const r = (ui.ranking || []).find(x => x.user_id === to);
    notify(to, 'nudge', `💪 ${S.name} te da caña`, '¡Vamos! Haz algo hoy y súbete al ranking.');
    toast(`Le has dado caña a ${r ? r.name : 'tu amigo'}`);
  },
  fold: el => {
    const p = el.closest('.panel'), open = !p.classList.contains('open');
    p.classList.toggle('open', open); el.setAttribute('aria-expanded', String(open));
    folds[el.dataset.k] = open; try { localStorage.setItem(FOLD_KEY, JSON.stringify(folds)); } catch {}
  },
  ideaKind: el => { ui.ideaKind = el.dataset.k; render(); },
  setIdea: async el => {
    const { error } = await cloud.client.from('suggestions').update({ status: el.dataset.k }).eq('id', el.dataset.id);
    if (error) { toast('No se pudo cambiar'); return; }
    toast(el.dataset.k === 'aceptada' ? 'Aceptada: ya sale en el texto para Claude' : el.dataset.k === 'hecha' ? 'Marcada como hecha' : 'Descartada');
    loadIdeas();
  },
  replyIdea: async el => {
    const idea = (ui.ideas || []).find(i => String(i.id) === el.dataset.id);
    const note = window.prompt('Nota para quien la mandó (se verá debajo de su idea):', idea && idea.reply ? idea.reply : '');
    if (note === null) return;
    const { error } = await cloud.client.from('suggestions').update({ reply: note.trim().slice(0, 300) || null }).eq('id', el.dataset.id);
    if (error) toast('No se pudo guardar'); else loadIdeas();
  },
  deleteIdea: async el => {
    if (ui.armed !== el.dataset.id) { ui.armed = el.dataset.id; render(); return; }
    ui.armed = null;
    const { error } = await cloud.client.from('suggestions').delete().eq('id', el.dataset.id.replace('idea', ''));
    if (error) toast('No se pudo borrar'); else { toast('Idea borrada'); loadIdeas(); }
  },
  copyForClaude: async () => {
    const text = ideasForClaude();
    try { await navigator.clipboard.writeText(text); toast('Copiado. Pégalo en el chat con Claude'); }
    catch { const t = document.getElementById('for-claude'); if (t) { t.focus(); t.select(); } toast('Mantén pulsado el texto y copia'); }
  },
  openPlayer: el => { ui.playerId = el.dataset.id; ui.view = 'player'; render(); scrollTop0(); if (el.dataset.duel) { const f = document.querySelector('[data-act=challenge]'); if (f) f.closest('section').scrollIntoView({ block: 'center', behavior: 'smooth' }); } },
  shareApp: async () => {
    const url = location.origin + location.pathname, text = `Te reto en Modo Campaña. Hazte una cuenta y a ver quién sube más esta semana: ${url}`;
    try { if (navigator.share) { await navigator.share({ title: 'Modo Campaña', text, url }); return; } } catch (e) { if (e && e.name === 'AbortError') return; }
    try { await navigator.clipboard.writeText(text); toast('Invitación copiada: pégala donde quieras'); } catch (e) { toast(url); }
  },

  // Diarias, cofre, tienda e inventario
  toggleHabit: el => update(s => { const day = dayOf(s, logDate()), h = (day.habits = day.habits || {}); h[el.dataset.k] = !h[el.dataset.k]; }),
  openChest: () => {
    const date = logDate(), quests = dailyQuests(date);
    if (!questsMet(date) || (S.daily[date] || {}).chest) return;
    // Desde el reajuste el cofre da menos XP (las monedas igual): antes valía más que una hora de entreno
    const gold = Math.random() < 0.15, chest = { coins: (15 + Math.floor(Math.random() * 16)) * (gold ? 2 : 1), xp: gold ? 20 : 10, gold };
    update(s => { dayOf(s, date).chest = chest; });
    showChest(chest);
    if (gold) postFeed('chest', `ha abierto un cofre dorado: +${chest.coins} monedas`, 'chest:' + date);
  },
  pickItem: el => {
    const l = +el.dataset.l, k = el.dataset.k, it = ALL_ITEMS.find(i => i.key === k);
    const room = wearing().length < SHOW_MAX;
    update(s => { s.itemPicks[l] = k; if (room) s.unequipped = s.unequipped.filter(x => x !== k); else if (!s.unequipped.includes(k)) s.unequipped.push(k); }, { reward: false });
    toast(room ? `🎁 ¡${it.name} para ti! Ya sale junto a tu personaje` : `🎁 ¡${it.name} para ti! Elige en tu perfil cuáles enseñar`);
  },
  toggleWear: el => {
    const k = el.dataset.k, on = wearing().includes(k);
    if (!on && wearing().length >= SHOW_MAX) { toast(`Como mucho ${SHOW_MAX} a la vez: quita otro primero`); return; }
    update(s => { s.unequipped = on ? [...new Set([...s.unequipped, k])] : s.unequipped.filter(x => x !== k); }, { reward: false });
  },

  deletePurchase: el => confirmTwice(el.dataset.id, s => {
    const p = s.purchases.find(x => x.id === el.dataset.id);
    if (p && p.wardrobe) s.wardrobe = s.wardrobe.filter(k => k !== p.wardrobe);
    s.purchases = s.purchases.filter(x => x.id !== el.dataset.id);
  }),
  deleteMission: el => { const { l, m } = findMission(el); confirmTwice(m.id, () => { l.missions = l.missions.filter(x => x !== m); }); },
  addLevel: () => { const c = activeCampaign(), l = level(`Nivel ${c.levels.length + 1}`, []); ui.open[c.id + l.id] = true; update(() => c.levels.push(l), { reward: false }); },
  deleteLevel: (el, ev) => { ev.preventDefault(); const c = findCampaign(el.dataset.c); confirmTwice(el.dataset.id, () => { c.levels = c.levels.filter(x => x.id !== el.dataset.id); }); },

  // Campañas
  toggleNewCampaign: () => { ui.addingCampaign = !ui.addingCampaign; render(); const p = document.querySelector('.new-camp'); if (p) p.scrollIntoView({ behavior: 'smooth', block: 'start' }); },
  pickIcon: el => { ui.newIcon = el.dataset.k; document.querySelectorAll('.icons button').forEach(b => b.setAttribute('aria-pressed', b.dataset.k === ui.newIcon)); },
  pickColor: el => { ui.newColor = el.dataset.k; document.querySelectorAll('.swatches button').forEach(b => b.setAttribute('aria-pressed', b.dataset.k === ui.newColor)); },
  addTemplate: el => {
    const k = el.dataset.k, t = TEMPLATES.find(x => x.key === k), base = defaultCampaigns().find(c => c.id === k);
    if (TEMPLATE_GOALS[k] && !el.dataset.g) { ui.whoFor = null; ui.goalFor = ui.goalFor === k ? null : k; render(); return; }
    // Después del objetivo (si lo hay), con quién: solo si hay alguien con quien hacerla y no es Físico
    if (!el.dataset.w && k !== 'fisico' && coopMates().length) { ui.whoFor = ui.whoFor && ui.whoFor.k === k && !el.dataset.g ? null : { k, g: el.dataset.g || '' }; render(); return; }
    ui.goalFor = null; ui.whoFor = null;
    ui.coopWith = el.dataset.w && el.dataset.w !== 'solo' ? el.dataset.w : null;
    const c = t ? fromTemplate(t, el.dataset.g || undefined) : base;
    if (!c) return;
    if (ui.coopWith) { if (c.tracker === 'body') { toast('Físico va con tus entrenos: esa no puede ser doble'); return; } startShared(JSON.parse(JSON.stringify(c)), ui.coopWith); return; }
    Object.assign(ui, { addingCampaign: false, view: c.id, editing: false });
    update(s => { if (!s.campaigns.some(x => x.id === c.id)) s.campaigns.push(c); }, { reward: false });
    scrollTop0(); toast(`${t ? t.emoji : '✨'} Campaña «${c.name}» lista. ¡A por el nivel 1!`);
  },
  bankGoal: () => {
    const c = activeCampaign(), v = Math.round(+document.getElementById('bank-goal').value);
    if (!c || !c.bank || !(v > 0)) return;
    ui.bankGoal = null;
    update(() => { c.bank.goal = v; c.bank.goalAt = Date.now(); });
  },
  bankEditGoal: () => { ui.bankGoal = activeCampaign().id; render(); },
  bankAdd: el => {
    const c = activeCampaign(), inp = document.getElementById('bank-amt'), v = Math.abs(+String(inp.value).replace(',', '.'));
    if (!c || !c.bank || !(v > 0)) { inp.focus(); return; }
    const amt = el.dataset.neg ? -v : v;
    update(() => c.bank.entries.push({ id: uid(), who: cloud.user ? cloud.user.id : 'yo', name: S.name, amt, d: logDate(), at: Date.now() }));
    toast(amt > 0 ? `💰 +${euros(amt)} a la hucha` : `Sacados ${euros(-amt)} de la hucha`);
  },
  bankDel: el => {
    const c = activeCampaign(), e = c && c.bank && c.bank.entries.find(x => x.id === el.dataset.id);
    if (!e) return;
    if (ui.armed !== 'bank:' + e.id) { ui.armed = 'bank:' + e.id; render(); return; }
    ui.armed = null;
    update(() => { e.del = true; e.at = Date.now(); }, { reward: false });
  },
  coopWith: el => { ui.coopWith = el.dataset.k || null; render(); },
  coopSheetClose: el => { const id = el.dataset.id; update(s => { if (id) s.coopSeen = [...(s.coopSeen || []), id].slice(-30); else s.coopNews = true; }, { reward: false }); },
  coopTry: () => { update(s => { s.coopNews = true; }, { reward: false }); Object.assign(ui, { view: 'home', addingCampaign: true }); render(); const p = document.querySelector('.new-camp'); if (p) p.scrollIntoView({ behavior: 'smooth', block: 'start' }); },
  coopAccept: async el => {
    S.coopSeen = [...(S.coopSeen || []), el.dataset.id].slice(-30);
    const { error } = await cloud.client.from('shared_campaigns').update({ status: 'active' }).eq('id', el.dataset.id);
    if (error) { toast('No se pudo unir'); return; }
    await loadShared();
    const c = S.campaigns.find(x => x.shared && x.shared.id === el.dataset.id);
    if (c) { update(() => {}, { reward: false }); Object.assign(ui, { view: c.id }); render(); toast(`🤝 ¡A por «${c.name}» juntos!`); }
  },
  coopDecline: async el => { S.coopSeen = [...(S.coopSeen || []), el.dataset.id].slice(-30); persist(); await cloud.client.from('shared_campaigns').update({ status: 'declined' }).eq('id', el.dataset.id); loadShared(); },
  setGoal: el => {
    const c = S.campaigns.find(x => x.id === ui.view), goal = c && goalOf(c.tpl, el.dataset.g);
    if (!goal || c.goal === goal.key) return;
    if (c.goal && ui.armed !== 'goal:' + goal.key) { ui.armed = 'goal:' + goal.key; render(); return; }
    ui.armed = null;
    update(() => applyGoal(c, goal), { reward: false });
    toast(`🎯 Objetivo: ${goal.label.replace(/^\S+ /, '')}. Lo que ya habías hecho se queda`);
  },
  createCampaign: () => {
    const input = document.getElementById('nc-name'), name = input.value.trim();
    if (!name) { input.focus(); return; }
    const c = { id: uid(), name, icon: ui.newIcon, color: ui.newColor, sub: '', levels: [level('Nivel 1', [])] };
    if (ui.coopWith) { ui.open[c.id + c.levels[0].id] = true; startShared(c, ui.coopWith).then(() => { ui.editing = true; render(); }); return; }
    Object.assign(ui, { addingCampaign: false, view: c.id, editing: true });
    ui.open[c.id + c.levels[0].id] = true;
    update(s => s.campaigns.push(c), { reward: false });
    scrollTop0();
  },
  deleteCampaign: () => {
    const c = activeCampaign();
    if (ui.armed !== c.id) { ui.armed = c.id; render(); return; }
    Object.assign(ui, { armed: null, editing: false, view: 'home' });
    if (c.shared && cloud.user) cloud.client.from('shared_campaigns').delete().eq('id', c.shared.id).then(() => {});
    update(s => { s.campaigns = s.campaigns.filter(x => x !== c); }, { reward: false });
  },

  // Peso y entrenos
  logWeight: el => {
    const box = (el && el.closest && el.closest('.wpanel, .fit-log')) || document;
    const val = id => { const i = box.querySelector('#' + id) || box.querySelector('[data-m=' + id + ']'); const v = i ? num(i.value) : NaN; return isFinite(v) ? v : null; };
    const kg = val('kg'), fat = val('fatp'), mus = val('musp');
    if (!(kg >= 30 && kg <= 250)) { toast('Pon un peso entre 30 y 250 kg'); return; }
    if (fat != null && !(fat >= 3 && fat <= 60)) { toast('El % de grasa tiene que estar entre 3 y 60'); return; }
    if (mus != null && !(mus >= 10 && mus <= 70)) { toast('El % de músculo tiene que estar entre 10 y 70'); return; }
    update(s => {
      const d = logDate(), same = s.weight.log.find(p => p.d === d), p = same || { d };
      p.kg = kg; if (fat != null) p.fat = fat; if (mus != null) p.mus = mus;
      if (!same) { s.weight.log.push(p); s.weight.log.sort((a, b) => (a.d < b.d ? -1 : 1)); }
      if (s.weight.start == null) s.weight.start = kg;
    });
    ui.fitLog = null;
    if (ui.duels) syncDuels();
    if (ui.fitGroups) syncFitGroups();
    render();
  },
  starterClaim: () => {
    if (!starterSteps().every(x => x.ok) || S.starterDone) return;
    update(s => { s.starterDone = today(); s.shields = (s.shields || 0) + STARTER_PRIZE.shields; s.coinLog.push({ id: uid(), d: today(), amount: STARTER_PRIZE.coins, note: 'Primeros pasos' }); }, { reward: false });
    toast(`+${STARTER_PRIZE.coins} monedas y un escudo. ¡Ya estás dentro!`);
  },
  reactSeen: () => update(s => { s.reactSeen = reactsToMe().length; }, { reward: false }),
  giftSeen: () => update(s => { delete s.giftNew; }, { reward: false }),
  scrollDaily: () => { const e = document.querySelector('section.daily'); if (e) e.scrollIntoView({ block: 'start', behavior: 'smooth' }); },
  pushCardHide: () => { try { localStorage.setItem('mc-pushcard', today()); } catch (e) { /* sin almacenamiento */ } render(); },
  groupClaim: () => { const g = groupChallenge(); if (!g || !g.done || g.claimed) return; update(s => { s.groupWins[g.mon] = { ...GROUP_PRIZE }; }); toast(`+${GROUP_PRIZE.coins} monedas para ti. ¡Bien, equipo!`); },
  feedToggle: () => { ui.feedOpen = !ui.feedOpen; render(); },
  sortHome: () => { ui.sortHome = !ui.sortHome; render(); if (ui.sortHome) { const e = document.querySelector('.porder'); if (e) e.scrollIntoView({ block: 'center' }); } },
  homeMove: el => update(s => { const list = homePanels(), i = list.indexOf(el.dataset.k), j = i + +el.dataset.d; if (i < 0 || j < 0 || j >= list.length) return; [list[i], list[j]] = [list[j], list[i]]; s.homeOrder = list; }, { reward: false }),
  homeReset: () => update(s => { delete s.homeOrder; }, { reward: false }),
  sortCamps: () => { ui.sortCamps = !ui.sortCamps; render(); },
  campMove: el => update(s => {
    const i = s.campaigns.findIndex(c => c.id === el.dataset.id), j = i + +el.dataset.d;
    if (i < 0 || j < 0 || j >= s.campaigns.length) return;
    [s.campaigns[i], s.campaigns[j]] = [s.campaigns[j], s.campaigns[i]];
  }, { reward: false }),
  panelMove: el => update(s => {
    const c = s.campaigns.find(x => x.id === ui.view); if (!c) return;
    const list = campaignPanels(c), i = list.indexOf(el.dataset.k), j = i + +el.dataset.d;
    if (i < 0 || j < 0 || j >= list.length) return;
    [list[i], list[j]] = [list[j], list[i]]; c.panels = list;
  }, { reward: false }),
  panelReset: () => update(s => { const c = s.campaigns.find(x => x.id === ui.view); if (c) delete c.panels; }, { reward: false }),
  campEvolve: () => {
    const c = S.campaigns.find(x => x.id === ui.view), id = 'evo:' + (c && c.id);
    if (!c || bossFinite(c)) return;
    if (ui.armed !== id) { ui.armed = id; render(); return; }
    ui.armed = null;
    const next = evolveLevels(c); if (!next) return;
    update(() => { c.past = c.past || []; c.past.push({ stage: c.past.length + 1, at: today(), levels: c.levels }); c.levels = next; }, { reward: false });
    ui.bossHit = c.id; ui.mapSel = Object.assign(ui.mapSel || {}, { [c.id]: 0 }); render(); scrollTop0();
    setTimeout(() => { ui.bossHit = null; render(); toast(`🔥 ${bossArt(c).name} ha evolucionado`); }, 700);
    postFeed('level', `ha tumbado a su jefe y ahora va a por ${bossArt(c).name}`, 'evo:' + c.id + ':' + c.past.length);
  },
  campPause: () => update(s => { const c = s.campaigns.find(x => x.id === ui.view); if (c) c.paused = !c.paused; }, { reward: false }),
  planEdit: () => { ui.planEdit = !ui.planEdit; render(); },
  planSet: el => update(s => { s.plan = s.plan || {}; const k = el.dataset.k; if (k) s.plan[el.dataset.d] = k; else delete s.plan[el.dataset.d]; }, { reward: false }),
  planClear: () => update(s => { s.plan = {}; }, { reward: false }),
  ftab: el => { ui.ftab = el.dataset.k; render(); scrollTop0(); },
  campColor: el => update(s => { const c = s.campaigns.find(x => x.id === ui.view); if (c) c.color = el.dataset.k; }, { reward: false }),
  wPace: el => update(s => { s.weight.pace = +el.dataset.k || null; }, { reward: false }),
  wGoalEdit: () => { ui.wGoalEdit = !ui.wGoalEdit; render(); },
  wRange: el => { ui.wRange = el.dataset.k; render(); },
  delWeight: el => { ui.wlogOpen = true; const d = el.dataset.id.slice(2); confirmTwice(el.dataset.id, s => { s.weight.log = s.weight.log.filter(q => q.d !== d); if (!s.weight.log.length) s.weight.start = null; }); },
  setGoal: () => {
    const kg = num(document.getElementById('goal').value);
    if (!(kg >= 30 && kg <= 250)) { toast('Pon un peso entre 30 y 250 kg'); return; }
    ui.wGoalEdit = false; update(s => { s.weight.goal = kg; }); toast('Objetivo guardado');
  },
  // Marcar el día como entrenado: se pregunta cuánto rato, para que la XP sea justa (antes solo daba 5)
  toggleTrainedToday: () => {
    const d = logDate();
    if (S.train.includes(d)) { update(s => { s.train = s.train.filter(x => x !== d); s.sessions = s.sessions.filter(x => !(x.d === d && x.quick)); }); return; }
    const q = S.qmPref || { mins: 45, type: 'fuerza' }; ui.qmark = { mins: q.mins, type: qmType(q) }; render();
  },
  qmMins: el => { ui.qmark.mins = +el.dataset.k; render(); },
  qmType: el => { ui.qmark.type = el.dataset.k; ui.qmark.intSet = null; ui.qmark.int = qmAll()[el.dataset.k].int; render(); },
  qmPick: () => { ui.qmark.pick = !ui.qmark.pick; render(); },
  qmFav: el => { const k = el.dataset.k; update(s => { const f = s.qmFav || []; s.qmFav = f.includes(k) ? f.filter(x => x !== k) : [...f, k]; }, { reward: false }); if ((S.qmFav || []).includes(k)) ui.qmark.type = k; render(); },
  qmNew: () => {
    const i = document.getElementById('qm-new'), name = i ? i.value.trim().replace(/\s+/g, ' ') : '';
    if (!name) { if (i) i.focus(); return; }
    const k = 'c_' + normTxt(name).replace(/[^a-z0-9]+/g, '').slice(0, 20);
    update(s => { s.qmCustom = Object.assign({}, s.qmCustom, { [k]: { label: '⭐ ' + name.slice(0, 24), int: guessIntensity(name, []) } }); s.qmFav = [...new Set([...(s.qmFav || []), k])]; }, { reward: false });
    ui.qmark.type = k; render();
  },
  qmRounds: el => { const q = ui.qmark; q.rounds = Math.max(0, Math.min(12, (q.rounds || 0) + (+el.dataset.d))); render(); },
  // Abre la pestaña con el rato y la intensidad de la última vez ya puestos: si es igual, un toque más y listo
  quickTrained: () => { const q = S.qmPref || { mins: 45, type: 'fuerza' }; ui.qmark = { mins: q.mins, type: qmType(q) }; render(); },
  quickEdit: el => { const se = S.sessions.find(x => x.id === el.dataset.id); if (!se) return; ui.qmark = { mins: se.mins, type: qmType({ type: se.qtype, int: se.int }), edit: se.id }; render(); },
  qmDel: el => update(s => { const se = s.sessions.find(x => x.id === el.dataset.id); if (!se) return; s.sessions = s.sessions.filter(x => x !== se); if (!s.sessions.some(x => x.d === se.d)) s.train = s.train.filter(x => x !== se.d); }),
  qmSave: () => {
    const inp = document.querySelector('.qm-other input'), v = inp ? Math.round(+inp.value) : 0;
    if (v >= 5 && v <= 300) ui.qmark.mins = v;
    const d = logDate(), q = ui.qmark; ui.qmark = null;
    const all = qmAll(), t = qmType(q), name = all[t].label.replace(/^\S+ /, ''), rounds = COMBAT_RE.test(all[t].label) ? Math.min(12, q.rounds || 0) : 0;
    update(s => { s.qmPref = { mins: q.mins, type: t }; const id = q.edit || uid(); s.sessions = s.sessions.filter(x => x.id !== id); s.sessions.push({ id, d, routine: null, rname: name, ex: {}, mins: q.mins, note: '', activity: name, int: all[t].int, qtype: t, quick: true, ...(rounds ? { rounds } : {}) }); if (!s.train.includes(d)) { s.train.push(d); s.train.sort(); } });
    if (!q.edit) postFeed('workout', `ha hecho ${q.mins} min de ${name.toLowerCase()}${rounds ? ` · ${rounds} ${rounds === 1 ? 'round' : 'rounds'} de sparring` : ''}`, 'w:' + d + ':q' + S.sessions.filter(x => x.d === d && x.quick).length);
  },
  qmClose: () => { ui.qmark = null; render(); },
  logDay: el => { ui.logDay = +el.dataset.k; render(); if (ui.logDay) toast(`Apuntando para ${dayWord(ui.logDay)}`); },

  // Rutinas y sesiones
  startSession: el => {
    const r = S.routines.find(x => x.id === el.dataset.id);
    if (r && r.clase) { ui.startPick = false; actions.openLog(el); return; }
    ui.startPick = false; ui.editing = false;
    { const b = S.campaigns.find(c => c.tracker === 'body'); if (b) ui.view = b.id; }
    ui.draft = { routine: r.id, started: Date.now(), cur: 0, restSec: 90, ex: Object.fromEntries(r.exercises.map(x => [x.id, nextSession(x).rows])) };
    saveDraft(); render(); scrollTop0();
  },
  startFree: () => {
    ui.startPick = false; ui.editing = false; ui.freeAdd = { kind: 'auto' };
    { const b = S.campaigns.find(c => c.tracker === 'body'); if (b) ui.view = b.id; }
    ui.draft = { routine: FREE, list: [], started: Date.now(), cur: 0, restSec: 90, ex: {} };
    saveDraft(); render(); scrollTop0();
  },
  freeAddToggle: () => { ui.freeAdd = ui.freeAdd ? null : { kind: 'auto' }; render(); const i = document.getElementById('fa-q'); if (i) i.focus(); },
  freeKind: el => { ui.freeAdd.kind = el.dataset.k; const q = (document.getElementById('fa-q') || {}).value || ''; render(); const i = document.getElementById('fa-q'); if (i && q) { i.value = q; i.dispatchEvent(new Event('input')); } },
  freeAdd: el => { const x = findExercise(el.dataset.id); if (x) freePush(x); },
  freeAddNew: el => {
    const name = (el.dataset.k || (document.getElementById('fa-q') || {}).value || '').trim().slice(0, 40);
    if (!name) return;
    const known = myExercises().find(x => x.name.toLowerCase() === name.toLowerCase());
    if (known) { freePush(known); return; }
    const kind = ui.freeAdd && ui.freeAdd.kind !== 'auto' ? ui.freeAdd.kind : guessKind(name);
    const x = { id: uid(), name, kind, sets: 3, reps: kind === 'peso' ? [8, 12] : kind === 'reps' ? [8, 15] : undefined, step: kind === 'peso' ? 2.5 : undefined };
    update(s => {
      let other = s.routines.find(rr => rr.other);
      if (!other) { other = { id: uid(), name: 'Otros ejercicios', other: true, exercises: [] }; s.routines.push(other); }
      other.exercises.push(x);
    });
    freePush(findExercise(x.id) || x);
    toast(`${name} guardado en tu lista`);
  },
  freeRemove: el => {
    const d = ui.draft; d.list = (d.list || []).filter(id => id !== el.dataset.x); delete d.ex[el.dataset.x];
    d.cur = Math.max(0, Math.min(d.cur, d.list.length - 1)); saveDraft(); render();
  },
  discardSession: () => {
    if (ui.armed !== 'session') { ui.armed = 'session'; render(); return; }
    ui.armed = null; ui.draft = null; ui.exForm = null; saveDraft(); render();
  },
  addSet: el => {
    const rows = ui.draft.ex[el.dataset.x], x = sessionRoutine().exercises.find(e => e.id === el.dataset.x);
    rows.push(rows.length ? Object.assign({}, rows[rows.length - 1], { done: false }) : blankSet(x));
    saveDraft(); render();
  },
  pickInvite: el => {
    const it = inviteOf(el.dataset.k);
    if (coins() < it.cost) { toast(`Te faltan ${it.cost - coins()} monedas`); return; }
    ui.invite = ui.invite && ui.invite.key === it.key ? null : { key: it.key, to: null }; render();
  },
  pickInviter: el => { ui.invite.to = el.dataset.id; ui.armed = null; render(); },
  buyAvatar: async el => {
    if (!cloud.user) return;
    if (!Character.upgrade(S.look).gen) { toast('Elige arriba si eres chica o chico'); return; }
    if (coins() < avatarCost()) { toast(`Te faltan ${avatarCost() - coins()} monedas`); return; }
    if (ui.armed !== 'buy:avatar') { ui.armed = 'buy:avatar'; render(); return; }
    ui.armed = null; el.disabled = true;
    if (!(await requestAvatar(S.avatarUrl ? 'cambio' : 'nuevo'))) el.disabled = false;
  },
  avatarsForAll: async el => {
    if (!ui.isAdmin) return;
    if (ui.armed !== 'avatarsForAll') { ui.armed = 'avatarsForAll'; el.textContent = '¿Seguro? Se pedirá uno por cada jugador sin personaje'; return; }
    ui.armed = null; el.disabled = true;
    const people = (ui.ranking || []).filter(r => r.look && !r.look.avatar && r.user_id !== cloud.user.id);
    let ok = 0;
    for (const r of people) {
      const look = Object.assign({}, r.look); delete look.items; delete look.avatar;
      const { error } = await cloud.client.from('avatar_requests').insert({ user_id: r.user_id, name: r.name || '', spec: Object.assign({}, Character.upgrade(look), { items: r.look.items || [], kind: 'nuevo' }), prompt: lookToPrompt(look, r.look.items || []), cost: 0 });
      if (!error) ok++;
    }
    toast(ok ? `🎨 Pedidos ${ok} personajes. Se irán generando en tu ordenador` : 'No se pudo pedir ninguno (¿falta el SQL nuevo?)');
    el.disabled = false;
  },
  buyInvite: async el => {
    const inv = ui.invite, it = inviteOf(inv && inv.key), f = (ui.ranking || []).find(r => r.user_id === (inv && inv.to));
    if (!inv || !f || coins() < it.cost) return;
    if (ui.armed !== 'buy:invite') { ui.armed = 'buy:invite'; render(); return; }
    ui.armed = null; el.disabled = true;
    const { data, error } = await cloud.client.from('vouchers').insert({ from_id: cloud.user.id, to_id: f.user_id, from_name: S.name, to_name: f.name, reward: it.key, cost: it.cost }).select().maybeSingle();
    if (error) { toast(missingTable(error) ? 'Falta activar las invitaciones en Supabase' : 'No se pudo canjear'); el.disabled = false; return; }
    update(s => { s.purchases.push({ id: uid(), name: `${it.name} con ${f.name}`, cost: it.cost, d: today(), voucher: data && data.id }); }, { reward: false });
    ui.invite = null; toast(`🎁 Vale enviado: ${f.name} te invita ${it.verb}`); loadVouchers();
    notify(f.user_id, 'invite', `🎁 ${S.name} ha canjeado un vale`, `Te toca invitarle ${it.verb}.`);
  },
  voucherDone: async el => {
    const v = (ui.vouchers || []).find(x => String(x.id) === el.dataset.id); if (!v) return;
    const { error } = await cloud.client.from('vouchers').update({ status: 'done', done_at: new Date().toISOString() }).eq('id', v.id);
    if (error) { toast('No se pudo'); return; }
    v.status = 'done';
    if (!S.vouchersDone[v.id]) { S.vouchersDone[v.id] = 'thanks'; const bonus = Math.round(v.cost * THANKS); update(s => { s.coinLog.push({ id: uid(), d: today(), amount: bonus, note: `Gracias por invitar a ${v.from_name}` }); }, { reward: false }); toast(`¡Bien hecho! +${bonus} monedas`); }
    postFeed('invite', `ha invitado a ${v.from_name} ${inviteOf(v.reward).verb}`, 'voucher:' + v.id);
    notify(v.from_id, 'invite', `🎉 ${S.name} ha cumplido tu vale`, `Ya te ha invitado ${inviteOf(v.reward).verb}. ¡Disfrútalo!`);
    loadVouchers();
  },
  deleteVoucher: async el => {
    const v = (ui.vouchers || []).find(x => String(x.id) === el.dataset.id); if (!v) return;
    if (ui.armed !== 'v' + v.id) { ui.armed = 'v' + v.id; el.textContent = '¿Seguro? Se le devuelven'; return; }
    ui.armed = null;
    const { error } = await cloud.client.from('vouchers').update({ status: 'declined' }).eq('id', v.id);
    if (error) toast('No se pudo'); else loadVouchers();
  },
  installApp: async () => { if (!installPrompt) return; installPrompt.prompt(); try { await installPrompt.userChoice; } catch (e) { /* cancelado */ } installPrompt = null; render(); },
  hideInstall: () => { try { localStorage.setItem('modo-campana-instalar', 'no'); } catch (e) { /* sin almacenamiento */ } render(); toast('Lo tienes en tu perfil, en Avisos, por si cambias de idea'); },
  retrySync: () => { if (cloud.user) { toast('Reintentando…'); schedulePush(0); } },
  pushOn: () => enablePush(),
  pushOff: () => disablePush(),
  pushKind: el => { const k = el.dataset.k; avisos.kinds = avisos.kinds.includes(k) ? avisos.kinds.filter(x => x !== k) : [...avisos.kinds, k]; savePushLocal(); pushSync(true); render(); },
  pushTest: async () => {
    try { const reg = await navigator.serviceWorker.ready; await reg.showNotification('🔔 Así te llegarán los avisos', { body: 'Todo listo. Te avisaré cuando haga falta.', icon: 'icons/icon-192.png', badge: 'icons/favicon.png' }); }
    catch (e) { toast('No se pudo mostrar el aviso'); }
  },
  toggleRival: el => {
    const id = el.dataset.id;
    update(s => { s.rivals = s.rivals.includes(id) ? s.rivals.filter(x => x !== id) : [...s.rivals, id]; if (s.rivals.length) s.rivalsOnly = true; }, { reward: false });
  },
  rivalsOnly: el => update(s => { s.rivalsOnly = el.dataset.k === '1'; }, { reward: false }),
  buyShield: () => {
    if (S.shields >= SHIELD_MAX || coins() < SHIELD_COST) return;
    if (ui.armed !== 'buy:shield') { ui.armed = 'buy:shield'; render(); return; }
    ui.armed = null;
    update(s => { s.shields++; s.purchases.push({ id: uid(), name: 'Escudo de racha', cost: SHIELD_COST, d: today() }); }, { reward: false });
    toast('🛡️ Escudo listo. Tu racha está protegida');
  },
  duelMetric: el => { ui.duelForm.metric = el.dataset.k; render(); },
  fitWeeks: el => { const f = captureFitForm(); f.weeks = +el.dataset.k; f.end = ''; render(); },
  fitGoalChip: el => { const box = el.closest('.fit-goal'), h = box && box.querySelector(`input[type=hidden][data-g="${el.dataset.k}"]`); if (h) h.value = el.dataset.v; box.querySelectorAll(`[data-act=fitGoalChip][data-k="${el.dataset.k}"]`).forEach(b => b.setAttribute('aria-pressed', String(b === el))); },
  fitPart: el => { const f = captureFitForm(); const k = el.dataset.k; f.parts = f.parts.includes(k) ? f.parts.filter(x => x !== k) : Object.keys(FIT_PARTS).filter(x => x === k || f.parts.includes(x)); render(); },
  fgNew: () => { ui.fitNew = {}; render(); const n = document.getElementById('fg-name'); if (n) n.focus(); },
  fgNewClose: () => { ui.fitNew = null; render(); },
  fgMember: el => { const f = fgCapture(), k = el.dataset.k; f.members = f.members.includes(k) ? f.members.filter(x => x !== k) : [...f.members, k].slice(0, 11); render(); },
  fgWeeks: el => { const f = fgCapture(); f.weeks = +el.dataset.k; f.end = ''; render(); },
  fgPart: el => { const f = fgCapture(), k = el.dataset.k; f.parts = f.parts.includes(k) ? f.parts.filter(x => x !== k) : Object.keys(FIT_PARTS).filter(x => x === k || f.parts.includes(x)); render(); },
  fgStake: el => { const f = fgCapture(); f.stake = +el.dataset.k; render(); },
  fgCreate: async el => {
    const f = fgCapture();
    if (!f.members.length) { toast('Elige al menos a una persona'); return; }
    if (!f.parts.length) { toast('Elige al menos una cosa que cuente'); return; }
    if (f.end && f.end < addDays(today(), 14)) { toast('La fecha tiene que ser de aquí a 2 semanas como mínimo'); return; }
    if (coins() < f.stake) { toast(`Necesitas ${f.stake} monedas`); return; }
    const rg = readFitGoal(document.querySelector('.fg-new .fit-goal'), f.parts); if (rg.err) { toast(rg.err); return; }
    el.disabled = true;
    const members = [cloud.user.id, ...f.members], names = {}; members.forEach(id => { names[id] = id === cloud.user.id ? S.name : ((ui.ranking || []).find(r => r.user_id === id) || {}).name || ''; });
    const config = { name: (f.name || '').trim().slice(0, 40) || 'Reto de forma', parts: f.parts, weeks: f.weeks, bet: (f.bet || '').trim().slice(0, 60), ...(f.end ? { end: f.end } : {}) };
    const start = today(), end = fitEndFor(config, start);
    const { data: g, error } = await cloud.client.from('fit_groups').insert({ created_by: cloud.user.id, members, names, config, stake: f.stake, start_day: start, end_day: end }).select('*').single();
    if (error) { toast(missingTable(error) ? 'Falta activar los retos en grupo en Supabase (supabase/retos_grupo.sql)' : 'No se pudo crear el reto'); el.disabled = false; return; }
    update(s => { s.fitGoals = Object.assign({}, s.fitGoals, { [g.id]: rg.g }); }, { reward: false });
    await cloud.client.from('fit_entries').insert({ group_id: g.id, user_id: cloud.user.id, status: 'in' });
    ui.fitNew = null; toast(`💪 Reto «${config.name}» creado`); loadFitGroups();
    f.members.forEach(id => notify(id, 'duel', `💪 ${S.name} te invita al reto «${config.name}»`, `Reto de forma entre ${members.length} hasta el ${shortDate(addDays(end, -1))}. Cada uno con sus objetivos. ¿Te apuntas?`));
  },
  fgJoin: async el => {
    const G = (ui.fitGroups || []).find(x => x.g.id === el.dataset.id); if (!G) return;
    if (coins() < G.g.stake) { toast(`Necesitas ${G.g.stake} monedas para apuntarte`); return; }
    const rg = readFitGoal(el.closest('.duel').querySelector('.fit-goal'), fitCfg(G.g).parts); if (rg.err) { toast(rg.err); return; }
    update(s => { s.fitGoals = Object.assign({}, s.fitGoals, { [G.g.id]: rg.g }); }, { reward: false });
    const { error } = await cloud.client.from('fit_entries').upsert({ group_id: G.g.id, user_id: cloud.user.id, status: 'in', updated_at: new Date().toISOString() });
    if (error) { toast('No se pudo apuntar'); return; }
    ui.fgRejoin = null; toast('💪 ¡Dentro! Apunta tu medición de partida'); loadFitGroups();
    notify(G.g.created_by, 'duel', `💪 ${S.name} se ha apuntado a «${fitCfg(G.g).name}»`, 'Ya sois uno más en el reto.');
  },
  fgOut: async el => { const { error } = await cloud.client.from('fit_entries').upsert({ group_id: el.dataset.id, user_id: cloud.user.id, status: 'out', updated_at: new Date().toISOString() }); if (error) toast('No se pudo'); else loadFitGroups(); },
  fgOpen: el => { ui.fgOpen = Object.assign({}, ui.fgOpen); ui.fgOpen[el.dataset.id] = ui.fgOpen[el.dataset.id] === el.dataset.k ? null : el.dataset.k; render(); },
  fgGoalSave: el => { const G = (ui.fitGroups || []).find(x => x.g.id === el.dataset.id); if (!G) return; const rg = readFitGoal(el.closest('.duel').querySelector('.fit-goal'), fitCfg(G.g).parts); if (rg.err) { toast(rg.err); return; } update(s => { s.fitGoals = Object.assign({}, s.fitGoals, { [G.g.id]: rg.g }); }, { reward: false }); ui.fitGoalEdit = null; syncFitGroups(); render(); toast('Objetivos guardados'); },
  deleteFitGroup: async el => { const id = el.dataset.id; if (ui.armed !== 'fg:' + id) { ui.armed = 'fg:' + id; render(); return; } ui.armed = null; const { error } = await cloud.client.from('fit_groups').update({ status: 'cancelled' }).eq('id', id); if (error) toast('No se pudo cancelar'); else { toast('Reto cancelado'); loadFitGroups(); } },
  fOpen: () => { ui.fPrev = ui.view; ui.view = 'food'; ui.fdBack = 0; loadFoodBase().then(() => render()); render(); scroller().scrollTop = 0; },
  fBack: () => { stopScan(); ui.fsheet = null; ui.view = ui.fPrev && ui.fPrev !== 'food' ? ui.fPrev : 'home'; render(); },
  fAddQuick: () => { actions.fOpen(); ui.fsheet = { type: 'add', meal: mealNow(), q: '' }; render(); setTimeout(() => { const i = document.getElementById('fs-q'); if (i) i.focus(); }, 60); },
  fScanQuick: () => { actions.fOpen(); ui.fsheet = { type: 'scan', meal: mealNow() }; render(); setTimeout(startScan, 80); },
  fDay: el => { ui.fdBack = Math.max(0, (ui.fdBack || 0) + (+el.dataset.d)); render(); },
  fAdd: el => { loadFoodBase().then(() => { if (ui.fsheet && ui.fsheet.type === 'add') { const r = document.getElementById('fs-res'); if (r) r.innerHTML = foodResultsHTML(); } }); ui.fsheet = { type: 'add', meal: el.dataset.k, q: '' }; render(); setTimeout(() => { const i = document.getElementById('fs-q'); if (i) i.focus(); }, 60); },
  fClose: () => { stopScan(); ui.fsheet = null; render(); },
  fSheet: el => { stopScan(); ui.fsheet = { type: el.dataset.k, meal: (ui.fsheet && ui.fsheet.meal) || mealNow() }; render(); },
  fOff: async () => { const sh = ui.fsheet; if (!sh || !(sh.q || '').trim()) return; sh.off = 'loading'; const box = document.getElementById('fs-res'); if (box) box.innerHTML = foodResultsHTML(); try { sh.off = await offSearch(sh.q.trim()); sh.off.forEach(f => { food().cacheTmp = Object.assign({}, food().cacheTmp, { [f.id]: f }); }); } catch (e) { sh.off = 'error'; } if (ui.fsheet === sh) { const b = document.getElementById('fs-res'); if (b) b.innerHTML = foodResultsHTML(); } },
  fPick: el => { const id = el.dataset.id, tmp = (food().cacheTmp || {})[id]; if (tmp && !getFood(id)) rememberOff(tmp); openFood(id, (ui.fsheet && ui.fsheet.meal) || mealNow()); },
  fEdit: el => { const it = fDay(fDate()).items.find(x => x.id === el.dataset.id); if (!it) return; if (it.fid && getFood(it.fid)) { openFood(it.fid, it.meal, it.id); return; } ui.fsheet = { type: 'food', fid: null, fobj: { id: 'q', name: it.name, per: scaleNut(it.n, it.grams > 0 ? 100 / it.grams * 100 : 100), por: [] }, meal: it.meal, edit: it.id, qty: it.grams || 100, u: 0, quick: true }; render(); },
  fMeal: el => { ui.fsheet.meal = el.dataset.k; document.querySelectorAll('[data-act=fMeal]').forEach(b => b.setAttribute('aria-pressed', String(b === el))); },
  fSave: () => {
    const sh = ui.fsheet, f = getFood(sh.fid) || sh.fobj; if (!f) return;
    const u = unitsFor(f)[sh.u || 0] || { n: 'g', g: 1 }, q = +sh.qty || 0;
    if (!(q > 0)) { toast('Pon una cantidad'); return; }
    const un = u.n.replace(/\s*\(.*$/, ''), grams = q * u.g, qtyTxt = u.n === 'g' ? `${r1(q)} g` : `${r1(q)} ${un}${q !== 1 && !/ /.test(un) ? (/[aeiou]$/.test(un) ? 's' : 'es') : ''} · ${Math.round(grams)} g`;
    if (sh.quick) { const n = scaleNut(f.per, grams); update(s => { const day = s.food.days[fDate()]; if (day) day.items = day.items.map(x => x.id === sh.edit ? Object.assign({}, x, { meal: sh.meal, grams, n, qtyTxt }) : x); }, { reward: false }); }
    else foodAddItem(f, grams, sh.meal, qtyTxt, sh.edit);
    const was = sh.edit; ui.fsheet = null; render(); toast(was ? 'Guardado' : `${f.name} añadido`);
  },
  deleteFoodItem: () => { const sh = ui.fsheet; if (ui.armed !== 'fi:' + sh.edit) { ui.armed = 'fi:' + sh.edit; render(); return; } ui.armed = null; update(s => { const day = s.food.days[fDate()]; if (day) day.items = day.items.filter(x => x.id !== sh.edit); }, { reward: false }); ui.fsheet = null; render(); },
  fQuick: () => { ui.fsheet = { type: 'quick', meal: ui.fsheet.meal }; render(); },
  fCreate: el => { const sh = ui.fsheet || {}; ui.fsheet = { type: 'create', meal: sh.meal || mealNow(), q: sh.q || '', id: el && el.dataset && el.dataset.id || null, code: sh.code }; render(); },
  deleteMyFood: el => { const id = el.dataset.id; if (ui.armed !== 'mf:' + id) { ui.armed = 'mf:' + id; render(); return; } ui.armed = null; update(s => { delete s.food.foods[id]; s.food.recent = s.food.recent.filter(x => x !== id); }, { reward: false }); ui.fsheet = { type: 'mine' }; render(); },
  fRecipeNew: () => { loadFoodBase(); ui.fsheet = { type: 'recipe', meal: (ui.fsheet && ui.fsheet.meal) || mealNow(), r: { name: '', serv: 2, cooked: '', ing: [] }, q: '' }; render(); },
  fRecipeEdit: el => { const r = food().recipes[el.dataset.id]; if (!r) return; ui.fsheet = { type: 'recipe', meal: ui.fsheet.meal, r: JSON.parse(JSON.stringify(Object.assign({ id: el.dataset.id }, r))), q: '' }; render(); },
  fRecipeAdd: el => { const sh = ui.fsheet, f = getFood(el.dataset.id); if (!f) return; recipeCapture(); const g = f.por && f.por[0] ? f.por[0].g : 100; sh.r.ing.push({ fid: f.id, name: f.name, g, n: scaleNut(f.per, g), per: f.per }); sh.q = ''; render(); },
  fRecipeDel: el => { recipeCapture(); ui.fsheet.r.ing.splice(+el.dataset.k, 1); render(); },
  fRecipeSave: () => {
    const sh = ui.fsheet; recipeCapture(); const r = sh.r;
    if (!r.name.trim()) { toast('Ponle nombre a la receta'); return; }
    if (!r.ing.length) { toast('Añade al menos un ingrediente'); return; }
    const id = r.id || 'r' + uid();
    update(s => { s.food.recipes[id] = { name: r.name.trim().slice(0, 50), serv: Math.max(1, Math.round(+r.serv || 1)), cooked: +r.cooked > 0 ? +r.cooked : null, ing: r.ing.map(x => ({ fid: x.fid, name: x.name, g: +x.g || 0, n: x.n })) }; }, { reward: false });
    toast('Receta guardada'); openFood(id, sh.meal);
  },
  deleteRecipe: el => { const id = el.dataset.id; if (ui.armed !== 'rc:' + id) { ui.armed = 'rc:' + id; render(); return; } ui.armed = null; update(s => { delete s.food.recipes[id]; s.food.recent = s.food.recent.filter(x => x !== id); }, { reward: false }); ui.fsheet = { type: 'mine' }; render(); },
  fProf: el => { goalCapture(); ui.fsheet.pr[el.dataset.k] = el.dataset.v; render(); },
  fGoalUse: () => { goalCapture(); const pr = Object.assign({}, food().prof, ui.fsheet.pr), res = calcGoal(pr); if (!res) return; update(s => { s.food.prof = pr; s.food.goal = { kcal: res.kcal, p: res.p, c: res.c, g: res.g, fib: res.fib, water: res.water }; }, { reward: false }); ui.fsheet = null; render(); toast('Objetivos guardados'); },
  fWater: el => update(s => { const d = fDate(), day = s.food.days[d] = s.food.days[d] || { items: [], water: 0 }; day.water = Math.max(0, (day.water || 0) + (+el.dataset.d)); }, { reward: false }),
  fCopyMeal: el => { const k = el.dataset.k, src = fDay(addDays(fDate(), -1)).items.filter(x => x.meal === k); update(s => { const d = fDate(), day = s.food.days[d] = s.food.days[d] || { items: [], water: 0 }; src.forEach(x => day.items.push(Object.assign({}, x, { id: uid(), at: Date.now() }))); }, { reward: false }); toast(`Copiado: ${src.length} ${src.length === 1 ? 'cosa' : 'cosas'}`); },
  fCopyDay: () => { const src = fDay(addDays(fDate(), -1)).items; update(s => { const d = fDate(), day = s.food.days[d] = s.food.days[d] || { items: [], water: 0 }; src.forEach(x => day.items.push(Object.assign({}, x, { id: uid(), at: Date.now() }))); }, { reward: false }); toast('Día copiado'); },
  fScan: () => { ui.fsheet = { type: 'scan', meal: ui.fsheet.meal }; render(); setTimeout(startScan, 80); },
  fCodeGo: () => { const i = document.getElementById('f-code'); stopScan(); lookupCode(i ? i.value : ''); },
  macPrompt: () => { const txt = macPrompt(), t = document.getElementById('mac-text'); if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(() => toast('Instrucciones copiadas'), () => { if (t) { t.value = txt; t.select(); } }); else if (t) { t.value = txt; t.select(); } },
  macPasteFill: () => { const t = document.getElementById('mac-text'); let list; try { list = macParse(t ? t.value : ''); } catch (e) { toast(e.message); return; } if (!list.length) { toast('No veo comidas con macros en el texto'); return; } quickItems(list, mealNow()); ui.fsheet = null; render(); toast(`Añadido: ${list.length} ${list.length === 1 ? 'cosa' : 'cosas'}`); },
  fitGoalSave: el => { const d = (ui.duels || []).find(x => String(x.id) === el.dataset.id); if (!d) return; const rg = readFitGoal(el.closest('.duel').querySelector('.fit-goal'), fitCfg(d).parts); if (rg.err) { toast(rg.err); return; } update(s => { s.fitGoals = Object.assign({}, s.fitGoals, { [d.id]: rg.g }); }, { reward: false }); ui.fitGoalEdit = null; syncDuels(); render(); toast('Objetivos guardados'); },
  fitGoalOpen: el => { ui.fitGoalEdit = ui.fitGoalEdit === el.dataset.id ? null : el.dataset.id; render(); },
  fitLogOpen: el => { ui.fitLog = ui.fitLog === el.dataset.id ? null : el.dataset.id; render(); },
  duelStake: el => { ui.duelForm.stake = +el.dataset.k; render(); },
  challenge: async el => {
    const r = (ui.ranking || []).find(x => x.user_id === el.dataset.id), f = ui.duelForm;
    if (!r || !cloud.user || coins() < f.stake) return;
    el.disabled = true;
    const fit = f.metric === 'forma';
    let cfg = null, goal = null;
    if (fit) {
      const fc = captureFitForm();
      cfg = { weeks: fc.weeks, parts: fc.parts, bet: (fc.bet || '').trim().slice(0, 60) };
      if (fc.end) { if (fc.end < addDays(today(), 14)) { toast('La fecha tiene que ser de aquí a 2 semanas como mínimo'); el.disabled = false; return; } cfg.end = fc.end; }
      if (!cfg.parts.length) { toast('Elige al menos una cosa que cuente'); el.disabled = false; return; }
      const rg = readFitGoal(document.querySelector('.duel-form .fit-goal'), cfg.parts); if (rg.err) { toast(rg.err); el.disabled = false; return; } goal = rg.g;
    }
    const { data: ins, error } = await cloud.client.from('duels').insert(Object.assign({ challenger: cloud.user.id, opponent: r.user_id, challenger_name: S.name, opponent_name: r.name, metric: f.metric, stake: f.stake }, fit ? { config: cfg } : {})).select('id').single();
    if (!error && fit && ins) update(s => { s.fitGoals = Object.assign({}, s.fitGoals, { [ins.id]: goal }); }, { reward: false });
    if (error) { toast(missingTable(error) ? 'Falta activar los duelos en Supabase' : fit && (missingColumn(error) || /check|violates/i.test(error.message || '')) ? 'Falta activar los retos de forma en Supabase (supabase/retos_forma.sql)' : 'No se pudo enviar el reto'); el.disabled = false; return; }
    toast(`⚔️ Reto enviado a ${r.name}`); loadDuels();
    notify(r.user_id, 'duel', fit ? `💪 ${S.name} te reta a ver quién se pone más en forma` : `⚔️ ${S.name} te reta a un duelo`, fit ? `${cfg.end ? `Hasta el ${shortDate(cfg.end)}` : `${cfg.weeks} semanas`}, cada uno con sus objetivos: ${cfg.parts.map(k => FIT_PARTS[k].name.toLowerCase()).join(', ')}${cfg.bet ? `. El que pierda: ${cfg.bet}` : ''}. ¿Aceptas?` : `La semana del lunes ${shortDate(nextMonday())}, a ${DUEL_METRIC[f.metric].desc}${f.stake ? ` con ${f.stake} monedas en juego` : ''}. ¿Aceptas?`);
  },
  acceptDuel: async el => {
    const d = (ui.duels || []).find(x => String(x.id) === el.dataset.id); if (!d) return;
    if (coins() < d.stake) { toast(`Necesitas ${d.stake} monedas para aceptar`); return; }
    if (isFit(d)) { const rg = readFitGoal(el.closest('.duel').querySelector('.fit-goal'), fitCfg(d).parts); if (rg.err) { toast(rg.err); return; } update(s => { s.fitGoals = Object.assign({}, s.fitGoals, { [d.id]: rg.g }); }, { reward: false }); }
    const start = isFit(d) ? today() : nextMonday(), patch = { status: 'active', start_day: start, end_day: isFit(d) ? fitEndFor(fitCfg(d), start) : addDays(start, 7), challenger_score: 0, opponent_score: 0 };
    const { error } = await cloud.client.from('duels').update(patch).eq('id', d.id);
    if (error) { toast('No se pudo aceptar'); return; }
    Object.assign(d, patch); toast(isFit(d) ? `💪 ¡Reto aceptado! Empieza hoy. Apunta tu peso${fitCfg(d).parts.includes('grasa') ? ' y tu % de grasa' : ''}` : `⚔️ ¡Duelo aceptado! Empieza el lunes ${shortDate(start)}`); syncDuels(); render();
    notify(d.challenger, 'duel', isFit(d) ? `💪 ${S.name} ha aceptado el reto de forma` : `⚔️ ${S.name} ha aceptado tu duelo`, isFit(d) ? `Empieza hoy y acaba el ${shortDate(addDays(patch.end_day, -1))}. Apunta tu medición de partida.` : `Empieza el lunes ${shortDate(start)} y dura toda la semana.`);
  },
  declineDuel: async el => {
    const d = (ui.duels || []).find(x => String(x.id) === el.dataset.id); if (!d) return;
    const { error } = await cloud.client.from('duels').update({ status: iAmChallenger(d) ? 'cancelled' : 'declined' }).eq('id', d.id);
    if (error) toast('No se pudo'); else loadDuels();
  },
  react: async el => {
    if (!cloud.user || !ui.feed) return;
    const f = ui.feed.find(x => String(x.id) === el.dataset.id), e = el.dataset.k; if (!f) return;
    f.feed_reactions = f.feed_reactions || [];
    const mine = f.feed_reactions.some(r => r.emoji === e && r.user_id === cloud.user.id);
    f.feed_reactions = mine ? f.feed_reactions.filter(r => !(r.emoji === e && r.user_id === cloud.user.id)) : [...f.feed_reactions, { user_id: cloud.user.id, emoji: e }];
    render();
    const q = cloud.client.from('feed_reactions');
    const { error } = mine ? await q.delete().eq('feed_id', f.id).eq('user_id', cloud.user.id).eq('emoji', e) : await q.insert({ feed_id: f.id, user_id: cloud.user.id, emoji: e });
    if (error) { toast('No se pudo reaccionar'); loadFeed(); }
    else if (!mine) notify(f.user_id, 'react', `${e} A ${S.name} le mola tu logro`, `${f.text.charAt(0).toUpperCase() + f.text.slice(1)}`.replace(/^Ha /, 'Has '));
  },
  openRoutine: el => { ui.view = 'rt:' + el.dataset.id; ui.editing = false; ui.exForm = null; render(); scrollTop0(); },
  moveExercise: el => update(s => { const r = s.routines.find(x => x.id === el.dataset.r), i = r.exercises.findIndex(x => x.id === el.dataset.id), j = i + (+el.dataset.d); if (j < 0 || j >= r.exercises.length) return; [r.exercises[i], r.exercises[j]] = [r.exercises[j], r.exercises[i]]; }, { reward: false }),
  rtOpen: el => { ui.rtOpen = el.dataset.id; ui.exForm = null; render(); },
  dailyForm: () => { ui.dailyForm = ui.dailyForm ? null : { emoji: '💊', name: '', hour: null }; render(); const i = document.getElementById('di-name'); if (i) i.focus(); },
  dailyPreset: el => { const [e, n] = el.dataset.k.split('|'); Object.assign(ui.dailyForm, { emoji: e, name: n }); render(); },
  dailyEmoji: el => { const i = document.getElementById('di-name'); ui.dailyForm.name = i ? i.value : ui.dailyForm.name; ui.dailyForm.emoji = el.dataset.k; render(); },
  dailySave: () => {
    const name = (document.getElementById('di-name').value || '').trim(), h = document.getElementById('di-hour').value;
    if (!name) { toast('Escribe qué tienes que hacer'); return; }
    const item = { id: uid(), name: name.slice(0, 40), emoji: ui.dailyForm.emoji || '✅', hour: h === '' ? null : +h };
    ui.dailyForm = null;
    update(s => { s.dailyItems.push(item); }, { reward: false });
    toast(item.hour != null ? `Añadido. ${avisos.endpoint ? `Te avisaré a las ${item.hour}:00 si no lo has marcado` : 'Activa los avisos en tu perfil para que te recuerde'}` : 'Añadido a «Cada día»');
  },
  dayCheck: el => {
    const c = findCampaign(el.dataset.id), cfg = c && dayCheckOf(c); if (!cfg) return;
    const before = boss(c);
    update(s => {
      const date = logDate(), days = (c.checkDays = c.checkDays || []), on = !days.includes(date);
      const bumps = (c.checkBumps = c.checkBumps || {}), all = c.levels.flatMap(l => l.missions);
      if (on) {
        days.push(date);
        bumps[date] = all.filter(m => m.type === 'count' && cfg.match.test(m.name) && m.count < m.target).map(m => { m.count++; countLog(m, 1, date); logActivity(s, c.id, 1); if (m.count >= m.target) m.doneAt = Date.now(); return m.id; });
      } else {
        // Al desmarcar se deshace solo lo que sumó ese check
        days.splice(days.indexOf(date), 1);
        (bumps[date] || []).forEach(id => { const m = all.find(x => x.id === id); if (m && m.count > 0) { m.count--; countLog(m, -1, date); logActivity(s, c.id, -1); } });
        delete bumps[date];
      }
    });
    const after = boss(c);
    if (c.tracker !== 'body' && before && after && !after.defeated && after.pts < before.pts) setTimeout(() => toast(`💥 −${before.pts - after.pts} a ${bossArt(c).name}`), 900);
  },
  dailyToggle: el => update(s => { const d = logDate(), list = (s.dailyDone[d] = s.dailyDone[d] || []), i = list.indexOf(el.dataset.id); if (i >= 0) list.splice(i, 1); else list.push(el.dataset.id); if (!list.length) delete s.dailyDone[d]; }),
  dailyEdit: () => { ui.dailyEdit = !ui.dailyEdit; ui.dailyForm = null; render(); },
  dailyDelete: el => confirmTwice(el.dataset.id, s => { s.dailyItems = s.dailyItems.filter(i => i.id !== el.dataset.id); }),
  openRoutineTpl: () => { ui.routineTpl = true; render(); loadSharedRoutines(); },
  tplCat: el => { ui.tplCat = el.dataset.k; render(); },
  copyRoutine: el => {
    const p = (ui.sharedRoutines || []).find(x => x.user_id === el.dataset.id), r = p && (p.routines || [])[+el.dataset.k]; if (!r) return;
    const id = uid(); ui.routineTpl = false; ui.view = 'rt:' + id; ui.editing = false;
    update(s => { s.routines.push({ id, from: p.user_id + ':' + r.name, name: `${r.name} (de ${p.name})`.slice(0, 40), exercises: (r.ex || []).map(x => Object.assign(exercise(x.name, x.sets || 3, x.repMin || 0, x.repMax || 0, x.kind || 'reps', x.step || 2.5), x.startKg ? { startKg: x.startKg } : {})) }); }, { reward: false });
    scrollTop0(); toast(`Rutina de ${p.name} copiada. Ya es tuya: cámbiala como quieras`);
  },
  toggleShareRoutines: () => update(s => { s.shareRoutines = s.shareRoutines === false; }, { reward: false }),
  addRoutineTpl: el => {
    const t = ROUTINE_TEMPLATES.find(x => x.key === el.dataset.k); if (!t || S.routines.some(r => r.tpl === t.key)) return;
    const id = uid(); ui.routineTpl = false; ui.view = 'rt:' + id; ui.editing = false;
    update(s => { s.routines.push(Object.assign({ id, tpl: t.key, name: t.name.replace('Calistenia · ', 'Cali · '), exercises: t.ex() }, t.clase ? { clase: JSON.parse(JSON.stringify(t.clase)) } : {})); }, { reward: false });
    toast(`${t.emoji} Rutina «${t.name}» añadida`);
  },
  openStart: () => { ui.startPick = true; render(); },
  toClase: el => update(s => { const r = s.routines.find(x => x.id === el.dataset.id); if (r && !r.clase) r.clase = { act: r.name, int: guessIntensity(r.name), plan: [['Calentamiento', 10], ['Clase', 40], ['Estiramientos', 10]] }; }, { reward: false }),
  claseNo: el => update(s => { s.claseNo = [...(s.claseNo || []), el.dataset.id]; }, { reward: false }),
  claseAdd: el => update(s => { const r = s.routines.find(x => x.id === el.dataset.id); if (r && r.clase) r.clase.plan.push(['Nuevo bloque', 10]); }, { reward: false }),
  claseDel: el => update(s => { const r = s.routines.find(x => x.id === el.dataset.id); if (r && r.clase && r.clase.plan.length > 1) r.clase.plan.splice(+el.dataset.k, 1); }, { reward: false }),
  openLog: el => {
    const r = (el && el.dataset && el.dataset.id && S.routines.find(x => x.id === el.dataset.id)) || S.routines[0];
    ui.qlog = { day: ui.logDay || 0, mode: r ? 'routine' : 'activity', routine: r ? r.id : null, activity: '', mins: '', note: '', ex: {}, skip: {}, extra: [], adding: false, addKind: 'reps' };
    if (r) r.exercises.forEach(x => { ui.qlog.ex[x.id] = nextSession(x).rows; });
    if (r && r.clase) Object.assign(ui.qlog, { mins: String(claseDefault(r)), int: r.clase.int });
    render();
  },
  closeSheet: () => {
    const sh = document.querySelector('.sheet');
    const done = () => { ui.qlog = null; ui.startPick = false; ui.routineTpl = false; ui.exStats = null; render(); };
    if (sh) { sh.classList.add('out'); const bg = document.querySelector('.sheet-bg'); if (bg) bg.classList.add('out'); setTimeout(done, 220); } else done();
  },
  qPaste: () => { ui.qlog.paste = !ui.qlog.paste; render(); if (ui.qlog.paste) { const t = document.getElementById('qp-text'); if (t) t.focus(); } },
  qPastePrompt: () => {
    const txt = pastePrompt();
    const ok = () => toast('Instrucciones copiadas. Pégaselas a Claude o ChatGPT');
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(ok, () => { const t = document.getElementById('qp-text'); if (t) { t.value = txt; t.select(); } toast('Cópialo del recuadro'); });
    else { const t = document.getElementById('qp-text'); if (t) { t.value = txt; t.select(); } toast('Cópialo del recuadro'); }
  },
  qPasteFill: () => {
    const t = document.getElementById('qp-text'); let p;
    try { p = parsePasted(t ? t.value : ''); } catch (e) { toast(e.message); return; }
    if (!p.exs.length && !p.mins && !p.actividad) { toast('No veo ejercicios ni minutos en el texto'); return; }
    fillFromPaste(ui.qlog, p); ui.qlog.paste = false; render();
    toast(`Rellenado: ${p.exs.length} ${p.exs.length === 1 ? 'ejercicio' : 'ejercicios'}. Revísalo y dale a Guardar`);
  },
  npToggle: el => {
    let hit = null;
    update(s => { const it = ((s.np || {})[NP_YEAR()] || {}).items || []; const x = it.find(i => i.id === el.dataset.id); if (x) { x.done = !x.done; x.at = Date.now(); if (x.done) hit = x; } }, { reward: false });
    if (hit) { toast('🎉 ¡Propósito cumplido!'); postFeed('campaign', `ha cumplido un propósito de ${NP_YEAR()}: ${hit.t}`, 'np:' + hit.id); }
  },
  deleteNp: el => {
    const id = el.dataset.id;
    if (ui.armed !== 'np:' + id) { ui.armed = 'np:' + id; render(); return; }
    ui.armed = null; update(s => { const b = (s.np || {})[NP_YEAR()]; if (b) b.items = b.items.filter(i => i.id !== id); }, { reward: false });
  },
  npIdea: el => { const f = document.querySelector('[data-form=np] [name=t]'); if (f) { f.value = el.dataset.k; f.focus(); } },
  npSheetClose: () => update(s => { s.npSeen = Object.assign({}, s.npSeen, { [NP_YEAR()]: true }); }, { reward: false }),
  npGo: () => { update(s => { s.npSeen = Object.assign({}, s.npSeen, { [NP_YEAR()]: true }); }, { reward: false }); ui.view = 'home'; render(); const f = document.querySelector('[data-form=np] [name=t]'); if (f) { f.scrollIntoView({ behavior: 'smooth', block: 'center' }); setTimeout(() => f.focus(), 350); } },
  qDay: el => { ui.qlog.day = +el.dataset.k; render(); },
  qMode: () => { Object.assign(ui.qlog, { mode: 'activity', routine: null, ex: Object.fromEntries(Object.entries(ui.qlog.ex).filter(([k]) => k[0] === 'n')), skip: {} }); render(); },
  qRoutine: el => {
    const r = S.routines.find(x => x.id === el.dataset.id), q = ui.qlog, keep = Object.fromEntries(Object.entries(q.ex).filter(([k]) => k[0] === 'n'));
    Object.assign(q, { mode: 'routine', routine: r.id, skip: {}, ex: keep });
    r.exercises.forEach(x => { q.ex[x.id] = nextSession(x).rows; });
    if (r && r.clase) Object.assign(ui.qlog, { mins: String(claseDefault(r)), int: r.clase.int }); render();
  },
  qAct: el => { ui.qlog.activity = el.dataset.k; render(); },
  qInt: el => { ui.qlog.int = el.dataset.k; render(); },
  exZoom: el => { ui.exZoom = el.dataset.n; render(); },
  exZoomClose: () => { ui.exZoom = null; render(); },
  qRounds: el => { const q = ui.qlog; q.rounds = Math.max(0, Math.min(12, (q.rounds || 0) + (+el.dataset.d))); render(); },
  qMins: el => { const q = ui.qlog; q.mins = String(Math.max(0, (parseInt(q.mins, 10) || 0) + (+el.dataset.d))); render(); },
  qSkip: el => { const q = ui.qlog; q.skip[el.dataset.k] = !q.skip[el.dataset.k]; render(); },
  qSet: el => {
    const q = ui.qlog, k = el.dataset.k, rows = q.ex[k] || (q.ex[k] = []);
    const x = k[0] === 'n' ? q.extra[+k.slice(1)] : findExercise(k);
    if (+el.dataset.d > 0) rows.push(rows.length ? Object.assign({}, rows[rows.length - 1]) : blankSet(x)); else if (rows.length > 1) rows.pop();
    render();
  },
  qAdding: () => { ui.qlog.adding = !ui.qlog.adding; render(); const i = document.getElementById('qa-name'); if (i) i.focus(); },
  qKind: el => { const name = document.getElementById('qa-name'), sets = document.getElementById('qa-sets'); ui.qlog.addKind = el.dataset.k; ui.qlog.addName = name ? name.value : ''; ui.qlog.addSets = sets ? sets.value : 3; render(); const n2 = document.getElementById('qa-name'); if (n2) n2.value = ui.qlog.addName || ''; const s2 = document.getElementById('qa-sets'); if (s2) s2.value = ui.qlog.addSets || 3; },
  qAddEx: () => {
    const q = ui.qlog, name = (document.getElementById('qa-name').value || '').trim(), n = Math.max(1, Math.min(20, parseInt(document.getElementById('qa-sets').value, 10) || 3));
    if (!name) { toast('Pon el nombre del ejercicio'); return; }
    const known = S.routines.flatMap(r => r.exercises).find(x => x.name.toLowerCase() === name.toLowerCase());
    const x = { name: known ? known.name : name, kind: known ? known.kind : q.addKind };
    q.extra.push(x); q.ex['n' + (q.extra.length - 1)] = Array.from({ length: n }, () => blankSet(x));
    q.adding = false; render();
  },
  qRemove: el => { const q = ui.qlog, i = +el.dataset.k.slice(1); q.extra.splice(i, 1); const ex = {}; Object.entries(q.ex).forEach(([k, v]) => { if (k[0] !== 'n') ex[k] = v; else { const j = +k.slice(1); if (j < i) ex[k] = v; else if (j > i) ex['n' + (j - 1)] = v; } }); q.ex = ex; render(); },
  qSave: () => {
    const q = ui.qlog, r = q.mode === 'routine' ? S.routines.find(x => x.id === q.routine) : null;
    const mins = parseInt(q.mins, 10) || 0, activity = (q.activity || '').trim();
    if (q.mode === 'activity' && !activity) { toast('Escribe qué actividad has hecho'); return; }
    const d = new Date(); d.setDate(d.getDate() - q.day); const day = dateKey(d);
    let sum = null; const xp0 = totalXP();
    update(s => {
      const ex = {};
      if (r) r.exercises.forEach(x => { if (q.skip[x.id]) return; const sets = (q.ex[x.id] || []).map(st => parseSet(x.kind, st)).filter(Boolean); if (sets.length) ex[x.id] = sets; });
      q.extra.forEach((e, i) => {
        const sets = (q.ex['n' + i] || []).map(st => parseSet(e.kind, st)).filter(Boolean); if (!sets.length) return;
        let x = s.routines.flatMap(rr => rr.exercises).find(y => y.name.toLowerCase() === e.name.toLowerCase());
        if (!x) {
          let other = s.routines.find(rr => rr.other);
          if (!other) { other = { id: uid(), name: 'Otros ejercicios', other: true, exercises: [] }; s.routines.push(other); }
          x = { id: uid(), name: e.name, kind: e.kind, sets: sets.length, reps: e.kind === 'peso' ? [8, 12] : e.kind === 'reps' ? [8, 15] : undefined, step: e.kind === 'peso' ? 2.5 : undefined };
          other.exercises.push(x);
        }
        ex[x.id] = (ex[x.id] || []).concat(sets);
      });
      if (!Object.keys(ex).length && !mins) { sum = false; return; }
      const name = r ? r.name : activity;
      s.sessions.push({ id: uid(), d: day, routine: r ? r.id : null, rname: name, ex, mins, note: (q.note || '').trim(), activity: r ? (r.clase ? r.clase.act : null) : activity, int: qInt(q), ...(q.rounds ? { rounds: Math.min(12, q.rounds) } : {}) });
      s.sessions.sort((a, b) => (a.d < b.d ? -1 : a.d > b.d ? 1 : 0));
      if (!s.train.includes(day)) { s.train.push(day); s.train.sort(); }
      sum = { name, secs: mins * 60, sets: Object.values(ex).reduce((a, l) => a + l.length, 0), volume: Object.values(ex).flat().reduce((a, st) => a + (st.kg || 0) * (st.r || 0), 0) };
    });
    if (sum === false) { toast('Pon al menos los minutos o alguna serie'); return; }
    ui.qlog = null; render();
    sum.records = 0; sum.xp = Math.max(0, totalXP() - xp0);
    showWorkoutSummary(sum);
    const note = (q.note || '').trim();
    const rd = q.rounds ? ` · ${q.rounds} ${q.rounds === 1 ? 'round' : 'rounds'} de sparring` : '';
    postFeed('workout', r && r.clase ? `ha hecho ${mins} min de ${r.name.toLowerCase()}${rd}${note ? ` · ${note}` : ''}` : r ? `ha entrenado ${r.name}${mins ? ` · ${mins} min` : ''} · ${sum.sets} ${sum.sets === 1 ? 'serie' : 'series'}` : `ha hecho ${mins ? mins + ' min de ' : ''}${activity.toLowerCase()}${note ? ` · ${note}` : ''}`);
  },
  openStats: el => { ui.exStats = el.dataset.id; render(); },
  closeStats: () => { const sh = document.querySelector('.sheet'); if (sh) { sh.classList.add('out'); document.querySelector('.sheet-bg').classList.add('out'); setTimeout(() => { ui.exStats = null; render(); }, 220); } else { ui.exStats = null; render(); } },
  wsGo: el => { const k = +el.dataset.k, n = sessionRoutine().exercises.length; if (k < 0 || k >= n) return; ui.draft.cur = k; saveDraft(); render(); const t = document.querySelector('.ws-tabs .on'); if (t) t.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' }); const c = document.querySelector('.ws-card'); if (c) { c.classList.add('swap'); c.scrollIntoView({ block: 'start', behavior: 'smooth' }); } },
  wsStep: el => {
    const row = ui.draft.ex[el.dataset.x][+el.dataset.i], f = el.dataset.f, d = num(el.dataset.d);
    const v = Math.max(0, Math.round(((num(row[f]) || 0) + d) * 100) / 100);
    row[f] = f === 'r' ? String(Math.round(v)) : String(v);
    saveDraft(); const input = document.querySelector(`input[data-x="${el.dataset.x}"][data-i="${el.dataset.i}"][data-f="${f}"]`); if (input) input.value = row[f];
  },
  wsDone: el => {
    const x = sessionRoutine().exercises.find(e => e.id === el.dataset.x), row = ui.draft.ex[x.id][+el.dataset.i];
    if (!row.done && !parseSet(x.kind, row)) { toast('Pon primero cuánto has hecho'); return; }
    row.done = !row.done;
    if (row.done) { const sec = ui.draft.restSec || 90; ui.draft.rest = { until: Date.now() + sec * 1000, total: sec }; }
    saveDraft(); render();
  },
  wsRest: el => {
    const d = ui.draft, k = num(el.dataset.d);
    if (!d.rest) return;
    if (!k) d.rest = null;
    else { d.rest.until += k * 1000; d.rest.total = Math.max(15, d.rest.total + k); d.restSec = Math.max(15, Math.min(600, (d.restSec || 90) + k)); }
    saveDraft(); render();
  },
  wsWatch: el => {
    const d = ui.draft, x = sessionRoutine().exercises.find(e => e.id === el.dataset.x), i = +el.dataset.i;
    if (d.sw && d.sw.x === x.id && d.sw.i === i) {
      const secs = (Date.now() - d.sw.start) / 1000, row = d.ex[x.id][i];
      row.t = x.kind === 'seg' ? String(Math.round(secs)) : String(Math.round(secs / 30) / 2 || 0.5);
      d.sw = null; row.done = true; const sec = d.restSec || 90; d.rest = { until: Date.now() + sec * 1000, total: sec };
    } else d.sw = { x: x.id, i, start: Date.now() };
    saveDraft(); render();
  },
  removeSet: el => { ui.draft.ex[el.dataset.x].pop(); saveDraft(); render(); },
  saveSession: () => {
    const r = sessionRoutine(), ex = {};
    r.exercises.forEach(x => {
      const sets = (ui.draft.ex[x.id] || []).map(s => parseSet(x.kind, s)).filter(Boolean);
      if (sets.length) ex[x.id] = sets;
    });
    if (!Object.keys(ex).length) { toast('Apunta al menos una serie'); return; }
    const recordsBefore = totalRecords(), xpBefore0 = totalXP(), started = ui.draft.started;
    const sum = { name: r.name, secs: started ? (Date.now() - started) / 1000 : 0, sets: Object.values(ex).reduce((a, l) => a + l.length, 0),
      volume: Object.values(ex).flat().reduce((a, st) => a + (st.kg || 0) * (st.r || 0), 0) };
    ui.draft = null; saveDraft();
    update(s => {
      const day = logDate();
      s.sessions.push({ id: uid(), d: day, routine: r.free ? null : r.id, rname: r.name, ex, mins: sum.secs ? Math.round(sum.secs / 60) : 0 }); s.sessions.sort((a, b) => (a.d < b.d ? -1 : a.d > b.d ? 1 : 0));
      if (s.sessions.length > 600) s.sessions.shift();
      if (!s.train.includes(day)) { s.train.push(day); s.train.sort(); }
    });
    scrollTop0();
    sum.records = totalRecords() - recordsBefore; sum.xp = Math.max(0, totalXP() - xpBefore0);
    showWorkoutSummary(sum);
    const mins = Math.round(sum.secs / 60);
    postFeed(sum.records ? 'record' : 'workout', `ha entrenado ${r.name}${mins ? ` · ${mins} min` : ''} · ${sum.sets} ${sum.sets === 1 ? 'serie' : 'series'}${sum.records ? ` y ha batido ${sum.records === 1 ? '1 récord' : sum.records + ' récords'}` : ''}`);
  },
  deleteRoutine: el => { const wasArmed = ui.armed === el.dataset.id; confirmTwice(el.dataset.id, s => { s.routines = s.routines.filter(x => x.id !== el.dataset.id); }); if (wasArmed && ui.view === 'rt:' + el.dataset.id) { const b = S.campaigns.find(c => c.tracker === 'body'); ui.view = b ? b.id : 'home'; ui.editing = false; render(); toast('Rutina borrada'); } },
  newExercise: el => { ui.exForm = { routine: el.dataset.r, id: null, inSession: !!el.dataset.session }; render(); focusExerciseForm(); },
  editExercise: el => { ui.exForm = { routine: el.dataset.r, id: el.dataset.id, inSession: false }; render(); focusExerciseForm(); },
  closeExerciseForm: repaint(() => { ui.exForm = null; }),
  deleteExercise: (el, ev) => { ev.preventDefault(); confirmTwice(el.dataset.id, s => { ui.exForm = null; const r = s.routines.find(x => x.id === el.dataset.r); r.exercises = r.exercises.filter(x => x.id !== el.dataset.id); }); },
  deleteSession: el => confirmTwice(el.dataset.id, s => { s.sessions = s.sessions.filter(x => x.id !== el.dataset.id); }),
};

// Formularios (data-form="nombre")
const authError = e => /invalid login/i.test(e.message) ? 'Email o contraseña incorrectos'
  : /not confirmed/i.test(e.message) ? 'Confirma tu email desde el correo que te llegó'
  : /already registered/i.test(e.message) ? 'Ya existe esa cuenta: dale a Entrar'
  : /rate limit|too many/i.test(e.message) ? 'Demasiados intentos seguidos. Espera unos minutos y vuelve a probar'
  : /signups? not allowed|signup.*disabled/i.test(e.message) ? 'Ahora mismo no se pueden crear cuentas nuevas. Avisa a Pau'
  : /password/i.test(e.message) ? 'La contraseña tiene que tener 6 caracteres o más'
  : 'No se pudo: ' + e.message;
/** Junta otro progreso con el actual sin perder nada de ninguno de los dos. */
function mergeProgress(cur, inc) {
  inc = migrate(JSON.parse(JSON.stringify(inc)));
  const byKey = (list, key) => new Map(list.map(x => [key(x), x]));
  // Peso y entrenos
  cur.weight.start = cur.weight.start ?? inc.weight.start;
  cur.weight.goal = cur.weight.goal ?? inc.weight.goal;
  const log = byKey(inc.weight.log, p => p.d);
  cur.weight.log.forEach(p => log.set(p.d, p));
  cur.weight.log = [...log.values()].sort((a, b) => a.d.localeCompare(b.d));
  if (cur.weight.log.length && inc.weight.start != null && inc.weight.log[0] && inc.weight.log[0].d <= cur.weight.log[0].d) cur.weight.start = inc.weight.start;
  cur.train = [...new Set([...cur.train, ...inc.train])].sort();
  // Rutinas: las importadas mandan (las sesiones apuntan a sus ejercicios) y se añade lo que solo existía aquí
  const routines = inc.routines;
  cur.routines.forEach(r => {
    const twin = routines.find(x => x.id === r.id || x.name === r.name);
    if (!twin) { routines.push(r); return; }
    r.exercises.forEach(x => { if (!twin.exercises.some(y => y.id === x.id || y.name === x.name)) twin.exercises.push(x); });
  });
  // Ejercicios con el mismo nombre en las dos versiones: las sesiones de aquí pasan a apuntar al importado
  const alias = {};
  cur.routines.forEach(r => r.exercises.forEach(x => {
    const twin = routines.flatMap(y => y.exercises).find(y => y.name === x.name);
    if (twin && twin.id !== x.id) alias[x.id] = twin.id;
  }));
  const sessions = byKey(inc.sessions, x => x.id);
  cur.sessions.forEach(x => {
    const ex = {}; Object.entries(x.ex).forEach(([k, v]) => { ex[alias[k] || k] = v; });
    sessions.set(x.id, Object.assign({}, x, { ex }));
  });
  cur.routines = routines;
  cur.sessions = [...sessions.values()].sort((a, b) => a.d.localeCompare(b.d));
  // Diarias, actividad y tienda
  Object.entries(inc.daily).forEach(([d, v]) => {
    const day = (cur.daily[d] = cur.daily[d] || {});
    day.habits = Object.assign({}, v.habits, day.habits);
    Object.keys(v.habits || {}).forEach(k => { if (v.habits[k]) day.habits[k] = true; });
    day.chest = day.chest || v.chest;
  });
  Object.entries(inc.activity).forEach(([d, v]) => {
    const day = (cur.activity[d] = cur.activity[d] || {});
    Object.entries(v).forEach(([cid, n]) => { day[cid] = Math.max(day[cid] || 0, n); });
  });
  inc.rewards.forEach(r => { if (!cur.rewards.some(x => x.id === r.id || x.name === r.name)) cur.rewards.push(r); });
  inc.purchases.forEach(p => { if (!cur.purchases.some(x => x.id === p.id)) cur.purchases.push(p); });
  cur.wardrobe = [...new Set([...(cur.wardrobe || []), ...(inc.wardrobe || [])])];
  cur.wins = [...new Set([...(cur.wins || []), ...(inc.wins || [])])];
  if ((inc.recapSeen || '') > (cur.recapSeen || '')) cur.recapSeen = inc.recapSeen;
  // Campañas: misiones emparejadas por nivel y nombre
  inc.campaigns.forEach(ic => {
    const c = cur.campaigns.find(x => x.id === ic.id || x.name === ic.name);
    if (!c) { cur.campaigns.push(ic); return; }
    ic.levels.forEach(il => {
      const l = c.levels.find(x => x.name === il.name);
      if (!l) { c.levels.push(il); return; }
      il.missions.forEach(im => {
        const m = l.missions.find(x => x.name === im.name && (x.target || 0) === (im.target || 0));
        if (!m) { l.missions.push(im); return; }
        if (im.done && !m.done) { m.done = true; m.doneAt = im.doneAt; }
        if (m.type === 'count') m.count = Math.max(m.count || 0, im.count || 0);
      });
    });
    if (ic.checkDays) c.checkDays = [...new Set([...(c.checkDays || []), ...ic.checkDays])].sort();
    if (ic.checkBumps) c.checkBumps = Object.assign({}, ic.checkBumps, c.checkBumps || {});
  });
  return cur;
}
const forms = {
  fQuick: (f, F) => {
    const v = k => { const x = num(F[k].value); return isFinite(x) && x > 0 ? x : 0; };
    const e = { name: F.name.value.trim() || 'Añadido rápido', kcal: v('kcal'), p: v('p'), c: v('c'), g: v('g') };
    if (!e.kcal && !e.p && !e.c && !e.g) { toast('Pon las calorías o alguna macro'); return; }
    quickItems([e], ui.fsheet.meal); ui.fsheet = null; render();
  },
  fCreate: (f, F) => {
    const v = k => { const x = num(F[k].value); return isFinite(x) && x >= 0 ? x : null; };
    const name = F.name.value.trim(); if (!name) { toast('Ponle nombre'); return; }
    const sg = v('sg'), perServ = F.base.value === 'serv';
    if (perServ && !(sg > 0)) { toast('Para valores por ración, pon cuántos gramos tiene la ración'); return; }
    const k = perServ ? 100 / sg : 1, per = {};
    ['kcal', 'p', 'c', 'g', 'fib', 'sug', 'salt'].forEach(x => { const y = v(x); if (y != null) per[x] = r1(y * k); });
    if (!per.kcal) per.kcal = kcalOf(per);
    const id = ui.fsheet.id || 'c' + uid(), meal = ui.fsheet.meal;
    update(s => { s.food.foods[id] = { name: name.slice(0, 60), brand: F.brand.value.trim().slice(0, 30), per, por: sg > 0 ? [{ n: F.sname.value.trim().slice(0, 24) || 'ración', g: sg }] : [], code: F.code.value.replace(/\D/g, '') || null }; }, { reward: false });
    toast(ui.fsheet.id ? 'Alimento guardado' : 'Alimento creado'); openFood(id, meal);
  },
  fGoalManual: (f, F) => {
    const v = k => Math.max(0, Math.round(num(F[k].value) || 0));
    if (!v('kcal')) { toast('Pon las calorías'); return; }
    update(s => { s.food.goal = { kcal: v('kcal'), p: v('p'), c: v('c'), g: v('g'), fib: v('fib'), water: v('water') || 2000 }; }, { reward: false });
    ui.fsheet = null; render(); toast('Objetivos guardados');
  },


  np: (f, F) => {
    const t = F.t.value.trim().replace(/\s+/g, ' ');
    if (!t) { F.t.focus(); return; }
    const y = NP_YEAR();
    update(s => { s.np = s.np || {}; const b = s.np[y] = s.np[y] || { items: [] }; if (b.items.length < 10 && !b.items.some(i => normTxt(i.t) === normTxt(t))) b.items.push({ id: uid(), t: t.slice(0, 80), done: false, at: Date.now() }); s.npSeen = Object.assign({}, s.npSeen, { [y]: true }); }, { reward: false });
    npScheduleNotify();
    const i = document.querySelector('[data-form=np] [name=t]'); if (i) i.focus();
  },
  onboard: (f, F) => {
    const name = F.n.value.trim();
    if (!name) { F.n.focus(); return; }
    update(s => {
      s.name = name.slice(0, 24); s.onboarded = true;
      s.npSeen = Object.assign({}, s.npSeen, { [NP_YEAR()]: true });   // quien acaba de llegar ya lo ve en el inicio, sin ventana
      s.campaigns = s.campaigns.filter(c => ui.onboardCamps[c.id] !== false);
      TEMPLATES.filter(t => ui.onboardCamps[t.key] && !s.campaigns.some(c => c.tpl === t.key)).forEach(t => s.campaigns.push(fromTemplate(t)));
    }, { reward: false });
    ui.view = 'profile'; render(); scrollTop0();
    toast(`¡Bienvenido, ${name}! Ahora hazte tu personaje`);
  },
  sendIdea: async (f, F) => {
    const text = F.t.value.trim();
    if (text.length < 3 || !cloud.user) return;
    const btn = f.querySelector('button.primary'); if (btn) btn.disabled = true;
    const { error } = await cloud.client.from('suggestions').insert({ user_id: cloud.user.id, name: S.name || '', kind: ui.ideaKind, text: text.slice(0, 600) });
    if (btn) btn.disabled = false;
    if (error) { toast('No se pudo enviar'); return; }
    F.t.value = ''; toast('¡Enviada! Te diremos si entra'); loadIdeas();
  },
  retouchAvatar: async (f, F) => {
    const note = F.t.value.trim();
    if (!note) { F.t.focus(); return; }
    if (coins() < avatarCost()) { toast(`Te faltan ${avatarCost() - coins()} monedas`); return; }
    if (await requestAvatar('retoque', note.slice(0, 200))) F.t.value = '';
  },
  saveProfile: (f, F) => {
    const name = F.n.value.trim();
    if (!name) return;
    update(s => { s.name = name.slice(0, 24); }, { reward: false });
    toast('Perfil guardado');
  },

  signIn: async (f, F) => {
    const { error } = await cloud.client.auth.signInWithPassword({ email: F.email.value.trim(), password: F.password.value });
    if (error) { ui.authMsg = { text: authError(error) }; toast(authError(error)); render(); } else { ui.authMsg = null; toast('Conectado. Sincronizando…'); }
  },
  addMission: (f, F) => {
    const c = findCampaign(f.dataset.c), l = c.levels.find(x => x.id === f.dataset.l), name = F.n.value.trim();
    if (!name) return;
    const times = parseInt(F.t.value, 10), xp = effortXP(F.x.value, times);
    update(() => l.missions.push(times > 1 ? count(name, xp, times) : mission(name, xp)), { reward: false });
    refocus(`[data-form="addMission"][data-l="${l.id}"]`);
  },
  claseBlock: (f, F) => { const n = F.bn.value.trim(), m = Math.max(1, Math.min(240, parseInt(F.bm.value, 10) || 0)); if (!n) return; update(s => { const r = s.routines.find(x => x.id === f.dataset.id); if (r && r.clase && r.clase.plan[+f.dataset.k]) r.clase.plan[+f.dataset.k] = [n, m]; }, { reward: false }); toast('Guardado'); },
  renameRoutine: (f, F) => { const name = F.rn.value.trim(); if (!name) return; update(s => { const r = s.routines.find(x => x.id === f.dataset.id); if (r) r.name = name; }, { reward: false }); toast('Nombre guardado'); },
  addRoutine: (f, F) => {
    const name = F.n.value.trim(); if (!name) return;
    const id = uid(); ui.routineTpl = false; ui.view = 'rt:' + id; ui.editing = true;
    update(s => s.routines.push({ id, name, exercises: [] }), { reward: false }); scrollTop0();
    toast(`Rutina «${name}» creada. Añádele ejercicios`);
  },
  saveExercise: (f, F) => {
    const r = S.routines.find(x => x.id === f.dataset.r), name = F.n.value.trim();
    if (!name) { F.n.focus(); return; }
    const kind = F.k.value, needs = KIND_FIELDS[kind];
    const min = needs.includes('reps') ? Math.max(1, parseInt(F.a.value, 10) || 8) : 0;
    const fields = {
      name, kind,
      sets: needs.includes('sets') ? Math.min(10, Math.max(1, parseInt(F.s.value, 10) || 3)) : 1,
      repMin: min,
      repMax: needs.includes('reps') ? Math.max(min, parseInt(F.b.value, 10) || 12) : 0,
      step: needs.includes('step') ? Math.min(20, Math.max(0.5, num(F.st.value) || 2.5)) : 2.5,
      startKg: needs.includes('start') && num(F.kg0.value) > 0 ? num(F.kg0.value) : null,
    };
    const existing = f.dataset.x && r.exercises.find(x => x.id === f.dataset.x);
    ui.exForm = null;
    if (existing) { update(() => Object.assign(existing, fields), { reward: false }); toast('Ejercicio guardado'); return; }
    const x = Object.assign(exercise(name, 1, 0, 0, kind), fields);
    if (f.dataset.session && ui.draft) { ui.draft.ex[x.id] = Array.from({ length: x.sets }, () => blankSet(x)); saveDraft(); }
    update(() => r.exercises.push(x), { reward: false });
    toast(`${name} añadido a ${r.name}`);
  },
};
const focusExerciseForm = () => { const el = document.querySelector('.exform input[name="n"]'); if (el) { el.focus(); if (el.scrollIntoView) el.scrollIntoView({ block: 'center' }); } };
const refocus = sel => { const el = document.querySelector(`${sel} input[name="n"]`); if (el) el.focus(); };

/* =========================================================
   9. Eventos
   ========================================================= */
document.addEventListener('click', ev => {
  const el = ev.target.closest('[data-act]');
  if (!el) return;
  const name = el.dataset.act;
  // Los botones de dos toques (borrar, comprar, canjear) guardan su confirmación
  if (!/^del/i.test(name) && !/delete/i.test(name) && !name.startsWith('buy') && name !== 'discardSession' && name !== 'campEvolve' && name !== 'setGoal' && name !== 'bankDel') ui.armed = null;
  if (actions[name]) actions[name](el, ev);
});
document.addEventListener('keydown', ev => {
  if ((ev.key === 'Enter' || ev.key === ' ') && ev.target.dataset && ev.target.dataset.act === 'fold') { ev.preventDefault(); actions.fold(ev.target); }
});
document.addEventListener('submit', ev => {
  const f = ev.target;
  ev.preventDefault();
  if (forms[f.dataset.form]) forms[f.dataset.form](f, f.elements);
});
document.addEventListener('input', ev => {
  const t = ev.target, sh = ui.fsheet; if (!sh) return;
  if (t.id === 'fs-q') { sh.q = t.value; sh.off = null; const b = document.getElementById('fs-res'); if (b) b.innerHTML = foodResultsHTML(); return; }
  if (t.id === 'rc-q') { sh.q = t.value; const b = document.getElementById('rc-res'); if (b) b.innerHTML = recipeResultsHTML(); return; }
  if (t.id === 'fq') { sh.qty = t.value; refreshFoodNut(); return; }
});
document.addEventListener('change', ev => { const sh = ui.fsheet; if (sh && ev.target.id === 'fu') { const f = getFood(sh.fid) || sh.fobj, units = unitsFor(f), old = units[sh.u || 0], nu = units[+ev.target.value]; const grams = (+sh.qty || 0) * old.g; sh.u = +ev.target.value; sh.qty = nu.n === 'g' ? Math.round(grams) : r1(grams / nu.g) || 1; const q = document.getElementById('fq'); if (q) q.value = sh.qty; refreshFoodNut(); } });
document.addEventListener('keydown', ev => { if (ev.key === 'Enter' && ev.target.id === 'fs-q' && ui.fsheet) { ev.preventDefault(); actions.fOff(); } });
document.addEventListener('input', ev => {
  const q = ui.qlog, t0 = ev.target;
  if (q && t0.dataset.q) { q[t0.dataset.q] = t0.value; return; }
  if (q && t0.dataset.qk) { const row = (q.ex[t0.dataset.qk] || [])[+t0.dataset.i]; if (row) row[t0.dataset.f] = t0.value; return; }
});
document.addEventListener('input', ev => {
  const t = ev.target, d = ui.draft;
  if (!t.dataset.f || !d || !d.ex[t.dataset.x]) return;
  const row = d.ex[t.dataset.x][+t.dataset.i];
  if (row) { row[t.dataset.f] = t.value; saveDraft(); }
});
document.addEventListener('change', ev => {
  if (ev.target.dataset && ev.target.dataset.actChange === 'xpFrom') { ui.xpFrom = ev.target.value; render(); return; }
  if (ev.target.dataset && ev.target.dataset.actChange === 'qmMinsIn' && ui.qmark) { const v = Math.round(+ev.target.value); if (v >= 5 && v <= 300) { ui.qmark.mins = v; const xp = document.querySelector('[data-act=qmSave]'); if (xp) xp.textContent = `Marcar · +${Math.max(2, Math.round(Math.min(120, v) * INTENSITY[ui.qmark.int].xpm))} XP`; } return; }
  if (ev.target.dataset && ev.target.dataset.actChange === 'pushHour2') { avisos.hour2 = ev.target.value === '' ? null : +ev.target.value; savePushLocal(); pushSync(true); toast(avisos.hour2 == null ? 'Solo un recordatorio al día' : `También te recordaré a las ${avisos.hour2}:00`); return; }
  if (ev.target.dataset && ev.target.dataset.actChange === 'pushHour') { avisos.hour = +ev.target.value; savePushLocal(); pushSync(true); toast(`Te recordaré a las ${avisos.hour}:00 si te faltan misiones`); return; }
});
document.addEventListener('change', ev => {
  const t = ev.target, form = t.closest('.exform');
  if (!form || t.name !== 'k') return;
  form.querySelectorAll('.fgroup').forEach(g => { g.hidden = !KIND_FIELDS[t.value].includes(g.dataset.needs); });
  form.querySelector('.kind-help').textContent = KIND_HELP[t.value];
});
/** Foto de perfil: recorte cuadrado de 192 px en JPEG, para que pese poco. */
async function resizePhoto(file) {
  const url = URL.createObjectURL(file);
  try {
    const img = new Image();
    await new Promise((ok, fail) => { img.onload = ok; img.onerror = fail; img.src = url; });
    const side = Math.min(img.naturalWidth, img.naturalHeight), out = document.createElement('canvas');
    out.width = out.height = 192;
    out.getContext('2d').drawImage(img, (img.naturalWidth - side) / 2, (img.naturalHeight - side) / 2, side, side, 0, 0, 192, 192);
    return out.toDataURL('image/jpeg', 0.8);
  } finally { URL.revokeObjectURL(url); }
}
document.addEventListener('change', async ev => {
  const t = ev.target;
  if (t.dataset.colorAct) { const fake = { dataset: { k: t.value, v: t.value, f: t.dataset.f } }; actions[t.dataset.colorAct](fake); return; }
  if (t.hasAttribute('data-photo') && t.files && t.files[0]) {
    try { const photo = await resizePhoto(t.files[0]); update(s => { s.photo = photo; }, { reward: false }); toast('Foto guardada'); }
    catch (e) { toast('No se ha podido leer esa imagen. Prueba con otra'); }
  }
});
// Sin zoom con dos dedos (Safari)
['gesturestart', 'gesturechange'].forEach(type => document.addEventListener(type, e => e.preventDefault(), { passive: false }));
const ENTER = { kg: 'logWeight', goal: 'setGoal', 'nc-name': 'createCampaign' };
document.addEventListener('keydown', ev => {
  if (ev.key !== 'Enter' || !ENTER[ev.target.id]) return;
  ev.preventDefault();
  actions[ENTER[ev.target.id]]();
});

render();
document.body.classList.add('ready');
// Baile: el objetivo de técnica sustituye a los de clases y actuaciones (una vez; luego se puede cambiar en Editar)
const baileV2 = () => {
  const list = S.onboarded ? S.campaigns.filter(c => c.tpl === 'baile' && !c.baileV2) : [];
  if (!list.length) return;
  update(() => list.forEach(c => { applyGoal(c, goalOf('baile', 'tecnica2')); c.baileV2 = true; }), { reward: false });
  toast('🩰 Tu campaña de Baile ahora va de técnica: giros, equilibrio, flexibilidad y expresión. Lo que llevabas hecho se queda');
};
// Arreglo: quien ya llevaba progreso no vuelve a empezar de cero (el primer nivel queda hecho) y fuera repetidas
const baileV3 = () => {
  const list = S.onboarded ? S.campaigns.filter(c => c.tpl === 'baile' && c.goal === 'tecnica2' && !c.baileV3) : [];
  if (!list.length) return;
  update(() => list.forEach(c => {
    applyGoal(c, goalOf('baile', 'tecnica2'));
    if (c.kept && c.kept.some(m => missionXP(m) > 0)) c.levels[0].missions.forEach(m => { if (!isDone(m)) { if (m.type === 'count') m.count = m.target; m.done = true; m.doneAt = Date.now(); m.carried = true; } });
    c.baileV3 = true;
  }), { reward: false });
};
// Tercera: en el nivel 1 salen las misiones que hizo de verdad, y los cambios de dificultad pedidos
const BAILE_RENAME = { 'Giro simple de salsa con tacones: 10 seguidos sin perder el eje': 'Giro simple de salsa con tacones: 5 seguidos sin perder el eje', '8 chaînés seguidos sin marearme': '5 chaînés seguidos sin marearme', 'Aguantar 30 s en relevé sobre una pierna sin apoyarme': 'Aguantar 15 s en relevé con cada pierna sin apoyarme' };
const baileV4 = () => {
  const list = S.onboarded ? S.campaigns.filter(c => c.tpl === 'baile' && c.goal === 'tecnica2' && !c.baileV4) : [];
  if (!list.length) return;
  update(() => list.forEach(c => {
    c.levels.forEach(l => l.missions.forEach(m => { if (BAILE_RENAME[m.name]) m.name = BAILE_RENAME[m.name]; }));
    const l0 = c.levels[0], gone = l0.missions.filter(m => m.name === 'Días de relevés (3 series de 20)');
    l0.missions = l0.missions.filter(m => !gone.includes(m));
    gone.filter(m => missionXP(m) > 0).forEach(m => { c.kept = [...(c.kept || []), m]; });
    const did = (c.kept || []).filter(isDone);
    if (did.length && l0.missions.some(m => m.carried)) {
      l0.missions = [...did, ...l0.missions.filter(m => !m.carried && missionXP(m) > 0)];
      c.kept = c.kept.filter(m => !did.includes(m));
      if (!c.kept.length) delete c.kept;
      l0.name = 'Base';
    }
    c.structAt = Date.now(); c.baileV4 = true;
  }), { reward: false });
};
const iconFix = () => { if (S.onboarded && S.campaigns.some(c => (c.tpl === 'casa' || c.tpl === 'orden') && c.icon === 'house')) update(s => s.campaigns.forEach(c => { if (c.icon === 'house') { if (c.tpl === 'casa') c.icon = 'key'; if (c.tpl === 'orden') c.icon = 'box'; } }), { reward: false }); };
const baileFix = () => { baileV2(); baileV3(); baileV4(); iconFix(); };
setTimeout(baileFix, 1500); setTimeout(baileFix, 8000);   // la segunda, por si llegan después los datos de la nube
// Solo para las pruebas automáticas (tests/full.mjs abre la app con ?prueba)
if (/[?&]prueba\b/.test(location.search)) window.__app = { get S() { return S; }, ui, cloud, update, render, actions, persist, totalXP, weekXP, progress, isDone, missionXP,
  bossFinite, bossStage, bossArt, boss, TEMPLATES, TEMPLATE_GOALS, fromTemplate, goalOf, applyGoal, bankTotal, wearing, loadShared, sharedPayload, mergeShared, levelsAll, COUNTERS };
useShields();
initCloud();
// La plaza 3D se descarga en segundo plano para que el ranking abra al momento
setTimeout(() => { if (canP3()) (window.requestIdleCallback || setTimeout)(() => { p3Load = p3Load || import('./plaza3d.js').then(m => { p3 = p3 || m.mountPlaza(p3Host, { reduceMotion: reduceMotion() }); }).catch(() => { p3Load = null; }); }); }, 2500);
})();

if ('serviceWorker' in navigator) {
  // Al volver a la app (en el móvil casi nunca se recarga del todo) se mira si hay versión nueva y, si la hay, se recarga sola
  const hadController = !!navigator.serviceWorker.controller;
  let reloading = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!hadController || reloading) return;
    const typing = document.activeElement && /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName);
    if (typing) return;
    reloading = true; location.reload();
  });
  window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').then(reg => {
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') reg.update().catch(() => {}); });
    setInterval(() => reg.update().catch(() => {}), 30 * 60 * 1000);
  }).catch(() => {}));
}

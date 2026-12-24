// Plaza 3D del ranking: una maqueta pequeña con desenfoque de miniatura.
// Los tres primeros en el podio del centro y el resto paseando alrededor.
// Los personajes son sus renders (planos que siempre miran a la cámara) con una sombra en el suelo.
import * as THREE from './vendor/three.module.min.js';

const COL = {
  skyTop: '#22324F', skyBot: '#7B5F92', fog: '#5E4E78',
  grass: '#3E5B47', grass2: '#4C6B4F', stone: '#B89AA6', stone2: '#9E8191', stoneDark: '#7D6474', tile: '#C2A4AE',
  leaf: ['#4E7A4E', '#5C8A55', '#41693F'], vine: '#5F8F4E', trunk: '#6E4F45', purple: '#8C64C8', purple2: '#A884E0',
  gold: '#F2C24F', silver: '#D9D4DE', bronze: '#E59B73', glow: '#FFB76B',
};
const rnd = (a, b) => a + Math.random() * (b - a);
const std = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.9, metalness: 0, ...o });

function gradientTex(top, bottom) {
  const c = document.createElement('canvas'); c.width = 2; c.height = 256;
  const g = c.getContext('2d'), gr = g.createLinearGradient(0, 0, 0, 256);
  gr.addColorStop(0, top); gr.addColorStop(0.75, bottom); gr.addColorStop(1, bottom); g.fillStyle = gr; g.fillRect(0, 0, 2, 256);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
function blobTex() {
  const c = document.createElement('canvas'); c.width = c.height = 64;
  const g = c.getContext('2d'), gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  gr.addColorStop(0, 'rgba(20,10,30,.45)'); gr.addColorStop(0.6, 'rgba(20,10,30,.18)'); gr.addColorStop(1, 'rgba(20,10,30,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c);
}
// Cara delantera de cada cajón del podio: número grande, la XP y, en el primero, unas ramas de laurel
function signTex(n, xp, laurel) {
  const W = 320, H = 180, c = document.createElement('canvas'); c.width = W; c.height = H;
  const g = c.getContext('2d'), rr = (x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
  rr(4, 6, W - 8, H - 10, 26); g.fillStyle = 'rgba(30,18,10,.35)'; g.fill();               // sombra
  rr(2, 0, W - 4, H - 12, 26); g.fillStyle = '#7A5236'; g.fill();                           // marco de madera
  g.strokeStyle = 'rgba(255,220,170,.35)'; g.lineWidth = 3; g.stroke();
  rr(16, 13, W - 32, H - 38, 16); g.fillStyle = '#FBEFD8'; g.fill();                        // tablilla clara
  for (const [x, y] of [[26, 22], [W - 26, 22], [26, H - 34], [W - 26, H - 34]]) { g.beginPath(); g.arc(x, y, 5, 0, Math.PI * 2); g.fillStyle = '#5B3B26'; g.fill(); }   // clavos
  g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.fillStyle = '#3A2414';
  if (laurel) {
    g.fillStyle = '#C79A2E';
    for (const side of [-1, 1]) for (let k = 0; k < 5; k++) { const x = 160 + side * (62 + k * 2), y = 112 - k * 15; g.save(); g.translate(x, y); g.rotate(side * (0.9 - k * 0.12)); g.beginPath(); g.ellipse(0, 0, 11, 5, 0, 0, Math.PI * 2); g.fill(); g.restore(); }
    g.fillStyle = '#3A2414';
  }
  g.font = '900 96px Urbanist, system-ui, sans-serif'; g.fillText(n, 160, 104);
  g.font = '800 30px Urbanist, system-ui, sans-serif'; g.fillStyle = '#6B4A30'; g.fillText(xp, 160, 140);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
// Cajón con las esquinas redondeadas
function roundBlock(w, h, d, r) {
  const sh = new THREE.Shape(), x = -w / 2, y = 0;
  sh.moveTo(x + r, y); sh.lineTo(x + w - r, y); sh.lineTo(x + w, y); sh.lineTo(x + w, y + h - r); sh.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  sh.lineTo(x + r, y + h); sh.quadraticCurveTo(x, y + h, x, y + h - r); sh.lineTo(x, y);
  const gm = new THREE.ExtrudeGeometry(sh, { depth: d - 0.12, bevelEnabled: true, bevelThickness: 0.06, bevelSize: 0.05, bevelSegments: 3, curveSegments: 6 });
  gm.translate(0, 0, -(d - 0.12) / 2); return gm;
}
function labelTex(n, xp, bg, laurel) {
  const c = document.createElement('canvas'); c.width = 256; c.height = 200;
  const g = c.getContext('2d'); g.fillStyle = bg; g.fillRect(0, 0, 256, 200);
  const sh = g.createLinearGradient(0, 0, 0, 200); sh.addColorStop(0, 'rgba(255,255,255,.18)'); sh.addColorStop(1, 'rgba(0,0,0,.12)'); g.fillStyle = sh; g.fillRect(0, 0, 256, 200);
  g.fillStyle = 'rgba(60,35,20,.82)'; g.textAlign = 'center';
  if (laurel) {
    g.strokeStyle = 'rgba(120,80,20,.55)'; g.fillStyle = 'rgba(120,80,20,.55)'; g.lineWidth = 4;
    for (const side of [-1, 1]) {
      g.beginPath(); g.arc(128, 96, 74, side < 0 ? Math.PI * 0.62 : Math.PI * 0.38, side < 0 ? Math.PI * 1.2 : -Math.PI * 0.2, side > 0); g.stroke();
      for (let k = 0; k < 6; k++) { const a = (side < 0 ? Math.PI * 0.66 : Math.PI * 0.34) + side * -k * 0.15 * (side < 0 ? -1 : 1);
        const x = 128 + Math.cos(a) * 74, y = 96 + Math.sin(a) * 74; g.beginPath(); g.ellipse(x, y, 9, 4, a + side * 0.9, 0, Math.PI * 2); g.fill(); }
    }
    g.fillStyle = 'rgba(60,35,20,.82)';
  }
  g.font = '900 110px Urbanist, system-ui, sans-serif'; g.fillText(n, 128, 110);
  g.font = '800 34px Urbanist, system-ui, sans-serif'; g.fillText(xp, 128, 162);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
function starTex(bg) {
  const c = document.createElement('canvas'); c.width = 128; c.height = 256;
  const g = c.getContext('2d'); g.fillStyle = bg; g.beginPath(); g.moveTo(0, 0); g.lineTo(128, 0); g.lineTo(128, 200); g.lineTo(64, 256); g.lineTo(0, 200); g.closePath(); g.fill();
  g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = 6; g.beginPath(); g.moveTo(14, 8); g.lineTo(14, 192); g.lineTo(64, 236); g.lineTo(114, 192); g.lineTo(114, 8); g.stroke();
  g.fillStyle = 'rgba(255,240,255,.9)'; g.beginPath();
  for (let k = 0; k < 10; k++) { const r = k % 2 ? 14 : 34, a = -Math.PI / 2 + k * Math.PI / 5; g.lineTo(64 + Math.cos(a) * r, 104 + Math.sin(a) * r); } g.closePath(); g.fill();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
function bush(s = 1, col) {
  const g = new THREE.Group(), m = std(col || COL.leaf[Math.floor(Math.random() * COL.leaf.length)], { flatShading: true });
  for (const [x, y, z, r] of [[0, 0.32, 0, 0.42], [0.36, 0.24, 0.08, 0.3], [-0.34, 0.22, -0.04, 0.32], [0.1, 0.2, 0.3, 0.26]]) {
    const b = new THREE.Mesh(new THREE.IcosahedronGeometry(r * s, 0), m); b.position.set(x * s, y * s, z * s); b.castShadow = true; g.add(b);
  }
  return g;
}
// Columna de piedra hecha de bloques algo descolocados, con hiedra
function pillar(h, w = 0.9) {
  const g = new THREE.Group(); let y = 0;
  const n = Math.max(2, Math.round(h / 0.7));
  for (let i = 0; i < n; i++) {
    const bh = h / n, m = new THREE.Mesh(new THREE.BoxGeometry(w * rnd(0.92, 1.04), bh * 0.96, w * rnd(0.92, 1.04)), std(i % 2 ? COL.stone : COL.stone2));
    m.position.set(rnd(-0.04, 0.04), y + bh / 2, rnd(-0.04, 0.04)); m.rotation.y = rnd(-0.05, 0.05); m.castShadow = m.receiveShadow = true; g.add(m); y += bh;
  }
  const cap = new THREE.Mesh(new THREE.BoxGeometry(w * 1.2, 0.16, w * 1.2), std(COL.tile)); cap.position.y = y + 0.08; cap.castShadow = true; g.add(cap);
  const v = std(COL.vine, { flatShading: true });
  for (let k = 0; k < 4; k++) { const b = new THREE.Mesh(new THREE.IcosahedronGeometry(rnd(0.14, 0.24), 0), v); b.position.set(rnd(-w / 2, w / 2), y + rnd(-0.1, 0.12), rnd(-w / 2, w / 2) + w * 0.3); g.add(b); }
  return g;
}
function arch(span, h) {
  const g = new THREE.Group();
  const l = pillar(h, 0.8); l.position.x = -span / 2; g.add(l);
  const r = pillar(h, 0.8); r.position.x = span / 2; g.add(r);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(span / 2, 0.38, 6, 14, Math.PI), std(COL.stone, { flatShading: true }));
  ring.position.y = h + 0.1; ring.castShadow = true; g.add(ring);
  // luz cálida dentro del arco
  const glow = new THREE.Mesh(new THREE.CircleGeometry(span / 2 - 0.3, 24), new THREE.MeshBasicMaterial({ color: COL.glow, transparent: true, opacity: 0.55 }));
  glow.position.set(0, h * 0.62, -0.3); glow.scale.y = 1.5; g.add(glow);
  const pl = new THREE.PointLight(COL.glow, 6, 6, 1.6); pl.position.set(0, h * 0.6, 0.4); g.add(pl);
  return g;
}
function banner(h = 2.2) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(0.75, h), new THREE.MeshStandardMaterial({ map: starTex(COL.purple), transparent: true, side: THREE.DoubleSide, roughness: 1 }));
  return m;
}
function cloud(s = 1) {
  const g = new THREE.Group(), m = new THREE.MeshStandardMaterial({ color: '#8A6BB0', roughness: 1, flatShading: true, emissive: '#3B2A55', emissiveIntensity: 0.4 });
  for (const [x, y, r] of [[0, 0, 1], [1.1, -0.15, 0.75], [-1.0, -0.2, 0.7], [0.5, 0.35, 0.65]]) { const b = new THREE.Mesh(new THREE.IcosahedronGeometry(r * s, 1), m); b.position.set(x * s, y * s, 0); b.scale.z = 0.5; g.add(b); }
  return g;
}

export function mountPlaza(host, opts = {}) {
  const reduce = !!opts.reduceMotion;
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'low-power' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.domElement.className = 'p3-canvas';
  host.appendChild(renderer.domElement);
  const layer = document.createElement('div'); layer.className = 'p3-layer'; host.appendChild(layer);
  const tilt = document.createElement('div'); tilt.className = 'p3-tilt'; tilt.innerHTML = '<i></i><i></i>'; host.appendChild(tilt);

  const scene = new THREE.Scene();
  scene.background = gradientTex(COL.skyTop, COL.skyBot);
  scene.fog = new THREE.Fog(COL.fog, 24, 48);
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 80);
  const target = new THREE.Vector3(0, 2.55, -0.6);

  scene.add(new THREE.HemisphereLight('#D9C8FF', '#2E4A3C', 1.35));
  const sun = new THREE.DirectionalLight('#FFD2BE', 2.1);
  sun.position.set(-5, 9, 7); sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024); Object.assign(sun.shadow.camera, { left: -10, right: 10, top: 10, bottom: -10, near: 1, far: 30 });
  sun.shadow.bias = -0.0008; sun.shadow.radius = 4; scene.add(sun);
  const rim = new THREE.DirectionalLight('#B08CFF', 0.9); rim.position.set(6, 5, -6); scene.add(rim);

  // Suelo, plataforma de piedra en escalones y baldosas
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(80, 80), std(COL.grass)); ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene.add(ground);
  const step1 = new THREE.Mesh(new THREE.CylinderGeometry(4.5, 4.7, 0.18, 10), std(COL.stone2, { flatShading: true })); step1.position.y = 0.09; step1.receiveShadow = true; scene.add(step1);
  const step2 = new THREE.Mesh(new THREE.CylinderGeometry(3.7, 3.8, 0.16, 10), std(COL.tile, { flatShading: true })); step2.position.y = 0.26; step2.receiveShadow = true; scene.add(step2);
  for (const r of [1.9, 2.8]) {   // juntas de las baldosas, en anillos
    const ln = new THREE.Mesh(new THREE.RingGeometry(r, r + 0.04, 40), std(COL.stoneDark)); ln.rotation.x = -Math.PI / 2; ln.position.y = 0.345; scene.add(ln);
  }
  // un poco de hierba más clara alrededor
  const lawn = new THREE.Mesh(new THREE.CircleGeometry(9, 32), std(COL.grass2)); lawn.rotation.x = -Math.PI / 2; lawn.position.y = 0.005; lawn.receiveShadow = true; scene.add(lawn);
  const FLOOR = 0.34;

  // Ruinas al fondo: columnas, un arco con luz cálida, escaleras, estandartes y una bandera
  const ruins = [[-5.4, -4.2, 3.6], [-3.6, -5.6, 2.6], [3.8, -5.4, 2.4], [5.6, -3.9, 3.9], [-7.2, -1.6, 2.2], [7.3, -1.2, 2.0]];
  ruins.forEach(([x, z, h]) => { const p = pillar(h); p.position.set(x, 0, z); p.rotation.y = rnd(-0.3, 0.3); scene.add(p); });
  const a1 = arch(2.4, 3.2); a1.position.set(1.2, 0, -6.6); scene.add(a1);
  const wall = new THREE.Mesh(new THREE.BoxGeometry(9, 2.2, 0.8), std(COL.stone2)); wall.position.set(-1, 1.1, -7.6); wall.castShadow = true; scene.add(wall);
  for (let k = 0; k < 4; k++) { const st = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.3, 0.5), std(COL.stone)); st.position.set(4.6, 0.15 + k * 0.3, -5.2 - k * 0.5); st.castShadow = true; scene.add(st); }
  for (const [x, z, h] of [[-5.4, -3.7, 2.4], [5.6, -3.4, 2.6], [-3.6, -5.1, 1.8]]) { const bn = banner(h); bn.position.set(x, 3.4 - h / 2 + (x < -5 ? 0.2 : 0), z); scene.add(bn); }
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 3.2, 8), std('#8C6A4A')); pole.position.set(3.4, 1.6 + 1.6, -6.2); scene.add(pole);
  const knob = new THREE.Mesh(new THREE.SphereGeometry(0.12, 10, 8), std(COL.gold, { metalness: 0.4, roughness: 0.4 })); knob.position.set(3.4, 4.8, -6.2); scene.add(knob);
  const flag = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 0.9, 8, 2), new THREE.MeshStandardMaterial({ map: starTex(COL.purple2), transparent: true, alphaTest: 0.1, side: THREE.DoubleSide, roughness: 1 }));
  flag.material.map.rotation = -Math.PI / 2; flag.material.map.center.set(0.5, 0.5);
  flag.position.set(2.68, 4.2, -6.2); scene.add(flag);
  for (const [x, y, z, s] of [[-6, 7.5, -12, 1.4], [5, 8.4, -14, 1.7], [-1.5, 9.5, -16, 1.2], [9, 6.2, -10, 1.1], [-9.5, 5.6, -9, 1.0]]) { const c = cloud(s); c.position.set(x, y, z); scene.add(c); }
  // plantas alrededor y delante (desenfocadas por la miniatura)
  for (const [x, z, s] of [[-6.4, 1.2, 1.5], [6.6, 1.6, 1.4], [-5.2, 3.8, 1.2], [5.4, 4.0, 1.3], [-7.6, -3.4, 1.3], [7.8, -3.0, 1.4], [-2.8, -6.0, 1.0], [6.2, -6.2, 1.1], [-3.2, 5.2, 0.9], [2.8, 5.4, 1.0]]) {
    const b = bush(s); b.position.set(x, 0, z); b.rotation.y = rnd(0, 6); scene.add(b);
  }

  // Podio: oro en el centro, plata a la izquierda y bronce a la derecha
  const PODIUM = [{ x: 0, h: 1.35, c: COL.gold }, { x: -1.45, h: 0.95, c: COL.silver }, { x: 1.45, h: 0.75, c: COL.bronze }];
  const SIGN_W = 1.12, SIGN_H = SIGN_W * 180 / 320;
  const podium = PODIUM.map((p, i) => {
    const m = new THREE.Group();
    const body = new THREE.Mesh(roundBlock(1.32, p.h - 0.08, 1.1, 0.12), std(p.c, { roughness: 0.55, emissive: p.c, emissiveIntensity: 0.18 }));
    body.castShadow = body.receiveShadow = true; m.add(body);
    const trim = new THREE.Mesh(new THREE.BoxGeometry(1.46, 0.1, 1.24), std(new THREE.Color(p.c).offsetHSL(0, 0, 0.1), { roughness: 0.5 }));
    trim.position.y = p.h - 0.03; trim.castShadow = true; m.add(trim);
    const plinth = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.08, 1.2), std(new THREE.Color(p.c).offsetHSL(0, 0, -0.12)));
    plinth.position.y = 0.04; m.add(plinth);
    // cartel de madera clavado delante (siempre con la misma forma, para que no se deforme el texto)
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(SIGN_W, SIGN_H), new THREE.MeshStandardMaterial({ transparent: true, roughness: 0.9, emissive: '#ffffff', emissiveIntensity: 0.45 }));
    sign.position.set(0, Math.max(SIGN_H / 2 + 0.1, p.h - 0.1 - SIGN_H / 2 - 0.06), 0.62); m.add(sign);
    m.userData.sign = sign;
    m.position.set(p.x, FLOOR, 0); scene.add(m);
    m.userData.i = i; return m;
  });
  const base = new THREE.Mesh(new THREE.BoxGeometry(4.9, 0.14, 1.6), std(COL.stone)); base.position.set(0, FLOOR + 0.02, 0.05); base.receiveShadow = true; scene.add(base);

  const blob = blobTex(), loader = new THREE.TextureLoader();
  const people = new Map();
  let rows = [];

  function setFace(i, xp) {
    const mat = podium[i].userData.sign.material, old = mat.map;
    mat.map = signTex(String(i + 1), xp, i === 0); mat.emissiveMap = mat.map; mat.needsUpdate = true;
    if (old) old.dispose();
  }
  // Los demás esperan alrededor del podio, cada uno en su sitio
  const SPOTS = [[-2.6, 0.9], [2.6, 0.9], [-3.1, -0.8], [3.1, -0.8], [-1.8, 2.2], [1.8, 2.2], [-3.4, 1.9], [3.4, 1.9], [0, 2.8], [-1.0, 3.3], [1.0, 3.3], [-2.6, 3.4], [2.6, 3.4]];
  function freeSpot(i) {
    const s = SPOTS[(i - 3) % SPOTS.length] || [rnd(-4, 4), rnd(2, 3.4)];
    return new THREE.Vector3(s[0] + rnd(-0.08, 0.08), FLOOR, s[1] + rnd(-0.08, 0.08));
  }
  function makePerson(r) {
    const g = new THREE.Group();
    const mat = new THREE.MeshBasicMaterial({ transparent: true, alphaTest: 0.35, side: THREE.DoubleSide, toneMapped: false, depthWrite: true });
    const H = 1.9, plane = new THREE.Mesh(new THREE.PlaneGeometry(H / 2, H), mat); plane.position.y = H / 2; g.add(plane);
    const sh = new THREE.Mesh(new THREE.PlaneGeometry(0.95, 0.42), new THREE.MeshBasicMaterial({ map: blob, transparent: true, depthWrite: false }));
    sh.rotation.x = -Math.PI / 2; sh.position.y = 0.012; g.add(sh);
    const tag = document.createElement('button'); tag.className = 'p3-tag' + (r.me ? ' me' : ''); tag.type = 'button';
    tag.dataset.act = 'openPlayer'; tag.dataset.id = r.id; tag.setAttribute('aria-label', r.name);
    tag.innerHTML = `<span class="p3-name" style="background:${r.color};color:${r.ink}">${r.crown ? '<b class="p3-crown">♛</b>' : ''}${esc(r.name)}</span>`;
    layer.appendChild(tag);
    const p = { g, plane, mat, sh, tag, H, src: null, goal: new THREE.Vector3(), speed: rnd(0.55, 0.8), wait: rnd(0, 2), phase: rnd(0, 6), face: 1, onPodium: false, tired: false };
    scene.add(g); return p;
  }
  function loadSkin(p, r) {
    if (p.src === r.srcKey) return; p.src = r.srcKey;
    Promise.resolve(r.src).catch(() => r.fallback).then(u => loader.loadAsync(u)).catch(() => loader.loadAsync(r.fallback)).then(t => {
      if (p.src !== r.srcKey) return;
      t.colorSpace = THREE.SRGBColorSpace;
      if (r.pixel || /^data:/.test(t.image && t.image.src || '') && t.image.width < 100) { t.magFilter = THREE.NearestFilter; t.minFilter = THREE.NearestFilter; }
      if (p.mat.map) p.mat.map.dispose();
      p.mat.map = t; p.mat.needsUpdate = true;
      const ar = t.image.width / t.image.height || 0.5; p.plane.scale.x = ar / 0.5;
      if (!running) draw(0);
    }).catch(() => {});
  }
  function update(list) {
    rows = list;
    const seen = new Set();
    list.forEach((r, i) => {
      seen.add(r.id);
      let p = people.get(r.id);
      if (!p) { p = makePerson(r); people.set(r.id, p); }
      p.tag.querySelector('.p3-name').innerHTML = `${i === 0 ? '<b class="p3-crown">♛</b>' : ''}${esc(r.name)}`;
      p.tag.querySelector('.p3-name').style.cssText = `background:${r.color};color:${r.ink}`;
      p.tag.classList.toggle('me', !!r.me);
      p.tired = r.mood === 'tired';
      p.mat.color.set(p.tired ? '#B9B2A8' : '#FFFFFF');
      loadSkin(p, r);
      const wasPod = p.onPodium; p.onPodium = i < 3;
      if (p.onPodium) { const b = PODIUM[i]; p.g.position.set(b.x, FLOOR + b.h, 0.05); p.goal.copy(p.g.position); p.face = 1; }
      else { p.goal = freeSpot(i); if (wasPod || !p.placed) p.g.position.copy(p.goal); p.wait = 999; }
      p.placed = true;
    });
    for (const [id, p] of people) if (!seen.has(id)) { scene.remove(p.g); p.tag.remove(); p.mat.map && p.mat.map.dispose(); people.delete(id); }
    PODIUM.forEach((b, i) => { podium[i].visible = i < list.length; if (list[i]) setFace(i, list[i].scoreText); });
    if (reduce) draw(0);
  }

  // Bucle
  let w = 0, h = 0, raf = 0, last = 0, running = false, t = 0;
  const v = new THREE.Vector3();
  function resize() {
    const r = host.getBoundingClientRect(); if (!r.width) return;
    w = r.width; h = r.height; renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.fov = w / h < 0.8 ? 33 : 28;   // en vertical (móvil) hace falta más ángulo para que quepan todos
    const far = w / h < 0.8 ? 17.5 : w < 420 ? 17.5 : 15.5;   // en el móvil, un poco más lejos para que quepa todo
    camera.position.set(0, far * 0.3, far); camera.lookAt(target); camera.updateProjectionMatrix();
  }
  const fpos = flag.geometry.attributes.position, fx0 = Float32Array.from(fpos.array);
  function step(dt) {
    t += dt;
    if (!reduce) { for (let k = 0; k < fpos.count; k++) { const x = fx0[k * 3]; fpos.array[k * 3 + 2] = Math.sin(t * 3 + x * 3) * 0.08 * (x + 0.7); } fpos.needsUpdate = true; }
    for (const p of people.values()) {
      const pos = p.g.position; let moving = false;
      if (!p.onPodium && !reduce) {
        if (p.wait > 0) p.wait -= dt;
        else {
          const dx = p.goal.x - pos.x, dz = p.goal.z - pos.z, d = Math.hypot(dx, dz), sp = p.speed * (p.tired ? 0.45 : 1);
          if (d < 0.05) { p.wait = 999; }
          else { pos.x += dx / d * Math.min(d, sp * dt); pos.z += dz / d * Math.min(d, sp * dt); moving = true;
            // mirar hacia donde va (en pantalla): se da la vuelta
            const sx = dx * camera.matrixWorldInverse.elements[0] + dz * camera.matrixWorldInverse.elements[8];
            if (Math.abs(sx) > 0.02) p.face = sx < 0 ? -1 : 1; }
        }
      }
      const step = moving ? Math.abs(Math.sin(t * 9 + p.phase)) : 0;
      const idle = reduce ? 0 : Math.sin(t * 2 + p.phase) * 0.012;
      p.plane.position.y = p.H / 2 + step * 0.07 + idle;
      p.plane.rotation.z = moving ? Math.sin(t * 9 + p.phase) * 0.05 : 0;
      p.plane.scale.y = 1 - step * 0.02;
      p.plane.scale.x = Math.abs(p.plane.scale.x) * p.face;
      // siempre de cara a la cámara (solo gira en vertical)
      p.g.rotation.y = Math.atan2(camera.position.x - pos.x, camera.position.z - pos.z);
      p.sh.scale.setScalar(1 - step * 0.12);
    }
  }
  function draw(dt) {
    step(dt);
    renderer.render(scene, camera);
    // Etiquetas encima de cada cabeza
    for (const p of people.values()) {
      v.set(p.g.position.x, p.g.position.y + p.H + 0.05 + (p.plane.position.y - p.H / 2), p.g.position.z).project(camera);
      const x = (v.x + 1) / 2 * w, y = (1 - v.y) / 2 * h;
      v.set(p.g.position.x, p.g.position.y, p.g.position.z).project(camera);
      const fy = (1 - v.y) / 2 * h;
      p.tag.style.transform = `translate(${x.toFixed(1)}px,${fy.toFixed(1)}px) translate(-50%,-100%)`;
      p.tag.style.setProperty('--body', `${Math.max(24, fy - y).toFixed(0)}px`);
      p.tag.style.zIndex = String(1000 - Math.round(v.z * 1000) % 1000);
    }
  }
  function loop(now) {
    if (!running) return;
    const dt = Math.min(0.05, (now - (last || now)) / 1000); last = now;
    draw(dt); raf = requestAnimationFrame(loop);
  }
  function start() { if (running || reduce) return; running = true; last = 0; raf = requestAnimationFrame(loop); }
  function stop() { running = false; cancelAnimationFrame(raf); }
  const ro = new ResizeObserver(() => { resize(); if (!running) draw(0); }); ro.observe(host);
  const io = new IntersectionObserver(([e]) => (e.isIntersecting && !document.hidden ? start() : stop())); io.observe(host);
  const vis = () => (document.hidden ? stop() : host.isConnected && start());
  document.addEventListener('visibilitychange', vis);
  resize(); draw(0);

  return {
    update,
    attach(el) { if (host.parentNode !== el) el.replaceChildren(host); resize(); start(); },
    pause: stop,
    destroy() { stop(); ro.disconnect(); io.disconnect(); document.removeEventListener('visibilitychange', vis); renderer.dispose(); host.remove(); },
  };
}
function esc(s) { return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]); }

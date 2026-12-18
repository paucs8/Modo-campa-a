// Plaza 3D del ranking: una maqueta pequeña con desenfoque de miniatura.
// Los tres primeros en el podio del centro y el resto paseando alrededor.
// Los personajes son sus renders (planos que siempre miran a la cámara) con una sombra en el suelo.
import * as THREE from './vendor/three.module.min.js';

const COL = {
  sky: '#EAD7B0', ground: '#D9BC8C', plaza: '#EAD9B6', paving: '#E2CDA4', curb: '#C9A577',
  wall: ['#F1E4CC', '#E9CDA8', '#DCC6A0', '#EFD9B8'], roof: ['#C9775A', '#B98A5E', '#A9876A', '#D08C6A'],
  leaf: ['#A9B17A', '#9AA56C', '#B5B987'], trunk: '#8C6B48', wood: '#A0774F', metal: '#5A4636',
  gold: '#F2D27A', silver: '#E4DED3', bronze: '#D9A57C', win: '#6E5844',
};
const rnd = (a, b) => a + Math.random() * (b - a);
const std = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.85, metalness: 0, ...o });

function gradientTex(top, bottom) {
  const c = document.createElement('canvas'); c.width = 2; c.height = 256;
  const g = c.getContext('2d'), gr = g.createLinearGradient(0, 0, 0, 256);
  gr.addColorStop(0, top); gr.addColorStop(1, bottom); g.fillStyle = gr; g.fillRect(0, 0, 2, 256);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
function blobTex() {
  const c = document.createElement('canvas'); c.width = c.height = 64;
  const g = c.getContext('2d'), gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  gr.addColorStop(0, 'rgba(60,40,20,.42)'); gr.addColorStop(0.6, 'rgba(60,40,20,.16)'); gr.addColorStop(1, 'rgba(60,40,20,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c);
}
function labelTex(n, xp, bg) {
  const c = document.createElement('canvas'); c.width = 256; c.height = 160;
  const g = c.getContext('2d'); g.fillStyle = bg; g.fillRect(0, 0, 256, 160);
  g.fillStyle = '#21180F'; g.textAlign = 'center';
  g.font = '800 84px Urbanist, system-ui, sans-serif'; g.fillText(n, 128, 86);
  g.font = '700 34px Urbanist, system-ui, sans-serif'; g.globalAlpha = 0.75; g.fillText(xp, 128, 134);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

function house(w, h, d, wall, roof) {
  const g = new THREE.Group();
  const body = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), std(wall)); body.position.y = h / 2; body.castShadow = body.receiveShadow = true; g.add(body);
  const r = new THREE.Mesh(new THREE.CylinderGeometry(0.01, w * 0.62, h * 0.42, 4, 1), std(roof));
  r.rotation.y = Math.PI / 4; r.scale.z = d / w; r.position.y = h + h * 0.21; r.castShadow = true; g.add(r);
  const wm = std(COL.win, { roughness: 0.4 });
  const rows = Math.max(1, Math.floor(h / 0.9)), cols = Math.max(1, Math.floor(w / 0.7));
  for (let i = 0; i < rows; i++) for (let j = 0; j < cols; j++) {
    const win = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.36, 0.04), wm);
    win.position.set(-w / 2 + (j + 0.5) * (w / cols), 0.55 + i * 0.85, d / 2 + 0.01); g.add(win);
  }
  return g;
}
function tree(s = 1) {
  const g = new THREE.Group();
  const t = new THREE.Mesh(new THREE.CylinderGeometry(0.07 * s, 0.1 * s, 0.7 * s, 6), std(COL.trunk)); t.position.y = 0.35 * s; t.castShadow = true; g.add(t);
  const leaf = std(COL.leaf[Math.floor(Math.random() * COL.leaf.length)], { flatShading: true });
  for (const [x, y, z, r] of [[0, 1.05, 0, 0.52], [0.25, 0.85, 0.1, 0.36], [-0.22, 0.9, -0.08, 0.38]]) {
    const b = new THREE.Mesh(new THREE.IcosahedronGeometry(r * s, 1), leaf); b.position.set(x * s, y * s, z * s); b.castShadow = true; g.add(b);
  }
  return g;
}
function bench() {
  const g = new THREE.Group(), m = std(COL.wood), mt = std(COL.metal);
  const seat = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.06, 0.34), m); seat.position.y = 0.32; seat.castShadow = true; g.add(seat);
  const back = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.26, 0.05), m); back.position.set(0, 0.52, -0.16); back.castShadow = true; g.add(back);
  for (const x of [-0.45, 0.45]) { const l = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.32, 0.3), mt); l.position.set(x, 0.16, 0); g.add(l); }
  return g;
}
function lamp() {
  const g = new THREE.Group();
  const p = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.05, 1.7, 8), std(COL.metal)); p.position.y = 0.85; p.castShadow = true; g.add(p);
  const b = new THREE.Mesh(new THREE.SphereGeometry(0.13, 12, 10), std('#FFF1C8', { emissive: '#FCE58E', emissiveIntensity: 0.5 })); b.position.y = 1.75; g.add(b);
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
  scene.background = gradientTex('#E2C99A', COL.sky);
  scene.fog = new THREE.Fog(COL.sky, 20, 42);
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 80);
  const target = new THREE.Vector3(0, 1.15, 0.2);

  scene.add(new THREE.HemisphereLight('#FFF4DE', '#B08A5E', 1.5));
  const sun = new THREE.DirectionalLight('#FFE7BE', 2.2);
  sun.position.set(-6, 10, 6); sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024); Object.assign(sun.shadow.camera, { left: -10, right: 10, top: 10, bottom: -10, near: 1, far: 30 });
  sun.shadow.bias = -0.0008; sun.shadow.radius = 4; scene.add(sun);

  // Suelo y plaza
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(80, 80), std(COL.ground)); ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene.add(ground);
  const plaza = new THREE.Mesh(new THREE.CylinderGeometry(7.2, 7.4, 0.16, 64), std(COL.curb)); plaza.position.y = 0.08; plaza.receiveShadow = true; scene.add(plaza);
  const top = new THREE.Mesh(new THREE.CylinderGeometry(7, 7, 0.02, 64), std(COL.plaza)); top.position.y = 0.17; top.receiveShadow = true; scene.add(top);
  const ring = new THREE.Mesh(new THREE.RingGeometry(2.3, 2.5, 48), std(COL.paving)); ring.rotation.x = -Math.PI / 2; ring.position.y = 0.185; scene.add(ring);
  const FLOOR = 0.18;

  // Pueblo al fondo y verde alrededor
  const houses = [[-6.2, -6.6, 1.8, 2.6, 1.6], [-3.9, -7.4, 1.6, 3.3, 1.5], [-1.6, -7.8, 2.0, 2.4, 1.6], [0.8, -7.6, 1.7, 3.6, 1.6], [3.2, -7.2, 1.9, 2.8, 1.5], [5.6, -6.5, 1.7, 2.2, 1.6]];
  houses.forEach(([x, z, w, h, d], i) => { const b = house(w, h, d, COL.wall[i % 4], COL.roof[i % 4]); b.position.set(x, 0, z); b.rotation.y = -x * 0.05; scene.add(b); });
  for (const [x, z, s] of [[-7.6, -3.4, 1.2], [7.4, -3.1, 1.1], [-8.2, 1.2, 1.0], [8.0, 1.8, 1.25], [-6.6, -5.2, 0.9], [6.8, -4.9, 0.95], [-5.2, 5.6, 0.8], [5.6, 5.2, 0.85], [-9.5, -6, 1.4], [9.6, -5.6, 1.3]]) {
    const t = tree(s); t.position.set(x, 0, z); t.rotation.y = rnd(0, 6); scene.add(t);
  }
  for (const [x, z, ry] of [[-4.6, -3.9, 0.5], [4.7, -3.8, -0.5]]) { const b = bench(); b.position.set(x, FLOOR, z); b.rotation.y = ry; scene.add(b); }
  for (const [x, z] of [[-5.8, -1.6], [5.9, -1.4]]) { const l = lamp(); l.position.set(x, FLOOR, z); scene.add(l); }

  // Podio
  const PODIUM = [{ x: 0, h: 0.8, c: COL.gold }, { x: -1.3, h: 0.55, c: COL.silver }, { x: 1.3, h: 0.38, c: COL.bronze }];
  const podium = PODIUM.map((p, i) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(1.25, p.h, 1.05), [std(p.c), std(p.c), std(p.c), std(p.c), new THREE.MeshStandardMaterial({ color: '#fff', roughness: 0.9 }), std(p.c)]);
    m.position.set(p.x, FLOOR + p.h / 2, 0); m.castShadow = m.receiveShadow = true; scene.add(m);
    m.userData.i = i; return m;
  });

  const blob = blobTex(), loader = new THREE.TextureLoader();
  const people = new Map();
  let rows = [];

  function setFace(i, xp) {
    const m = podium[i]; const old = m.material[4].map;
    m.material[4].map = labelTex(String(i + 1), xp, PODIUM[i].c); m.material[4].map.colorSpace = THREE.SRGBColorSpace; m.material[4].needsUpdate = true;
    if (old) old.dispose();
  }
  function freeSpot() {
    for (let k = 0; k < 30; k++) {
      const a = rnd(0, Math.PI * 2), r = rnd(2.6, 5.2), x = Math.cos(a) * r * 1.05, z = Math.sin(a) * r * 0.75 + 0.5;
      if (z < -3.4 || z > 3.6 || (Math.abs(x) < 2.4 && z < 2.6)) continue;
      if ([...people.values()].every(p => p.onPodium || Math.hypot(p.goal.x - x, p.goal.z - z) > 1)) return new THREE.Vector3(x, FLOOR, z);
    }
    return new THREE.Vector3(rnd(-4, 4), FLOOR, rnd(2, 3.4));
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
      else if (wasPod || !p.placed) { p.goal = freeSpot(); p.g.position.copy(p.goal); p.wait = rnd(0, 2.5); }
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
    const far = w < 420 ? 13.5 : 12;   // en el móvil, un poco más lejos para que quepa la plaza
    camera.position.set(0, far * 0.42, far * 0.9); camera.lookAt(target); camera.updateProjectionMatrix();
  }
  function step(dt) {
    t += dt;
    for (const p of people.values()) {
      const pos = p.g.position; let moving = false;
      if (!p.onPodium && !reduce) {
        if (p.wait > 0) p.wait -= dt;
        else {
          const dx = p.goal.x - pos.x, dz = p.goal.z - pos.z, d = Math.hypot(dx, dz), sp = p.speed * (p.tired ? 0.45 : 1);
          if (d < 0.05) { p.wait = rnd(1.2, 4.5); p.goal = freeSpot(); }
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

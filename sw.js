// Guarda la app en el móvil para que abra rápido y funcione sin conexión.
// Al cambiar cualquier archivo, sube VERSION para que los móviles descarguen la nueva.
const VERSION = 'v143';
const CACHE = `modo-campana-${VERSION}`;
const SHELL = [
  './', 'index.html', 'styles.css', 'app.js', 'config.js', 'character.js', 'scene.js', 'manifest.webmanifest',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png', 'icons/favicon.png',
  'assets/cofre.png', 'assets/logo.png', 'assets/plaza3d.jpg', 'assets/cofre-abierto.png', 'assets/moneda.png', 'assets/jefe.png',
  'assets/items/llavero.png', 'assets/items/botella.png', 'assets/items/auriculares.png', 'assets/items/movil.png',
  'assets/items/mancuerna.png', 'assets/items/handycam.png', 'assets/items/skate.png', 'assets/food/base.json',
];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(SHELL.map(url => new Request(url, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Primero la red (para recibir cambios), y si no hay conexión, lo guardado.
self.addEventListener('fetch', event => {
  const { request } = event;
  if (request.method !== 'GET') return;
  event.respondWith(
    // Lo de la propia app se pide siempre comprobando si hay versión nueva (sin tirar de la caché del navegador)
    fetch(request.url.startsWith(self.location.origin) ? new Request(request, { cache: 'no-cache' }) : request)
      .then(response => {
        if (response.ok && (request.url.startsWith(self.location.origin) || request.url.includes('fonts.g') || request.url.includes('cdn.jsdelivr.net'))) {
          const copy = response.clone();
          caches.open(CACHE).then(cache => cache.put(request, copy));
        }
        return response;
      })
      .catch(() => caches.match(request).then(hit => hit || (request.mode === 'navigate' ? caches.match('index.html') : Response.error())))
  );
});

// Avisos al móvil: se muestran aunque la app esté cerrada
self.addEventListener('push', event => {
  let data = {};
  try { data = event.data ? event.data.json() : {}; } catch (e) { data = { title: 'Modo Campaña', body: event.data ? event.data.text() : '' }; }
  event.waitUntil(self.registration.showNotification(data.title || 'Modo Campaña', {
    body: data.body || '', icon: 'icons/icon-192.png', badge: 'icons/favicon.png',
    tag: data.tag || 'modo-campana', renotify: true, data: { url: data.url || './' },
  }));
});
self.addEventListener('notificationclick', event => {
  event.notification.close();
  const url = new URL((event.notification.data && event.notification.data.url) || './', self.registration.scope).href;
  event.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    const open = list.find(c => c.url.startsWith(self.registration.scope));
    return open ? open.focus() : self.clients.openWindow(url);
  }));
});

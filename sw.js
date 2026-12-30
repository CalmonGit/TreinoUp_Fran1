// Service worker do TreinoUp Fran1: guarda o app para funcionar offline.
// Ao mudar qualquer arquivo do app, aumente a versão abaixo E o ?v= no index.html.
// Os caches deste app começam com 'fran1-' e só eles são apagados aqui, para não mexer em outro app do mesmo site.
const CACHE = 'fran1-v5';
const FILES = ['./', 'index.html', 'style.css', 'app.js', 'edit.js', 'data.js', 'db.js', 'views.js', 'dash.js', 'nutri.js', 'backup.js', 'cal.js', 'exfig.js', 'body.js', 'food.js', 'data/alimentos.json', 'manifest.webmanifest',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png',
  'img/body-front.svg', 'img/body-back.svg'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('fran1-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  e.respondWith(
    fetch(e.request).then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return r; })
      .catch(() => caches.match(e.request, { ignoreSearch: true, cacheName: CACHE }).then(r => r || caches.match('index.html', { cacheName: CACHE })))
  );
});

// Offline support: the page itself (and the Playgama SDK file + config) is network-first (so updates arrive straight away), everything else is
// cache-first (hashed build files never change). Bump VERSION to drop old caches.
const VERSION = 'nr-v3';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  // the page and the files whose names never change (SDK runtime + its config) are network-first
  const isPage = req.mode === 'navigate' || /playgama-bridge(-config\.json|\.js)$/.test(new URL(req.url).pathname);
  e.respondWith((async () => {
    const cache = await caches.open(VERSION);
    if (isPage) {
      try { const res = await fetch(req); cache.put(req, res.clone()); return res; }
      catch { return (await cache.match(req)) || (await cache.match('./')) || Response.error(); }
    }
    const hit = await cache.match(req);
    if (hit) return hit;
    const res = await fetch(req);
    if (res.ok) cache.put(req, res.clone());
    return res;
  })());
});

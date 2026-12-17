// Paper Hexa service worker — generated at build time by the plugin in vite.config.ts.
// The build fills in the cache version and the list of hashed files below.
const CACHE = 'paperhexa-01682dadff';
const ASSETS = ["./assets/clear-0-Bub9MMeb.mp3","./assets/clear-1-CFOnMDLW.mp3","./assets/clear-2-kD9C2f8D.mp3","./assets/clear-3-C1UcygEr.mp3","./assets/clear-4-BDejNzz3.mp3","./assets/clear-5-CbLD3BgF.mp3","./assets/clear-6-j5hYiQlU.mp3","./assets/index-BGoSiR8Q.js","./assets/index-Cf1uHcgc.css","./assets/lose-BuStfsiR.mp3","./assets/music-0-Bweoj0kh.mp3","./assets/music-1-DbneEs53.mp3","./assets/music-2-rGAzAcpW.mp3","./assets/music-3-CcrLCaV8.mp3","./assets/nunito-latin-600-normal-CPinSj-u.woff2","./assets/nunito-latin-700-normal-B4hTF2YR.woff2","./assets/nunito-latin-800-normal-BP3b_YVP.woff2","./assets/patrick-hand-latin-400-normal-DxTasVrt.woff2","./assets/smash-CnIau86W.mp3","./assets/unlock-DfrYkajZ.mp3","./assets/win-pRQxTAGi.mp3","./playgama-bridge.js"];
// App icons (icon-192/512, maskable) are left out on purpose: only the browser uses them when installing,
// and it fetches them itself. Precaching them would add ~70 KB to every first visit.
const CORE = ['./', './index.html', './manifest.webmanifest', './favicon-32.png'];

// Precache the whole game on first visit so repeat visits (and offline play) need only the page itself.
self.addEventListener('install', (e) => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll([...CORE, ...ASSETS])));
});

// Drop caches from older releases.
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => (k.startsWith('paperhexa-') || k.startsWith('hexabloom-')) && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

const put = (req, res) => {
  if (res.ok) {
    const copy = res.clone();
    caches.open(CACHE).then((c) => c.put(req, copy));
  }
  return res;
};

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;

  // Pages: network first so updates show up, but fall back to the cached copy if the network
  // is offline or takes longer than 3 s.
  if (req.mode === 'navigate') {
    e.respondWith(
      new Promise((resolve) => {
        let done = false;
        const fallback = () =>
          caches.match(req).then((r) => r || caches.match('./index.html')).then((r) => {
            if (!done && r) {
              done = true;
              resolve(r);
            }
          });
        const timer = setTimeout(fallback, 3000);
        fetch(req)
          .then((res) => {
            clearTimeout(timer);
            if (!done) {
              done = true;
              resolve(put(req, res));
            } else put(req, res);
          })
          .catch(() => {
            clearTimeout(timer);
            fallback().then(() => {
              if (!done) resolve(Response.error());
            });
          });
      }),
    );
    return;
  }

  // Hashed assets never change: cache first.
  e.respondWith(caches.match(req).then((hit) => hit || fetch(req).then((res) => put(req, res))));
});

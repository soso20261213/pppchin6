// 同網域的 App 共用快取空間：只清自己前綴的舊快取，不動其他 App
const PREFIX = 'pppchin6-num-iching-';
const CACHE = 'pppchin6-num-iching-v20.3.0';
const ASSETS = ['./', './index.html', './hexagrams.js', './yaos_a.js', './yaos_b.js', './manifest.webmanifest', './icon.svg?v=4'];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith(PREFIX) && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request)
      .then((r) => {
        const copy = r.clone();
        caches.open(CACHE).then((c) => c.put(e.request, copy));
        return r;
      })
      .catch(() => caches.match(e.request, { ignoreSearch: true }))
  );
});

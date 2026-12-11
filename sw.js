// Keeps the app itself on the phone so it opens with no internet.
// Exchange-rate requests go straight to the network; the page saves the last rate itself.
const CACHE = 'rupee-taka-v4';
const SHELL = [
  './',
  'index.html',
  'manifest.webmanifest',
  'fonts/geist.woff2',
  'icons/icon-180.png',
  'icons/icon-192.png',
  'icons/icon-512.png',
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  const url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== self.location.origin) return;

  // The page itself: try the network for up to 3 s so updates show at once,
  // otherwise open the copy saved on the phone.
  if (req.mode === 'navigate') {
    e.respondWith(
      caches.open(CACHE).then(async (cache) => {
        const net = fetch(req).then((res) => { if (res.ok) cache.put('./', res.clone()); return res; });
        const timeout = new Promise((r) => setTimeout(r, 3000));
        const res = await Promise.race([net.catch(() => null), timeout]);
        return res || (await cache.match('./')) || net;
      })
    );
    return;
  }

  // Fonts and icons: serve from the phone, refresh the copy in the background.
  e.respondWith(
    caches.open(CACHE).then(async (cache) => {
      const key = req.mode === 'navigate' ? './' : req;
      const cached = await cache.match(key, { ignoreSearch: true });
      const fresh = fetch(req)
        .then((res) => {
          if (res.ok) cache.put(key, res.clone());
          return res;
        })
        .catch(() => cached);
      return cached || fresh;
    })
  );
});

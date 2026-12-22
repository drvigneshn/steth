const CACHE = 'stethoscape-v0.7.1';
const CORE = ['./', 'index.html', 'privacy.html', 'page.css', 'manifest.webmanifest', 'icon.svg', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png', 'favicon-32.png'];
// Look only in this app's cache: github.io is one origin shared by several projects.
const fromCache = r => caches.open(CACHE).then(c => c.match(r, { ignoreSearch: true }));
self.addEventListener('install', e => {
  self.skipWaiting();
  // cache: 'reload' skips the browser's HTTP cache, so a new version never installs an old page.
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE.map(u => new Request(u, { cache: 'reload' }))).catch(() => {})));
});
self.addEventListener('activate', e => {
  // Only ever delete this app's own caches.
  e.waitUntil(
    caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('stethoscape-') && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  if (new URL(req.url).origin !== self.location.origin) return;
  // Pages: network first, so an online user always gets the current version; the cache is the offline fallback.
  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req, { cache: 'no-cache' }).then(res => {
        if (res && res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
        return res;
      }).catch(() => fromCache(req).then(r => r || fromCache('index.html')))
    );
    return;
  }
  // Everything else: stale-while-revalidate (works offline, refreshes in the background).
  e.respondWith(
    fromCache(req).then(cached => {
      const net = fetch(req).then(res => {
        if (res && res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
        return res;
      }).catch(() => cached);
      return cached || net;
    })
  );
});

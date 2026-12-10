// PEGS v15 service worker.
// App files: network first (so a reload always gets the newest version),
// falling back to the saved copy when offline. Images: saved copy first.
// League data and the PEGS server are never cached here.
const VERSION = '15.0.14';
const CACHE = `pegs-app-${VERSION}`;
const SHELL = ['./', './index.html', './styles.css', './boot.js', './app.js', './config.js', './vendor/pegs-xlsx.js', './manifest.webmanifest', './pegs-icon.svg', './assets/pegs-notify-192.png', './assets/stadium-theatrical.webp', './assets/intro/pegs-crest.webp', './assets/intro/afl-emblem.webp'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => Promise.allSettled(SHELL.map(u => c.add(u)))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('pegs-') && k !== CACHE && k !== 'pegs-league-data-v15').map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('message', e => { if (e.data?.type === 'SKIP_WAITING') self.skipWaiting(); });

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;              // PEGS server, photos: straight to the network
  if (/league-data\.js|legacy-archive-data\.js/.test(url.pathname)) return; // bundled data (older setups): never kept
  const isImage = /\.(webp|png|jpe?g|svg|gif|ico)$/i.test(url.pathname);
  if (isImage) {
    e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return res;
    })));
    return;
  }
  // Always check with the server (no stale copies from the browser's own cache).
  e.respondWith(fetch(req, { cache: 'no-cache' }).then(res => {
    if (res.ok && (req.mode === 'navigate' || /\.(js|css|webmanifest|html)$/i.test(url.pathname) || url.pathname.endsWith('/'))) {
      const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy));
    }
    return res;
  }).catch(() => caches.match(req, { ignoreSearch: true }).then(hit => hit || (req.mode === 'navigate' ? caches.match('./index.html') : Response.error()))));
});

// Phone notifications.
self.addEventListener('push', e => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (_) { d = { title: 'PEGS', body: e.data ? e.data.text() : '' }; }
  e.waitUntil(self.registration.showNotification(d.title || 'PEGS', {
    body: d.body || '', tag: d.tag || undefined, renotify: Boolean(d.tag),
    icon: './assets/pegs-notify-192.png', badge: './assets/pegs-notify-192.png',
    data: { url: d.url || '#home' }
  }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const target = new URL(e.notification.data?.url || '#home', self.registration.scope).href;
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    for (const c of list) {
      if (c.url.startsWith(self.registration.scope)) { c.navigate?.(target).catch(() => {}); return c.focus(); }
    }
    return self.clients.openWindow(target);
  }));
});

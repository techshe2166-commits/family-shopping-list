// Service worker: lets the app open without internet and install to the home screen.
const V = 'shop-v34';
const SHELL = ['./', 'index.html', 'art.js', 'photos.js', 'photos.html', 'manifest.webmanifest', 'firebase-config.js', 'privacy.html',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(V).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V && k !== PHOTOS).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
const PHOTOS = 'shop-photos'; // product photos survive app updates
const STATIC_HOSTS = ['fonts.googleapis.com', 'fonts.gstatic.com', 'www.gstatic.com'];
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);
  const same = u.origin === self.location.origin;
  if (same && (r.mode === 'navigate' || /\.(html|js)$/.test(u.pathname) || u.pathname.endsWith('/'))) {
    // App files: network first so updates arrive, cache when offline.
    e.respondWith(fetch(r.url, {cache: 'no-cache', credentials: 'same-origin'}).then(res => {
      const copy = res.clone(); caches.open(V).then(c => c.put(r, copy)); return res;
    }).catch(() => caches.match(r).then(m => m || caches.match('index.html'))));
    return;
  }
  if (u.hostname === 'upload.wikimedia.org') {
    // Product photos: cache first, so they show offline and load once.
    e.respondWith(caches.open(PHOTOS).then(c => c.match(r).then(m => m || fetch(r).then(res => {
      if (res.ok || res.type === 'opaque') c.put(r, res.clone()); return res;
    }))));
    return;
  }
  if (same || (STATIC_HOSTS.includes(u.hostname) && (u.hostname !== 'www.gstatic.com' || u.pathname.startsWith('/firebasejs/')))) {
    // Icons, fonts, Firebase library: cache first, refresh in background.
    e.respondWith(caches.open(V).then(c => c.match(r).then(m => {
      const net = fetch(r).then(res => { if (res.ok || res.type === 'opaque') c.put(r, res.clone()); return res; });
      return m || net;
    })));
  }
});

// Alerts sent by the deals agent (Firebase Cloud Messaging), even when the app is closed.
self.addEventListener('push', e => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (x) { d = {notification: {body: e.data && e.data.text()}}; }
  const n = d.notification || d.data || {};
  e.waitUntil(self.registration.showNotification(n.title || 'רשימת הקניות', {
    body: n.body || '', icon: 'icons/icon-192.png', badge: 'icons/icon-192.png', tag: n.tag || 'shop-push', lang: 'he', dir: 'rtl'}));
});

// Tapping an alert opens the app.
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({type: 'window', includeUncontrolled: true}).then(cs => {
    for (const c of cs) if ('focus' in c) return c.focus();
    return self.clients.openWindow('./');
  }));
});

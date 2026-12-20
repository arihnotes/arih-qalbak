const CACHE = 'arih-qalbak-v2';
const SHELL = ['./','index.html','styles.css','app.js','data.js','manifest.webmanifest','icon-192.png','icon-512.png','favicon.png'];
const FRESH = ['data.js','index.html','./'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE && k !== 'arih-thumbs').map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const isThumb = url.hostname === 'i.ytimg.com' || url.hostname === 'yt3.ggpht.com' || url.hostname === 'yt3.googleusercontent.com';
  if (isThumb) {
    e.respondWith(caches.open('arih-thumbs').then(async c => {
      const hit = await c.match(req);
      if (hit) return hit;
      try { const res = await fetch(req); if (res.ok) c.put(req, res.clone()); return res; }
      catch (err) { return Response.error(); }
    }));
    return;
  }
  if (url.origin !== location.origin) return;
  const path = url.pathname.split('/').pop() || 'index.html';
  const networkFirst = req.mode === 'navigate' || FRESH.indexOf(path) !== -1;
  if (networkFirst) {
    e.respondWith((async () => {
      const c = await caches.open(CACHE);
      try {
        const res = await fetch(req);
        if (res.ok) c.put(req.mode === 'navigate' ? 'index.html' : req, res.clone());
        return res;
      } catch (err) {
        return (await c.match(req.mode === 'navigate' ? 'index.html' : req)) || (await c.match('index.html')) || Response.error();
      }
    })());
    return;
  }
  e.respondWith(caches.open(CACHE).then(async c => {
    const hit = await c.match(req, { ignoreSearch: true });
    if (hit) return hit;
    try { const res = await fetch(req); if (res.ok) c.put(req, res.clone()); return res; }
    catch (err) { return Response.error(); }
  }));
});

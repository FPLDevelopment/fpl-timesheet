const CACHE = 'fpl-timesheet-v37';
const ASSETS = ['./', './index.html', './manifest.json', './apple-touch-icon.png', './icon-192.png', './icon-512.png', './icon-192-maskable.png', './icon-512-maskable.png', './screenshot-wide.png', './screenshot-narrow.png', './vendor/jspdf.umd.min.js', './vendor/jspdf.plugin.autotable.min.js', './vendor/DancingScript.ttf'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)));
});

self.addEventListener('activate', e => {
  // Only delete this app's old caches. Other apps on the same origin
  // (for example FPL Training's fpl-training-* caches) must be left alone.
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('fpl-timesheet-') && k !== CACHE).map(k => caches.delete(k)))));
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith((async () => {
    const cached = await caches.match(e.request);
    if (cached) return cached;
    const url = new URL(e.request.url);
    if (e.request.mode === 'navigate' || url.pathname.endsWith('/')) {
      const page = await caches.match('./index.html');
      if (page) return page;
    }
    return fetch(e.request);
  })());
});

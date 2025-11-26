
self.addEventListener('install', e => {
  e.waitUntil(caches.open('simulacion-cache').then(cache => {
    return cache.addAll(['./simulacion_excel_pwa.html','./manifest.json']);
  }));
});
self.addEventListener('fetch', e => {
  e.respondWith(caches.match(e.request).then(response => response || fetch(e.request)));
});

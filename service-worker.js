self.addEventListener('install', event => {
  event.waitUntil(
    caches.open('checklist-a1-v5').then(cache => cache.addAll([
      './',
      'index.html',
      'items.json',
      'manifest.json'
    ]))
  );
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(resp => resp || fetch(event.request))
  );
});
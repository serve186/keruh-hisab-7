const CACHE_NAME = 'keruh-hisab-7-v1';
const ASSETS = [
  '/keruh-hisab-7/',
  '/keruh-hisab-7/index.html',
  '/keruh-hisab-7/owner.html',
  '/keruh-hisab-7/ceo.html',
  '/keruh-hisab-7/manifest.json',
  '/keruh-hisab-7/icon-192.png',
  '/keruh-hisab-7/icon-512.png'
];

self.addEventListener('install', event => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS).catch(() => {}))
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(clients.claim());
});

self.addEventListener('fetch', event => {
  event.respondWith(
    fetch(event.request).catch(() => caches.match(event.request))
  );
});

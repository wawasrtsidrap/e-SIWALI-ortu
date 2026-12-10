const CACHE_NAME = 'esiwali-ortu-v3';
const APP_SHELL_ASSETS = [
  './manifest.webmanifest',
  './batik.css',
  './styles.css',
  './app-tpl-a.js',
  './app-tpl-b.js',
  './app-tpl-c.js',
  './app-rubrik-a.js',
  './app-rubrik-b.js',
  './app-auth.js',
  './app-home.js',
  './app-tabs.js',
  './app-rapor-tab.js',
  './app-rapor-meta.js',
  './app-rapor-print.js',
  './icon-192.png',
  './icon-512.png'
];
self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) {
      return cache.addAll(APP_SHELL_ASSETS);
    }).then(function () {
      return self.skipWaiting();
    })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(
        keys.map(function (key) {
          if (key !== CACHE_NAME) {
            return caches.delete(key);
          }
          return null;
        })
      );
    }).then(function () {
      return self.clients.claim();
    })
  );
});

self.addEventListener('fetch', function (event) {
  const req = event.request;
  if (!req || req.method !== 'GET') return;

  const url = req.url || '';
  if (url.indexOf('script.google.com') !== -1 || url.indexOf('googleusercontent.com') !== -1) {
    return;
  }

  // Network-first untuk HTML agar pembaruan cepat masuk, cache-first untuk ikon/manifest
  if (req.mode === 'navigate' || url.indexOf('.html') !== -1) {
    event.respondWith(
      fetch(req).then(function (res) {
        const clone = res.clone();
        caches.open(CACHE_NAME).then(function (c) { c.put(req, clone); });
        return res;
      }).catch(function () {
        return caches.match(req).then(function (cached) {
          return cached || caches.match('./index.html');
        });
      })
    );
    return;
  }

  event.respondWith(
    caches.match(req).then(function (cached) {
      return cached || fetch(req).then(function (res) {
        const clone = res.clone();
        caches.open(CACHE_NAME).then(function (c) { c.put(req, clone); });
        return res;
      });
    })
  );
});
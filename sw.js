const CACHE_NAME = 'konverter-struk-offline-v1';

const ASSETS_TO_CACHE = [
  './',
  './index.html',
  './libs/tesseract/tesseract.min.js',
  './libs/tesseract/worker.min.js',
  './libs/tesseract/tesseract-core.wasm.js',
  './libs/tesseract/tesseract-core.wasm',
  './libs/tesseract/tesseract-core-simd.wasm.js',
  './libs/tesseract/tesseract-core-simd.wasm',
  './libs/tesseract/lang-data/ind.traineddata.gz'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS_TO_CACHE))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.map((key) => (key !== CACHE_NAME ? caches.delete(key) : null))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request))
  );
});

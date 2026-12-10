// Service worker sederhana: simpan kulit pembungkus (ikon, halaman) supaya bisa dipasang sebagai aplikasi.
// Data keuangan tetap diambil langsung dari https://mulya-jaya.vercel.app (tidak disimpan di HP).
const CACHE = 'mulya-jaya-v2';
const FILES = ['./', 'index.html', 'manifest.json', 'icons/icon-72.png', 'icons/icon-96.png', 'icons/icon-128.png',
  'icons/icon-144.png', 'icons/icon-152.png', 'icons/icon-192.png', 'icons/icon-512.png'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((n) => n !== CACHE).map((n) => caches.delete(n)))));
  self.clients.claim();
});
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return; // aplikasi asli tidak di-cache
  e.respondWith(fetch(e.request).catch(() => caches.match(e.request)));
});

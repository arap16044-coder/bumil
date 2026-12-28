/* Tampilan diambil dari internet dulu supaya selalu terbaru, dan dari simpanan HP saat internet putus.
   Catatan dan foto tidak disimpan di sini. */
const SIMPANAN = 'bumil-1';
self.addEventListener('install', e => {
  e.waitUntil(caches.open(SIMPANAN).then(c => c.addAll(['./', 'manifest.webmanifest', 'ikon-192.png'])));
  self.skipWaiting();
});
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    fetch(e.request)
      .then(r => {
        if (r.ok) {
          const salinan = r.clone();
          e.waitUntil(caches.open(SIMPANAN).then(c => c.put(e.request, salinan)));
        }
        return r;
      })
      .catch(async () => (await caches.match(e.request, { ignoreSearch: true })) || Response.error())
  );
});

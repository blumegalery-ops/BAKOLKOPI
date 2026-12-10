/* Service worker aplikasi SPPD.
 * Tujuan: aplikasi dapat dipasang di layar utama dan terbuka cepat.
 * - index.html : SELALU diambil dari jaringan lebih dulu (agar pembaruan langsung berlaku); salinan lama hanya dipakai bila offline.
 * - berkas statis (ikon, pustaka) : disimpan di perangkat untuk mempercepat.
 * - DATA (Supabase API) : TIDAK PERNAH disimpan atau dicegat. Data selalu langsung dari server.
 * Ubah nama VERSI bila berkas statis (mis. folder vendor) diganti, agar simpanan lama dibuang.
 */
const VERSI = 'sppd-v2';
const CDN = ['cdn.jsdelivr.net'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSI).then(c => c.addAll(['./', 'manifest.webmanifest', 'ikon/icon-192.png']).catch(() => { })).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSI).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

const jaringanDulu = async (req) => {
  const cache = await caches.open(VERSI);
  try {
    const res = await Promise.race([fetch(req.mode === 'navigate' ? req.url : req, { cache: 'no-cache' }), new Promise((_, no) => setTimeout(() => no(new Error('lambat')), 6000))]);
    if (res && res.ok) cache.put(req.mode === 'navigate' ? './' : req, res.clone());
    return res;
  } catch (_) {
    return (await cache.match(req, { ignoreSearch: true })) || (await cache.match('./')) || Response.error();
  }
};
const simpanDulu = async (req) => {
  const cache = await caches.open(VERSI);
  const ada = await cache.match(req);
  if (ada) return ada;
  const res = await fetch(req);
  if (res && (res.ok || res.type === 'opaque')) cache.put(req, res.clone());
  return res;
};
const segarkan = async (req) => {   // tampilkan simpanan, perbarui di belakang layar
  const cache = await caches.open(VERSI);
  const ada = await cache.match(req);
  const baru = fetch(req).then(res => { if (res && res.ok) cache.put(req, res.clone()); return res; }).catch(() => ada);
  return ada || baru;
};

self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET') return;                                  // simpan/ubah data tidak disentuh
  if (url.origin === location.origin) {
    if (req.mode === 'navigate') return e.respondWith(jaringanDulu(req));
    return e.respondWith(segarkan(req));
  }
  if (CDN.includes(url.hostname)) return e.respondWith(simpanDulu(req));   // pustaka berversi tetap
  // selain itu (termasuk API Supabase): biarkan langsung ke jaringan
});

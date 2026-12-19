/* Service worker: aplikasi tetap terbuka cepat dan halaman utama tersedia saat sinyal buruk.
   Data (Supabase) TIDAK pernah disimpan di sini; permintaan ke server data selalu langsung ke jaringan.
   Halaman utama diambil dari jaringan lebih dulu, sehingga pembaruan index.html langsung terpakai; bila jaringan lambat dipakai salinan tersimpan.
   Bila Anda mengubah daftar ASET di bawah, naikkan nomor VERSI agar cadangan lama diganti. */
const VERSI = 'sppd-20261219i';
const ASET = ['./', 'index.html', 'manifest.webmanifest',
  'ikon/favicon-32.png', 'ikon/icon-192.png', 'ikon/icon-512.png', 'ikon/apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSI).then(c => Promise.all(ASET.map(u => c.add(u).catch(() => { })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('sppd-') && k !== VERSI).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin) return;           // server data dan CDN: langsung ke jaringan
  if (r.mode === 'navigate' || u.pathname.endsWith('/index.html') || u.pathname.endsWith('/')) {   // halaman utama: jaringan dulu
    // Bila jaringan lambat (lebih dari 2,5 detik), tampilkan salinan tersimpan lebih dulu agar aplikasi tidak menggantung;
    // unduhan tetap berjalan di belakang dan dipakai pada pembukaan berikutnya.
    e.respondWith((async () => {
      const cadangan = () => caches.match('index.html').then(m => m || caches.match('./'));
      const jaringan = fetch(r).then(res => { if (res.ok) { const salin = res.clone(); caches.open(VERSI).then(c => c.put('index.html', salin)); } return res; });
      jaringan.catch(() => { });
      e.waitUntil(jaringan.catch(() => { }));
      try {
        const lebih = await Promise.race([jaringan, new Promise(ok => setTimeout(() => ok(null), 2500))]);
        if (lebih) return lebih;
        return (await cadangan()) || await jaringan;
      } catch (_) { return (await cadangan()) || Response.error(); }
    })());
    return;
  }
  if (u.pathname.endsWith('/manifest.webmanifest')) {   // nama/ikon aplikasi: jaringan dulu agar perubahan langsung terpakai
    e.respondWith(fetch(r).then(res => { if (res.ok) { const salin = res.clone(); caches.open(VERSI).then(c => c.put(r, salin)); } return res; })
      .catch(() => caches.match(r)));
    return;
  }
  e.respondWith(caches.match(r).then(m => m || fetch(r).then(res => { if (res.ok) { const salin = res.clone(); caches.open(VERSI).then(c => c.put(r, salin)); } return res; })));
});

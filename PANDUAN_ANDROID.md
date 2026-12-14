# Aplikasi SPPD Prokompim di HP Android

Aplikasi SPPD yang sudah berjalan di GitHub Pages sekarang dapat **dipasang di layar utama HP Android** dan dibuka layar penuh seperti aplikasi biasa (teknologi **PWA**). Tidak perlu Play Store. Alamat dan database Supabase tetap yang sama.

## 1. Isi paket ini

```
index.html               <- aplikasi (versi baru: tampilan HP + dukungan PWA); MENIMPA index.html lama
manifest.webmanifest     <- BARU: nama dan ikon aplikasi
sw.js                    <- BARU: membuat aplikasi dapat dipasang dan terbuka lebih cepat (tidak menyimpan data)
ikon/                    <- ikon aplikasi dan favicon tab browser (logo baru: lembar surat + penanda lokasi); UNGGAH ULANG seluruh isi folder ini
PANDUAN_ANDROID.md       <- berkas ini (tidak perlu diunggah)
```

Yang berubah di aplikasi:
- menu atas ringkas dan dapat digeser; daftar kegiatan tampil sebagai kartu;
- lembar cetak (Surat Tugas, SPD, Kuitansi, RPD, Rekap RPD, Nota Dinas) diperkecil otomatis agar muat di layar HP; cubit untuk memperbesar;
- tombol dan isian lebih besar agar mudah disentuh;
- tautan **"Pasang di HP"** (muncul bila HP mengizinkan pemasangan).

**Hasil cetak ke kertas dan PDF tidak berubah** (sudah diperiksa: halaman, ukuran A4, dan isi sama dengan sebelumnya). Fungsi lain (alur kegiatan, hak akses, ekspor Excel) tidak diubah.

## 2. Mengunggah ke GitHub

1. Buka repositori aplikasi di GitHub → **Add file → Upload files**.
2. Seret **seluruh isi paket ini kecuali `PANDUAN_ANDROID.md`**: `index.html`, `manifest.webmanifest`, `sw.js`, dan folder `ikon`.
   Semuanya harus berada di **tempat yang sama dengan `index.html` lama** (akar repositori).
3. **Commit changes**. Tunggu 1–3 menit.
4. Buka alamat aplikasi dari HP (Chrome).

Perubahan ini **tidak menyentuh database**; tidak ada SQL yang perlu dijalankan.

## 3. Memasang di HP

**Cara 1:** di layar masuk, ketuk **"Pasang aplikasi di HP"** → **Instal**. (Setelah masuk, tautannya **"Pasang di HP"** di pojok kanan atas.)

**Cara 2:** di Chrome ketuk menu **⋮** → **Instal aplikasi** (atau **Tambahkan ke layar utama** → **Instal**).

Setelah terpasang, buka dari ikon di layar utama. Tahan ikon untuk jalan pintas **Kegiatan baru** dan **Daftar kegiatan**.

Pakai **Chrome** (bukan dari dalam WhatsApp/Facebook; di sana ketuk **Buka di Chrome** dulu). iPhone: Safari → **Bagikan → Tambah ke Layar Utama** (fungsi cetak di iPhone terbatas).

## 4. Memakai di HP

| Kebutuhan | Cara |
|---|---|
| Berpindah menu | Geser baris menu di bagian atas |
| Melihat dokumen | Buka kegiatan → **Cetak …**; lembar A4 tampil diperkecil, **cubit** untuk memperbesar |
| Simpan PDF | **Cetak / simpan PDF** → pilih **Simpan sebagai PDF** → Simpan (masuk folder *Download*); bagikan lewat WhatsApp/email |
| Cetak ke printer | Pada jendela cetak pilih printer Wi-Fi/Mopria (A4, skala 100%). Bila ragu, simpan PDF dan cetak dari komputer |
| Ekspor Excel (admin) | Menu **Ekspor** → berkas terunduh ke *Download* |
| Menyusun kegiatan | Bisa, tetapi kegiatan dengan banyak peserta lebih nyaman di komputer/tablet |

## 5. Pembaruan aplikasi

Cukup mengganti `index.html` di GitHub seperti biasa. HP mengambil versi terbaru **setiap aplikasi dibuka dengan internet**, tidak perlu memasang ulang. Bila tampilan masih lama: tutup aplikasi sepenuhnya lalu buka lagi.

Mengganti ikon: ganti berkas di folder `ikon/` (nama sama; PNG persegi 192, 512, 512 *maskable*, 180 piksel, dan `favicon-32.png` 32 piksel), unggah, lalu hapus dan pasang ulang aplikasi di HP agar ikon berubah. Ikon bawaan bukan lambang resmi daerah.

**Logo di header:** logo yang sama kini tampil kecil di pojok kiri atas aplikasi (diambil dari favicon di `index.html`).

**Menu Bon (laporan Bendahara):** muncul otomatis bagi PPTK, Bendahara, Kepala Bagian, dan Admin (Operator tidak melihatnya). Berisi rekap bon per pegawai, potongan pada uang SPPD, unduh Excel, dan cetak; Bendahara/Admin dapat mencatat bon di sini. Bon tidak tercetak pada dokumen SPJ. Tidak perlu menjalankan SQL baru (memakai fitur uang muka yang sudah terpasang dari `13_pagu_dan_uang_muka.sql`), cukup mengganti `index.html`.

**Halaman masuk (login):** lambang Kabupaten Batang tampil di tengah, di bawahnya nama instansi (Bagian Prokompim, Setda Kabupaten Batang). Kotak login selalu berada di tengah layar dan menyesuaikan ukuran HP (layar kecil sampai besar, potret maupun landscape, juga di tablet dan komputer). Lambang diambil dari data yang sudah tertanam di `index.html`, jadi cukup mengganti `index.html`.

**Favicon (ikon di tab browser):** logo baru sudah tertanam di `index.html` (tidak bergantung pada berkas lain), jadi cukup mengganti `index.html`. Bila tab browser masih menampilkan ikon lama, tutup tab lalu buka lagi atau tekan Ctrl+F5 (browser menyimpan favicon agak lama). Berkas `ikon/favicon.svg` dan `ikon/logo.svg` disertakan sebagai sumber logo (SVG) bila ingin dipakai untuk keperluan lain.

## 6. Keterbatasan

- **Butuh internet**; data ada di Supabase dan **tidak disimpan di HP**. Tanpa internet hanya layar masuk yang terbuka dan muncul pemberitahuan *"Tidak ada koneksi internet"*.
- Aplikasi ini tidak ada di Play Store; dibagikan lewat alamat (link).

## 7. Keamanan

- Aktifkan kunci layar HP. Sesi login tersimpan sampai Anda memilih **Keluar**; pakai **Keluar** bila HP dipinjamkan.
- HP hilang: nonaktifkan akun pada tabel `pengguna` di Supabase (Table Editor → `pengguna` → kolom `aktif` = *false*), atau ganti kata sandi akun di Authentication → Users.
- Berkas PDF/Excel yang diunduh berisi data pegawai: hapus dari folder *Download* bila tidak diperlukan.

## 8. Opsi file APK

**PWA di atas biasanya sudah cukup.** File `.apk` hanya diperlukan bila ingin membagikan berkas APK atau mengelola lewat MDM.

> **Belum diuji:** alat pembuat APK (Android SDK) tidak tersedia di lingkungan saya, jadi langkah ini mengikuti dokumentasi alatnya dan belum saya coba.

**PWABuilder (paling mudah):**
1. Buka **pwabuilder.com**, masukkan alamat aplikasi, klik **Start**.
2. **Package for stores → Android**; isi nama paket (mis. `id.go.batangkab.sppd`), pilih **Signing key: New**.
3. **Download**. ZIP berisi APK, AAB, dan **kunci penandatanganan**. **Simpan kunci dan sandinya** baik-baik; tanpa kunci yang sama, pembaruan tidak bisa dipasang di atas versi lama.
4. Salin APK ke HP, ketuk, izinkan **Instal dari sumber tidak dikenal**.

**Catatan penting:** APK jenis ini hanya tampil **tanpa bilah alamat** bila situs memuat berkas `/.well-known/assetlinks.json` di **akar domain**. Alamat GitHub Pages berbentuk `akun.github.io/nama-repo/` tidak memungkinkan itu, sehingga aplikasi tetap berjalan tetapi dengan bilah alamat Chrome. Solusi: pakai **domain/subdomain sendiri** (mis. dari Dinas Kominfo) atau repositori bernama `akun.github.io`.

**Tidak disarankan:** membungkus dengan *WebView* biasa (Cordova/Capacitor): tombol **Cetak / simpan PDF** tidak berfungsi di WebView bawaan tanpa kode tambahan.

## 9. Masalah umum

| Gejala | Solusi |
|---|---|
| Opsi **Instal aplikasi** tidak muncul | Buka lewat Chrome biasa (bukan penyamaran, bukan dari dalam aplikasi lain); pastikan `manifest.webmanifest`, `sw.js`, dan `ikon/` terunggah di tempat yang sama dengan `index.html`; muat ulang dua kali |
| Setelah dipasang masih ada bilah alamat | Itu jalan pintas biasa; periksa `manifest.webmanifest` dan `sw.js` dapat dibuka di alamat situs |
| Tampilan versi lama | Tutup aplikasi dari daftar aplikasi terbuka, buka lagi dengan internet aktif. Bila perlu: Chrome → Setelan → Setelan situs → pilih situs → **Hapus data & setel ulang** (masuk lagi) |
| Lembar dokumen sangat kecil | Normal di layar HP; cubit untuk memperbesar. Hasil cetak/PDF tetap A4 |
| **Cetak / simpan PDF** tidak membuka jendela cetak | Pakai Chrome versi terbaru (tidak tersedia pada APK berbasis WebView biasa) |


## Pembaruan: kategori pegawai ASN, PPPK, dan Non-ASN

- Kategori pegawai kini **ASN, PPPK, Non-ASN**. Pegawai Non-ASN yang memiliki NIP otomatis menjadi **PPPK**; NIP PPPK tercetak seperti ASN pada RPD dan SPD.
- **Non-ASN** selalu menjadi *pengikut* dan NIP tercetak "-". **PPPK** otomatis menjadi *pengikut* hanya bila ada ASN pada kegiatan itu; bila tidak, PPPK dapat menjadi pelaksana utama SPD.
- Sebelum memakai `index.html` baru, jalankan di **Supabase → SQL Editor**: `16a_tambah_pppk.sql` (tunggu sampai berhasil), lalu `16b_kategori_pppk.sql`. Jangan menjalankan ulang `01_skema.sql`.


## Pembaruan: Lembur, SPJ lembur, dan istilah organisasi

- Menu baru **Lembur**: catat kegiatan lembur, cetak **Surat Perintah Lembur**, dan buat **SPJ lembur per subbagian** (rekap 1/2/3 bulan, rekap kegiatan, daftar hadir, tanda terima, kuitansi; cetak/PDF dan Excel). Peserta hanya pegawai yang pada hari itu tidak ada SPPD; lembur dihitung 3 jam per hari.
- Master data punya tab baru: **Subbagian** (tambah/ubah sesuai struktur organisasi), **Tarif lembur**, dan **Istilah** (mis. "Subbagian" diganti "Seksi"). Isian **Subbagian tempat bertugas** pada data pegawai menentukan daftar peserta lembur.
- Sebelum memakai `index.html` baru, jalankan di **Supabase → SQL Editor**, berurutan: `17_lembur_dan_istilah.sql`, lalu `18_data_lembur_batang.sql` (data awal Dokpim; boleh diulang). Prasyarat: `16a` dan `16b` sudah dijalankan. Jangan menjalankan ulang `01_skema.sql`.
- Pada layar HP, daftar dan formulir lembur tampil sebagai kartu; lembar SPJ diperkecil agar muat, hasil cetak/PDF tetap A4 (rekap berbentuk mendatar).


## Pembaruan: Kalender lembur, Reset & Impor

- Halaman **Lembur** kini memiliki **kalender** per bulan: hijau = tidak ada SPPD, kuning = sebagian pegawai sedang SPPD, merah = semua pegawai subbagian itu sedang SPPD, dan tulisan "Lembur" pada tanggal yang sudah ada kegiatan lembur. Klik tanggal untuk melihat rinciannya dan membuat lembur pada tanggal itu. Kalender yang sama tampil di formulir kegiatan lembur.
- Menu baru **Reset & Impor** (hanya akun **Admin**): cadangan Excel, impor SPPD dari Excel, reset SPPD, reset lembur, dan reset pabrik. Semua reset meminta kata konfirmasi yang diketik persis. **Unduh cadangan lebih dulu.**
- Sebelum memakai `index.html` baru, jalankan di **Supabase → SQL Editor**: `19_reset_dan_impor.sql` (sesudah `17_lembur_dan_istilah.sql`). Aman diulang. Jangan menjalankan ulang `01_skema.sql`.
- Di layar HP, kalender dan pratinjau impor tampil memanjang ke bawah; reset sebaiknya dilakukan dari laptop agar peringatannya terbaca jelas.

## Pembaruan: Ukuran huruf Surat Tugas

- **Surat Tugas** dan **Surat Perintah Lembur** kini tercetak **12 pt Times New Roman** (judul 13 pt), seragam pada bagian Dasar, Kepada, Untuk, dan Keterangan. Bila isinya terlalu banyak untuk satu halaman, seluruh huruf mengecil bersama dengan perbandingan yang sama (paling kecil 8 pt) agar tetap satu halaman.
- Perbaikan ini juga mengembalikan ukuran huruf tabel pada SPD, Kuitansi, RPD, dan dokumen SPJ lembur yang sebelumnya ikut mengecil saat dicetak.
- Saat mencetak, pilih skala **100%** (bukan "Fit to page"). Cukup ganti `index.html`; tidak ada perubahan SQL.

## Pembaruan: Rincian lembur, kuitansi, dan tanda tangan Surat Tugas

- **Daftar Rincian Penerimaan Uang Makan Lembur**: kolom *Nama* dipersempit dan kolom *Tanda Tangan* dilebarkan (berlaku untuk rekap 1, 2, dan 3 bulan).
- **Kuitansi** (SPPD dan uang makan lembur): ada garis pembatas di bawah keterangan "Barang-barang termaksud telah dibukukan ke buku persediaan…", serta garis tegak pemisah antara KPA, PPTK, dan Bendahara (sejajar dengan kolom di atasnya).
- **Surat Tugas**: nama penandatangan kini bergaris bawah dan NIP diawali "NIP.".
- Cukup ganti `index.html`; tidak ada perubahan SQL.

## Pembaruan: Kuitansi disamakan dengan form acuan

- **Kuitansi SPPD** dan **kuitansi uang makan lembur** kini mengikuti form acuan (Google Sheets dan A2) sampai ke garis, kolom, dan barisnya: garis **ganda** di bawah kop dan di sekeliling kotak "Barang-barang termaksud…" pada kuitansi SPPD; garis **tunggal** pada kuitansi lembur; garis pendek di bawah *Potongan* dan *PPN*; kotak *Tanggal/Paraf* (SPPD) atau *Tgl./PARAF* (lembur); serta baris tanda tangan dengan kolom ke-4 yang kosong.
- Perincian potongan SPPD kini berbentuk kolom *Rp* dan angka rata kanan; kuitansi lembur memuat "Bukti terlampir" pada isian *Nama*, dan NIP penandatangan dicetak tebal.
- Kuitansi SPPD memakai huruf **Arial Narrow** (bila tidak ada di perangkat, otomatis diganti Arial yang dipersempit). Saat mencetak, pilih skala **100%**.
- Cukup ganti `index.html`; tidak ada perubahan SQL.

# Roadmap Larya Indonesia

Dokumen ini adalah target pengembangan bertahap. **Tahap yang masih berstatus rencana bukan fitur yang sudah aktif.**

## v0.0 — Fondasi
Menetapkan nama Larya Indonesia, tujuan platform, cakupan format karya, arsitektur awal, prinsip privasi, dan pedoman desain.

## v0.1 — Prototipe yang bisa dicoba
Situs responsif, katalog lokal, editor karya, sampul, banyak bab, pencarian, filter, favorit, backup dan pemulihan JSON, PWA dasar. Data masih tersimpan di browser perangkat.

## v0.2 — Metadata karya dan identitas lokal
Penanda prolog/bab/epilog dan bagian khusus, tipe seri/sekuel/prekuel/spin-off, label peran lokal pembaca/penulis, serta tautan baca per karya. Semua masih lokal sampai database online tersedia.

## v0.3 — Akun lokal untuk pengujian
Registrasi tanpa email/Gmail, login dengan nama pengguna dan kata sandi, pengaturan nama tampilan, label peran, penggantian kata sandi, serta pembatasan edit/hapus karya berdasarkan pemilik lokal. Data tetap tersimpan di browser dan belum sinkron.

## v1.0 — Fondasi stabilisasi (rilis dasar)
**Implementasi awal:** indikator koneksi, fokus keyboard yang terlihat, penanganan kegagalan penyimpanan lokal, dan validasi/sanitasi impor backup. **Belum diklaim selesai:** pengujian fisik menyeluruh di berbagai Android/desktop, audit keamanan independen, dan verifikasi aksesibilitas lengkap. Akun serta data masih lokal.

## v1.1 — Progres membaca lokal
Navigasi bagian, tombol sebelumnya/berikutnya, pemilih bagian, progres bacaan lokal, tombol lanjutkan membaca, serta ekspor/impor progres melalui backup. Belum ada sinkronisasi lintas perangkat.

## v1.2 — Draft kreator otomatis
Draft otomatis saat mengetik, pemulihan draft per akun lokal, dan penghapusan draft. Draft menyimpan metadata, bagian, serta sampul di browser perangkat ini; belum ada sinkronisasi cloud.

## v1.3 — Bookmark dan pengaturan pembaca
Bookmark per bagian, pengaturan ukuran teks pembaca, serta backup/restore untuk preferensi dan bookmark. Semua masih lokal pada browser.

## v1.4 — Penemuan katalog lokal
Filter genre, pengurutan katalog, pesan pencarian tanpa hasil, dan timestamp karya. Seluruh pencarian masih bekerja pada data lokal di browser.

## v1.5 — Preferensi tampilan pembaca
Tema teks gelap, terang, dan sepia; preferensi tersimpan lokal dan tercakup dalam backup.

## v1.6 — Navigasi seri dan karya terkait
Pembaca dapat membuka karya lain dalam seri atau relasi cerita yang cocok dari halaman baca. Hubungan diambil dari metadata karya yang tersedia secara lokal.

## v1.7 — Penemuan kreator lokal
Filter katalog berdasarkan nama pena/kreator. Fitur ini menelusuri metadata yang ada di browser, bukan profil publik online.

## v1.8 — Pengelolaan urutan bab
Tombol naik/turun untuk mengatur urutan bagian karya di Studio; perubahan tersimpan dalam draft otomatis.

## v1.9 — Riwayat membaca lokal
Riwayat hingga 30 karya terakhir, posisi bagian terakhir, waktu membaca, tombol lanjutkan, dan backup/restore.

## v2.0 — Akun dan profil (fondasi backend tersedia; belum rilis)
Fondasi API Worker dan skema D1 tersedia di `backend/worker/`. **Belum dianggap selesai:** database produksi belum dibuat, Worker belum diterbitkan, perlindungan abuse/rate limit dan pemulihan akun belum tuntas, frontend belum terhubung, dan pengujian lintas perangkat belum dilakukan. Akun server baru dapat dinyatakan aktif setelah seluruh pemeriksaan ini lulus.
Autentikasi di server Larya sendiri tanpa kewajiban Gmail/email, pemulihan akun melalui mekanisme Larya, profil pembaca/kreator, nama pena, pengaturan privasi, kontrol sesi, serta hak akses yang jelas. Tidak menyimpan kata sandi dalam bentuk teks biasa.

## v3.0 — Database dan sinkronisasi
Penyimpanan online, sinkronisasi lintas perangkat, penyimpanan sampul/berkas, backup server, pemulihan data, dan kebijakan retensi. Perlu pembatasan ukuran unggahan dan perlindungan spam.

## v4.0 — Studio kreator
Draft, autosave, pengelolaan bab, pratinjau sebelum terbit, revisi, metadata, tag, jadwal publikasi, status publik/pribadi, dan pengelolaan seri.

## v5.0 — Pengalaman membaca
Daftar lanjut membaca, riwayat, bookmark per bab, pengaturan ukuran teks/tema, navigasi bab, rating yang terukur, dan pengalaman membaca yang ringan.

## v6.0 — Komik, manga, dan webtoon
Unggah halaman gambar, susun urutan halaman, pembaca vertikal/panel, zoom, pemuatan gambar bertahap, kompresi, dan pengelolaan kualitas gambar.

## v7.0 — Komunitas dan moderasi
Komentar, balasan, reaksi, mengikuti kreator, notifikasi, laporan konten, pemblokiran, moderasi, panduan komunitas, dan proses banding.

## v8.0 — Pencarian dan penemuan
Pencarian lanjutan, kategori dan tag fleksibel, daftar pilihan editor, rekomendasi yang transparan, filter konten, dan alat untuk menemukan kreator/karya baru.

## v9.0 — Ekosistem kreator
Statistik pembaca, dasbor performa karya, kolaborasi, dukungan kreator, opsi monetisasi yang sesuai aturan, transparansi biaya, dan pelaporan yang jelas.

## v10.0 — Platform matang
Arsitektur yang dapat berkembang, keamanan dan privasi yang diaudit, backup dan pemulihan teruji, aksesibilitas, moderasi berkelanjutan, dokumentasi, API terkontrol, pengujian beban, serta kesiapan operasional jangka panjang.

---

## Proses untuk setiap penambahan fitur

1. **Usulan:** tulis kebutuhan dan masalah yang diselesaikan.
2. **Rancangan:** tentukan pengguna, alur, tampilan, data, dan izin akses.
3. **Implementasi:** ubah kode tanpa merusak fitur lama.
4. **Pengujian:** uji Android, desktop, input yang salah, kondisi offline, dan penyimpanan.
5. **Catatan rilis:** tulis versi, perubahan, perbaikan, dan batasan.
6. **Penerbitan:** gabungkan perubahan ke branch utama; workflow membangun situs.
7. **Verifikasi:** buka situs publik dan pastikan perubahan benar-benar tampil.

## Aturan penomoran versi

- **0.x:** prototipe dan uji coba; fitur dapat berubah.
- **1.x:** rilis dasar stabil.
- **2.x–9.x:** penambahan kemampuan besar sesuai roadmap.
- **10.0:** sasaran kematangan platform, bukan janji bahwa seluruh fitur selesai sekaligus.

Roadmap dapat berubah berdasarkan hasil uji coba, keamanan, kapasitas, dan kebutuhan pembaca/kreator.

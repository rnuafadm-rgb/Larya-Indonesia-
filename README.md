# Larya Indonesia

**Larya Indonesia** adalah ruang membaca dan menerbitkan karya kreatif: novel, cerita pendek, komik, manga, manhwa, manhua, webtoon, puisi, naskah, visual novel, dan format lain.

## Status — v1.17.0 (ruang menulis, karya pribadi/publik, dan pembersihan kategori Novel lama; data masih lokal)

Fitur terbaru v1.17.0: karya yang dihubungkan sebagai sekuel, prekuel, spin-off, atau cerita sampingan otomatis dikelompokkan ke seri karya asalnya; nama seri bisa diwariskan dari karya yang dihubungkan. Fitur v1.16.0 tetap tersedia. kategori Naskah/Seri/Antologi dihapus dari pilihan; penulis dapat menyimpan karya sebagai Pribadi atau Publik; Studio Kreator memiliki ruang menulis lebih luas dengan penghitung kata dan karakter langsung. Migrasi satu kali menghapus karya kategori Novel lama beserta data lokal terkait pada browser yang membuka versi ini. Fitur penghapusan langsung dari v1.15.0 tetap tersedia. akun Pemilik lokal pada browser pertama, tombol hapus karya dari rak Buku, kartu katalog, dan halaman detail tanpa membuka Studio Kreator. Penulis tetap hanya dapat mengedit/menghapus karya sendiri. Penghapusan ikut membersihkan bab, gambar, favorit, progres, riwayat, bookmark, draf edit, dan referensi langsung yang menjadi tidak valid. Ini masih berlaku pada data browser setempat, bukan seluruh pengguna internet.

Fitur yang sudah tersedia pada prototipe:
- Katalog lokal, pencarian, dan filter kategori.
- Form penerbitan karya, genre, sinopsis, nama pena, dan sampul.
- Penanda hubungan karya: mandiri, seri, sekuel, prekuel, spin-off, antologi, atau cerita sampingan.
- Banyak bagian dengan label **Prolog, Bab, Epilog, Interlude, Catatan Penulis, Bonus,** dan **Side Story**.
- Edit dan hapus karya, favorit/koleksi, serta backup/pemulihan JSON.
- Registrasi dan login akun lokal tanpa Gmail, email, nomor telepon, atau login pihak ketiga.
- Pengaturan nama tampilan, label peran, dan penggantian kata sandi.
- Kata sandi tidak disimpan sebagai teks biasa; prototipe memakai PBKDF2 melalui Web Crypto API.
- Karya baru memiliki pemilik akun lokal; penulis hanya dapat mengedit atau menghapus karyanya sendiri, sedangkan akun Pemilik lokal dapat menghapus karya mana pun pada browser ini.
- Profil lokal dengan label **Pembaca • juga Penulis**, **Penulis • juga Pembaca**, atau **Pembaca**.
- Tautan khusus per karya untuk membuka halaman detail karya.
- PWA dasar dan cache offline.
- Indikator status koneksi online/offline.
- Penanganan kegagalan penyimpanan lokal agar aplikasi memberi pesan yang jelas.
- Validasi dan penyaringan data saat impor backup, termasuk pembatasan ukuran file dan sampul.
- Navigasi bagian dengan tombol sebelumnya/berikutnya dan pemilih bab.
- Progres bacaan tersimpan lokal dan tombol lanjutkan membaca dari katalog.
- Backup mencakup progres bacaan.
- Draft karya otomatis disimpan saat mengetik, dipisahkan per akun lokal, dan dapat dipulihkan atau dihapus.
- Bookmark per bagian dan kontrol ukuran teks pembaca (14–24 px).
- Backup mencakup bookmark bagian dan preferensi ukuran teks.
- Filter genre yang dibaca dari metadata karya.
- Pengurutan katalog berdasarkan terbaru, judul A–Z/Z–A, atau jumlah bagian.
- Pesan kosong berbeda untuk katalog yang belum berisi dan pencarian tanpa hasil.
- Tema area teks pembaca: gelap, terang, dan sepia.
- Preferensi tema pembaca disimpan lokal dan ikut dalam backup.
- Bagian pembaca menampilkan karya terkait berdasarkan nama seri, judul karya yang dirujuk, atau relasi balik yang cocok.
- Filter katalog berdasarkan nama kreator untuk menemukan karya dari penulis tertentu.
- Urutkan bab/bagian di Studio dengan tombol naik dan turun; perubahan ikut tersimpan dalam draft otomatis.
- Riwayat 30 karya terakhir dibaca, termasuk bagian terakhir dan waktu membaca.
- Riwayat baca ikut dalam backup dan dapat dipulihkan.
- Beranda dengan header akun ringkas, saldo koin informatif, pengaturan tema, tab **Buku / Seri**, dan grid sampul buku.
- Tampilan **Seri** berupa rak dengan punggung buku, judul seri, dan jumlah karya.
- Halaman detail karya dengan sampul, nama kreator, genre, jumlah bab, statistik lokal, tombol lanjut baca, sinopsis, galeri nama karakter, dan daftar bab.
- Studio Kreator menerima daftar nama karakter opsional; data tersebut ikut disimpan dalam draft lokal dan backup.

## Buka dan gunakan

Situs dirancang responsif untuk ponsel Android dan desktop. Buka beranda, pilih **Studio** untuk menulis, atau **Jelajahi** untuk membaca. Menu **Akun** digunakan untuk mendaftar, masuk, keluar, dan mengubah pengaturan akun. Menu **Identitas** tetap tersedia untuk pengaturan profil lokal lama.

### Cara menerbitkan novel atau karya

1. Buka **Studio**.
2. Isi judul, kategori, genre, sinopsis, dan nama pena.
3. Pilih hubungan karya: mandiri, bagian dari seri, sekuel, prekuel, spin-off, antologi, atau cerita sampingan.
4. Isi nama seri dan judul karya terkait bila diperlukan.
5. Tambahkan bagian pertama. Pilih label **Prolog**, **Bab**, **Epilog**, **Interlude**, **Catatan Penulis**, **Bonus**, atau **Side Story**.
6. Tekan **Tambah bab** untuk menambah bagian sebanyak yang diperlukan.
7. Simpan. Karya akan tampil di katalog lokal.
8. Gunakan **Bagikan tautan** untuk menyalin tautan khusus karya.

### Label peran pengguna

- **Pembaca • juga Penulis:** fokus utama membaca, tetapi boleh menerbitkan karya.
- **Penulis • juga Pembaca:** fokus utama menulis, dan juga dapat membaca.
- **Pembaca:** label pembaca saja; tidak menampilkan embel-embel penulis.

Pada v1.9.0, akun, sesi, peran, karya, draft, bookmark, tema pembaca, riwayat, dan progres bacaan masih tersimpan di browser perangkat. Akun tidak memerlukan Gmail atau email, tetapi hanya berlaku pada browser/perangkat tempat akun dibuat. Ini belum merupakan autentikasi server dan belum dapat dipakai lintas perangkat. Jangan gunakan kata sandi yang sama dengan akun penting lain.


## Tampilan v1.12.1

Teks tombol, pesan, label, petunjuk, dan peringatan telah disunting agar lebih konsisten dan mudah dipahami. Istilah “Studio Kreator”, “draf”, “cadangan”, “penanda bab”, dan “riwayat bacaan” digunakan secara konsisten. Petunjuk juga menjelaskan dengan tepat bahwa fitur online dan sinkronisasi belum aktif.

Beranda mengikuti urutan visual referensi rak buku: header identitas di bagian atas, dompet koin informatif, tombol tema, switch **Buku / Seri** di tengah, lalu grid sampul buku. Tab Seri menyusun karya dalam rak dengan punggung buku, nama seri, dan jumlah buku.

Setiap sampul membuka halaman detail dengan susunan: kartu sampul dan informasi karya, tombol **Lanjutkan Baca**, sinopsis, baris kreator, galeri karakter, kemudian daftar bab. Pengunjung juga dapat membuka pengumuman melalui menu. Fitur Studio Kreator, Jelajahi, akun lokal, koleksi, riwayat, tema pembaca, pencarian, filter, dan backup tetap tersedia di menu.

Tampilan ini mengikuti posisi dan urutan pada screenshot referensi yang diberikan. Detail ukuran dan pembungkusan elemen menyesuaikan lebar layar. Saldo koin hanya elemen informasi; top-up dan pembayaran belum aktif.

## Fondasi backend server dan pengelola global (belum aktif)

Repository kini juga memuat rancangan backend di [backend/worker](./backend/worker/README.md): API Cloudflare Worker, skema D1, akun username/kata sandi tanpa Gmail, sesi cookie HttpOnly, serta operasi dasar karya. **Ini baru fondasi kode, bukan layanan online yang sudah berjalan.** Frontend v1.12.1 masih menggunakan penyimpanan lokal. Untuk mengaktifkannya dibutuhkan proyek Cloudflare, database D1, konfigurasi origin/domain, deployment Worker, pengujian keamanan, dan integrasi frontend. Jangan memasukkan rahasia server ke repository.

## Batasan yang perlu diketahui

**v1.12.1 belum menjadi platform multi-pengguna online.** Data karya tersimpan di penyimpanan lokal browser. Tautan khusus saat ini adalah rute ke karya pada situs, tetapi orang lain belum otomatis dapat membaca karya jika data tersebut belum tersedia di browser mereka. Karya yang dibuat di satu perangkat tidak otomatis muncul di perangkat orang lain.

Database online, sinkronisasi, profil publik, komentar, komunitas, unggah gambar komik ke server, moderasi, dan monetisasi belum aktif. Akun lokal tidak dapat dipulihkan jika data browser terhapus atau perangkat berganti. Jangan memasukkan kata sandi atau data pribadi ke kolom karya. Ekspor backup secara berkala.

## Cara mengusulkan fitur berikutnya

Gunakan langkah yang sama untuk setiap perubahan:
1. **Tujuan:** fitur apa yang ingin ditambahkan dan masalah apa yang diselesaikan?
2. **Pengguna:** pembaca, penulis, keduanya, atau moderator?
3. **Alur:** dari menu mana dimulai, tombol apa yang ditekan, dan hasil apa yang diharapkan?
4. **Data:** apa yang disimpan, siapa yang boleh melihat, mengubah, atau menghapusnya?
5. **Rancangan:** tentukan tampilan ponsel, pesan kesalahan, dan kondisi kosong.
6. **Implementasi:** tambahkan fitur tanpa menghilangkan kemampuan yang sudah ada.
7. **Pengujian:** uji Android, desktop, data kosong, input salah, dan kondisi offline.
8. **Rilis:** perbarui changelog, nomor versi, lalu periksa hasil publikasi.

## Roadmap v0.0–v10.0

Rencana lengkap ada di ROADMAP.md dan menu **Panduan** pada situs. Nomor versi adalah target bertahap, bukan klaim bahwa semua fitur sudah tersedia.

- **v0.0:** fondasi dan rancangan.
- **v0.1–v0.3:** prototipe lokal, fitur menulis/membaca, dan akun uji coba tanpa email.
- **v1.0:** fondasi stabilisasi lokal telah ditambahkan; pengujian lintas perangkat dan audit menyeluruh tetap perlu dilakukan.
- **v2.0:** autentikasi akun di server Larya tanpa wajib Gmail, pemulihan akun, dan profil lintas perangkat.
- **v3.0:** database serta sinkronisasi online.
- **v4.0:** studio kreator lanjutan dan pengelolaan seri.
- **v5.0:** pengalaman membaca lengkap.
- **v6.0:** dukungan komik, manga, dan webtoon.
- **v7.0:** komunitas dan moderasi.
- **v8.0:** pencarian dan penemuan karya.
- **v9.0:** ekosistem kreator.
- **v10.0:** platform matang, aman, terukur, dan siap dioperasikan jangka panjang.

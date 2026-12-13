# Larya Indonesia

**Larya Indonesia** adalah ruang untuk membaca, menulis, dan menerbitkan karya kreatif: novel, cerita pendek, komik, manga, manhwa, manhua, webtoon, puisi, naskah, visual novel, dan format lain.

## Status saat ini — v0.1.1

Prototipe web responsif untuk Android dan desktop. Fitur yang tersedia:
- Katalog lokal dengan pencarian dan filter kategori.
- Form penerbitan karya dengan judul, sinopsis, genre, nama pena, dan sampul.
- Banyak bab per karya, termasuk fitur edit dan hapus.
- Favorit/koleksi pribadi.
- Ekspor dan impor backup JSON.
- Manifest PWA, ikon, cache offline, dan petunjuk menambahkan pintasan ke layar utama Android.
- Panduan penggunaan dan roadmap 0.0–10.0 di dalam situs.

## Jalankan / buka

Situs diterbitkan melalui GitHub Pages. Perubahan pada branch `main` akan memicu workflow penerbitan otomatis. Jika perubahan belum terlihat, buka ulang situs atau bersihkan cache situs setelah deployment selesai.

## Batasan prototipe

Versi ini **belum menjadi platform publik multi-pengguna**. Data karya tersimpan di browser pada perangkat yang digunakan, bukan di database online. Karena itu:
- Karya yang ditambahkan di satu perangkat tidak otomatis tampil di perangkat atau akun orang lain.
- Menghapus data browser dapat menghapus karya lokal; ekspor backup secara berkala.
- Login, sinkronisasi cloud, unggah gambar komik ke server, komentar publik, komunitas, moderasi, dan sistem pembayaran belum aktif.

## Cara mengusulkan fitur

Sertakan:
1. Nama fitur dan masalah yang ingin diselesaikan.
2. Pengguna yang membutuhkan fitur (pembaca, kreator, atau moderator).
3. Alur penggunaan dari awal sampai selesai.
4. Data yang perlu disimpan dan siapa yang boleh melihatnya.
5. Contoh hasil yang diharapkan dan cara menguji keberhasilannya.

Setiap perubahan kode harus diuji, dicatat pada changelog, lalu diterbitkan melalui workflow. Jangan menganggap tahap roadmap sudah tersedia sebelum implementasi dan pengujian selesai.

## Roadmap

Rincian target **v0.0 sampai v10.0** berada di `ROADMAP.md` dan pada menu **Panduan** di situs. Saat ini proyek masih berada pada tahap prototipe v0.1.x.

# Larya Indonesia — Backend API (fondasi v2)

Direktori ini berisi fondasi backend untuk mengganti akun lokal browser dengan akun username/kata sandi di server. Backend ini **belum aktif pada situs publik** sampai database D1 dibuat, konfigurasi diisi, Worker diterbitkan, dan frontend dihubungkan.

## Komponen

- Cloudflare Worker sebagai API.
- Cloudflare D1 (SQLite) untuk akun, sesi, karya, bab, favorit, progres baca, bookmark, mengikuti kreator, komentar, laporan, dan draft.
- Akun menggunakan username + kata sandi; tidak memerlukan Gmail, email, nomor telepon, atau login pihak ketiga.
- Kata sandi di-hash dengan PBKDF2-HMAC-SHA-256 di server; sesi menggunakan token acak dengan hash token yang disimpan di database dan cookie HttpOnly.
- Akses edit/hapus karya dibatasi pada pemilik di sisi server.

## Endpoint yang disediakan

- `GET /api/health`
- `POST /api/register` — username, displayName, password, role.
- `POST /api/login`
- `POST /api/logout`
- `GET /api/me`
- `GET /api/works` dan `GET /api/works/:id`
- `POST /api/works`, `PUT /api/works/:id`, `DELETE /api/works/:id`

Komentar, follow, laporan, unggah gambar komik, dan sinkronisasi pembaca sudah disiapkan pada skema database, tetapi endpoint dan UI untuk bagian tersebut belum dibuat.

## Menyiapkan layanan

1. Buat akun Cloudflare dan aktifkan Workers serta D1.
2. Dari direktori `backend/worker`, jalankan `npx wrangler d1 create larya-indonesia`.
3. Salin `database_id` yang diberikan ke `wrangler.toml`.
4. Terapkan skema: `npx wrangler d1 execute larya-indonesia --remote --file=./schema.sql`.
5. Pastikan `ALLOWED_ORIGIN` cocok dengan origin situs yang dipakai.
6. Jalankan `npx wrangler deploy`.
7. Untuk produksi, gunakan domain milik Larya dan route API pada domain yang sama (misalnya `https://domain-larya.example/api/*`). Cookie sesi memakai `HttpOnly; Secure; SameSite=Lax`; jangan mengandalkan cookie lintas situs dari domain `workers.dev` pada browser yang memblokir cookie pihak ketiga.

## Batasan keamanan dan status

- Jangan pernah menaruh Cloudflare API token, kredensial D1, atau rahasia server di file frontend atau repository.
- Endpoint autentikasi dasar ini masih memerlukan rate limiting/abuse protection, audit keamanan, backup D1, pengujian integrasi, dan kebijakan pemulihan akun sebelum dipakai publik.
- Sampul dan halaman komik belum diunggah ke object storage; kolom `cover_key` disediakan untuk integrasi R2 berikutnya.
- Frontend v1.9 masih memakai localStorage. Jangan menganggap akun server aktif sampai integrasi frontend dan pengujian lintas perangkat selesai.
- Karena situs saat ini menggunakan GitHub Pages, backend tidak bisa diaktifkan hanya dengan commit kode. Diperlukan konfigurasi Cloudflare dan domain/route API yang nyata.

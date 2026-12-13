# Larya Indonesia — Backend API (fondasi v2)

Direktori ini berisi fondasi backend untuk mengganti akun lokal browser dengan akun username/kata sandi di server. Backend ini **belum aktif pada situs publik** sampai database D1 dibuat, konfigurasi diisi, Worker diterbitkan, dan frontend dihubungkan.

## Komponen

- Cloudflare Worker sebagai API.
- Cloudflare D1 (SQLite) untuk akun, sesi, karya, bab, favorit, progres baca, bookmark, mengikuti kreator, komentar, laporan, dan draft.
- Akun menggunakan username + kata sandi; tidak memerlukan Gmail, email, nomor telepon, atau login pihak ketiga.
- Kata sandi di-hash dengan PBKDF2-HMAC-SHA-256 di server; sesi menggunakan token acak dengan hash token yang disimpan di database dan cookie HttpOnly.
- Penulis hanya dapat mengedit dan menghapus karya miliknya sendiri.
- Pemilik Larya yang diverifikasi oleh konfigurasi server dapat melihat seluruh karya dan menghapus karya siapa pun; pemilik tidak otomatis dapat mengedit karya penulis lain.

## Endpoint yang disediakan

- `GET /api/health`
- `POST /api/register` — username, displayName, password, role.
- `POST /api/login`
- `POST /api/logout`
- `GET /api/me`
- `GET /api/works` dan `GET /api/works/:id`
- `GET /api/admin/works` — daftar seluruh karya (khusus pemilik terverifikasi).
- `POST /api/works`, `PUT /api/works/:id`, `DELETE /api/works/:id` — hapus karya sendiri; pemilik terverifikasi juga dapat menghapus karya siapa pun.

Komentar, follow, laporan, unggah gambar komik, dan sinkronisasi pembaca sudah disiapkan pada skema database, tetapi endpoint dan UI untuk bagian tersebut belum dibuat.

## Menyiapkan layanan

1. Buat akun Cloudflare dan aktifkan Workers serta D1.
2. Dari direktori `backend/worker`, jalankan `npx wrangler d1 create larya-indonesia`.
3. Salin `database_id` yang diberikan ke `wrangler.toml`.
4. Terapkan skema: `npx wrangler d1 execute larya-indonesia --remote --file=./schema.sql`.
5. Atur rahasia pemilik di server: `npx wrangler secret put OWNER_USERNAME`, lalu isi username Larya milikmu; jalankan `npx wrangler secret put OWNER_SETUP_KEY` dan simpan kunci pendaftaran awal secara pribadi.
6. Daftarkan akun pemilik dengan `role: "writer"` dan `ownerSetupKey` yang cocok. Server akan menyimpannya sebagai `owner`. Jangan masukkan kunci ini ke situs, GitHub, atau chat publik.
7. Pastikan `ALLOWED_ORIGIN` cocok dengan origin situs yang dipakai.
8. Jalankan `npx wrangler deploy`.
9. Untuk produksi, gunakan domain milik Larya dan route API pada domain yang sama (misalnya `https://domain-larya.example/api/*`). Cookie sesi memakai `HttpOnly; Secure; SameSite=Lax`; jangan mengandalkan cookie lintas situs dari domain `workers.dev` pada browser yang memblokir cookie pihak ketiga.

## Batasan keamanan dan status

- Jangan pernah menaruh Cloudflare API token, kredensial D1, atau rahasia server di file frontend atau repository.
- Endpoint autentikasi dasar ini masih memerlukan rate limiting/abuse protection, audit keamanan, backup D1, pengujian integrasi, dan kebijakan pemulihan akun sebelum dipakai publik.
- Sampul dan halaman komik belum diunggah ke object storage; kolom `cover_key` disediakan untuk integrasi R2 berikutnya.
- Frontend publik Larya masih memakai localStorage dan belum memanggil API ini. Endpoint admin di atas adalah fondasi server, bukan kontrol global yang sudah aktif pada website.
- Karena situs saat ini menggunakan GitHub Pages, backend tidak bisa diaktifkan hanya dengan commit kode. Diperlukan konfigurasi Cloudflare dan domain/route API yang nyata.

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


## Kontrak kreator dan koin — API v1.24.0

Migrasi terbaru pada `schema.sql` menambahkan `creator_contracts` dan `coin_ledger`.

Endpoint:
- `GET /api/wallet`: saldo hasil penjumlahan ledger dan 50 transaksi terakhir milik akun.
- `GET /api/contracts`: kontrak milik akun; pemilik terverifikasi dapat melihat daftar kontrak.
- `POST /api/contracts`: penulis mengajukan kontrak untuk karya miliknya yang sudah tersimpan di D1.
- `PATCH /api/admin/contracts/:id`: pemilik terverifikasi menerima, menolak, atau menyelesaikan kontrak. Hadiah ditetapkan oleh pemilik saat peninjauan.
- `POST /api/admin/coins`: pemilik terverifikasi menambah/mengurangi saldo dengan alasan tercatat.

Hadiah kontrak baru masuk ke ledger ketika kontrak berstatus `accepted` kemudian diubah menjadi `completed`. Referensi ledger unik mencegah hadiah kontrak yang sama dikreditkan dua kali.

### Aktivasi yang masih diperlukan
1. Terapkan skema D1 terbaru ke database yang benar.
2. Deploy Worker dan atur `OWNER_USERNAME`, `OWNER_SETUP_KEY`, serta `ALLOWED_ORIGIN` sebagai konfigurasi/secret Cloudflare.
3. Integrasikan antarmuka situs ke endpoint baru; saat ini frontend masih menggunakan localStorage dan belum memanggil API ini.
4. Jalankan pengujian integrasi, kontrol akses, dan pemulihan data sebelum penggunaan publik.

Belum tersedia pencairan uang, transfer DANA, kurs koin, atau sistem pembayaran. Jangan menjanjikan nilai uang dari saldo koin. Untuk perjanjian berbayar dan akun penyedia pembayaran, perlu proses legal dan keterlibatan wali yang sah bila diperlukan.

## Catatan v1.24.1
- CORS menerima `PATCH` untuk endpoint admin kontrak.
- Penyelesaian kontrak dan pemberian koin dijalankan dalam satu `DB.batch()` transaksional.
- Endpoint belum dapat dipakai publik sebelum D1 dan Worker dibuat, rahasia konfigurasi diisi, dan Worker di-deploy.


## v1.25.0 — pengujian dan deployment terotomasi

- Tes skema otomatis: `python -m unittest discover -s tests -p 'test_*.py'` dari direktori `backend/worker`.
- Pemeriksaan sintaks Worker: `node --check src/index.js`.
- GitHub Actions menjalankan kedua pemeriksaan tersebut pada push dan pull request.
- Workflow **Deploy Larya API (Cloudflare Worker)** tersedia melalui tab Actions dan hanya dijalankan manual.

### Secret GitHub yang harus disiapkan sebelum deploy

Tambahkan repository Actions secrets berikut di GitHub (Settings → Secrets and variables → Actions):
- `CLOUDFLARE_API_TOKEN` — token Cloudflare dengan izin Workers Scripts:Edit dan D1:Edit.
- `CLOUDFLARE_ACCOUNT_ID` — ID akun Cloudflare.
- `D1_DATABASE_ID` — ID database D1 bernama `larya-indonesia` yang sudah dibuat.
- `OWNER_USERNAME` — username akun pemilik Larya yang akan didaftarkan.
- `OWNER_SETUP_KEY` — kunci rahasia sekali pakai untuk pendaftaran awal akun pemilik.
- `ALLOWED_ORIGIN` — origin situs publik, saat ini `https://rnuafadm-rgb.github.io`.

Jangan menaruh nilai secret di source code, issue, atau percakapan. Setelah secret tersedia, buka **Actions → Deploy Larya API (Cloudflare Worker) → Run workflow**. Workflow akan menerapkan skema terbaru, memasang dua secret pemilik ke Worker, dan melakukan deploy. Workflow tidak membuat akun Cloudflare atau database D1 untuk pengguna.

**Batas aktivasi:** Worker yang berhasil di-deploy belum otomatis mengaktifkan dompet pada website. Frontend masih memakai akun lokal; integrasi akun server dan jalur API satu-origin perlu diselesaikan sebelum transaksi Koin/Kontrak dapat dipakai dari situs publik. Domain/route API yang satu-site juga diperlukan agar cookie sesi aman bekerja konsisten pada browser mobile.


## v1.25.1 — health check dan tes HTTP

`GET /api/health` dapat dipanggil sebelum D1 terpasang dan mengembalikan `databaseConfigured: true|false`. Ini membedakan Worker yang hidup dari backend yang databasenya belum dikonfigurasi. CI juga menjalankan `node --test tests/test_worker.mjs` untuk memeriksa health, CORS preflight, origin yang ditolak, dan respons endpoint saat D1 belum ada.

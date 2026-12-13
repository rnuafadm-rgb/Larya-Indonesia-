## v1.30.3 — Pemisahan sesi Pemilik dari jalur Penulis
- Saat tautan `?mode=writer` dibuka, sesi Pembaca atau Pemilik pada browser ini otomatis dikeluarkan dari sesi aktif; data akun Pemilik tidak dihapus.
- Jalur Penulis meminta masuk atau membuat akun Penulis tersendiri. Login akun Pemilik tetap ditolak pada tautan Penulis.
- Tautan Pemilik tetap menggunakan akun Pemilik yang sudah ada; tautan Pembaca tetap membuka katalog.
- Memperbarui label versi dan cache PWA. Akun dan karya lokal tidak dihapus.
- Catatan: pemisahan sesi ini berlaku di browser lokal, bukan autentikasi lintas perangkat atau otorisasi server.

## v1.29.0 — Pemisahan peran Pemilik dan Penulis
- Menghapus promosi otomatis akun pertama menjadi Pemilik; pendaftaran baru hanya dapat memilih Pembaca atau Penulis.
- Memperjelas bahwa Pemilik adalah akun pengelola platform yang terpisah dari akun Penulis; Penulis hanya dapat mengelola karya miliknya sendiri.
- Mempertahankan akun Pemilik lama yang sudah tersimpan agar hak pengelola tidak hilang secara tidak sengaja; akun tersebut tidak otomatis berubah menjadi Penulis.
- Memperbarui keterangan hak akses dan cache PWA. Data karya dan akun yang sudah tersimpan tidak dihapus.
- Catatan: peran pada prototipe ini masih tersimpan lokal di browser; pengamanan Pemilik yang sesungguhnya tetap memerlukan autentikasi dan otorisasi server.

# Changelog

## v1.30.1 — Alur masuk Ruang Penulis
- Pendaftaran atau login Penulis melalui tautan `?mode=writer` kini langsung dilanjutkan ke dasbor Penulis yang terpisah, bukan berhenti di halaman Akun.


## v1.30.0 — Ruang Penulis dan Panel Pemilik dipisahkan
- Panel Pemilik kini hanya dapat membaca/meninjau karya, memberi nilai bintang 1–5, dan menghapus karya.
- Hak edit Pemilik dicabut pada pemeriksaan tombol, akses Studio Kreator, dan penyimpanan naskah.
- Penulis mendapat dasbor berbeda melalui `?mode=writer`, berisi statistik dan daftar karya miliknya serta akses membuat, mengedit, dan menghapus karya sendiri.
- `?mode=editor` menjadi Panel Pemilik untuk penilaian dan moderasi, bukan editor naskah.
- Penilaian disimpan lokal per karya. Akun dan karya tetap browser-lokal; ini belum merupakan otorisasi server atau publikasi lintas perangkat.


## v1.28.0 — pintu masuk pembaca, penulis, dan editor
- Menambahkan tautan langsung untuk membaca karya, mendaftar sebagai penulis, dan membuka panel Pemilik/Editor/Tester.
- Menambahkan panel lokal untuk ringkasan jumlah karya publik dan pribadi serta pintasan pengelolaan dan pemeriksaan.
- Memberi akun Pemilik hak menyunting karya lintas akun pada penyimpanan lokal, selain hak menghapus yang sudah ada.
- Menambahkan pemeriksaan akses panel editor berdasarkan peran Pemilik pada browser ini.
- Memperbarui rute `?mode=read`, `?mode=writer`, dan `?mode=editor`.
- Menegaskan bahwa peran dan data masih lokal; otorisasi editor produksi memerlukan backend aktif. Tidak menghapus data karya.


## v1.27.0 — peran ganda pemilik
- Akun Pemilik Larya kini menampilkan identitas peran Pemilik, Editor, dan Tester secara bersamaan.
- Label peran ditampilkan pada area akun dan identitas header tanpa membuat akun terpisah.
- Menjelaskan bahwa panel moderasi editorial dan pengujian terpusat masih memerlukan pengembangan backend; tampilan peran pada versi lokal bukan bukti bahwa workflow moderasi online telah aktif.
- Tidak mengubah atau menghapus akun maupun karya yang tersimpan.


## v1.26.0 — panduan Koin dan kontrak kreator
- Menambahkan persyaratan memperoleh Koin melalui pengajuan kontrak kreator: akun penulis, karya orisinal dan lengkap, pemeriksaan admin, persetujuan kontrak, serta verifikasi penyelesaian.
- Memperjelas alur pengajuan, peninjauan, pemberian Koin, dan rencana penukaran setelah fitur pembayaran resmi aktif.
- Menyatakan secara eksplisit bahwa kurs Koin ke rupiah, minimum penarikan, biaya, jadwal pencairan, formulir DANA, dan transfer uang belum tersedia; Koin saat ini bukan uang tunai.
- Memperbarui pengumuman dan label versi situs. Tidak menghapus karya atau data pengguna.


## v1.25.1 — pemeriksaan kesehatan API dan tes HTTP Worker
- Endpoint `GET /api/health` sekarang melaporkan bahwa Worker hidup meskipun binding D1 belum dipasang, sekaligus menyatakan apakah database tersedia.
- Menambahkan tes HTTP Worker untuk liveness, status binding database, preflight CORS, penolakan origin asing, dan respons saat D1 belum tersedia.
- CI menjalankan tes Worker HTTP bersama tes skema, sintaks backend, dan sintaks JavaScript frontend.
- Tidak mengaktifkan transaksi Koin/Kontrak secara palsu; layanan tetap memerlukan D1, deployment Worker, autentikasi server, dan integrasi frontend.
 
## v1.25.0 — Kesiapan deployment backend Koin & Kontrak
- Mencegah lebih dari satu kontrak aktif (pending/accepted) untuk karya yang sama melalui unique partial index; API juga mengubah konflik database menjadi respons 409 yang dapat dipahami.
- Menambahkan pengujian skema D1 berbasis SQLite untuk pembuatan tabel, batasan status, kontrak aktif, pencatatan saldo, pencegahan hadiah ganda, dan foreign-key cascade.
- Menambahkan workflow GitHub Actions untuk memeriksa sintaks Worker dan menguji skema pada setiap push/pull request.
- Menambahkan workflow deployment Worker yang dijalankan manual setelah rahasia Cloudflare dan ID database disiapkan; workflow menerapkan skema D1, memasang secret pemilik, lalu menerbitkan Worker.
- Memperbarui label versi situs dan cache PWA. Tidak ada karya, akun lokal, atau data browser yang dihapus.
- Status: ini menyiapkan dan menguji kode/deployment pipeline; API tetap belum aktif sampai pemilik mengisi kredensial Cloudflare di GitHub Actions dan menjalankan deployment.

## v1.24.1 — Perbaikan integritas API Koin & Kontrak
- Mengizinkan metode `PATCH` pada preflight CORS agar panel pengelolaan kontrak dapat memanggil endpoint perubahan status.
- Menyatukan perubahan status kontrak selesai dan pencatatan hadiah koin dalam satu batch transaksional D1; keduanya gagal/berhasil bersama.
- Ini merupakan perbaikan backend; API tetap belum aktif sampai database D1 dan Cloudflare Worker dikonfigurasi serta di-deploy.

## v1.23.0
- Unified button, form-control, focus, card, and interactive-state styling for a cleaner interface.
- Refined dialogs and popovers with rounded surfaces, softer backdrop, responsive sizing, and reduced-motion support.
- Removed unnecessary visible borders/side-rail effects from major interactive cards while preserving clear grouping and accessibility focus indicators.
- Added dark-mode styling for dialogs and form controls.
- Updated service-worker cache namespace to v1.23.0.
- No feature workflows or stored user content were intentionally removed or migrated in this visual polish release.

## v1.22.0
- Added optional series assignment for standalone works: creators can leave a work independent, add it to an existing series, or create a new series.
- Supports multiple independently named series, each containing any number of works.
- Relationship-based sequels, prequels, spin-offs, and side stories continue inheriting the series from their linked work without requiring a series name entry.
- Series shelves now group works by the assigned/inherited series name; individual works not assigned to a series remain separate.
- Editing a work restores its series assignment, and series options refresh after reset/new publishing.
- Private works are hidden from public series shelves and series detail listings.
- Updated service-worker cache namespace to v1.22.0.
- Existing browser-local storage model remains unchanged; no central database migration was performed.

## v1.21.0
- Sequel, prequel, spin-off, and side-story publishing no longer asks creators to enter a series name; selecting an already-linked work is sufficient.
- New related works inherit the series title from the original/root work in the relationship chain, including third and later sequels.
- Series metadata is propagated through the linked chain so the library can render one consistent series shelf.
- Updated the service-worker cache namespace to v1.21.0.

## v1.21.0
- Removed the manual series-name field from Creator Studio; creators only select the related work and relationship type.
- Series names are inherited automatically from the first/root work in the linked relationship chain, including third and later sequels.
- Editing an existing work no longer asks creators to enter or re-enter a series name.
- Updated the service-worker cache namespace to v1.21.0.

## v1.20.0
- Restored the established “Seri” wording in the library tab and Creator Studio; the label is not renamed to “Kelompok”.
- Kept automatic grouping based on connected sequel, prequel, spin-off, and side-story relationships.
- Updated the service-worker cache namespace to v1.20.0.

## v1.19.0
- Replaced the homepage's one-book "series" tiles with relationship-derived work groups; isolated works no longer appear as a one-book group.
- Renamed the visible library tab to "Kelompok" to distinguish relationship grouping from a publishing category.
- The group shelf now derives its label from the earliest linked work and counts only works connected by sequel, prequel, spin-off, or side-story relationships.
- Added a wallet/creator-contract information panel opened by the coin control. It explains the required admin approval and payout flow and explicitly marks real contracts, balances, and DANA transfers as inactive until server and payment-provider integration is completed.
- Preserved the existing Creator Studio, expanded writing workspace, live word/character counts, private/public visibility, creator-name autofill, catalogs, reader, local library, and backup features.
- Updated the service-worker cache namespace to v1.19.0.
- The public site remains a local-browser prototype; the wallet panel is informational, not a live contract or payment system.

## v1.18.0
- Replaced free-text related-work entry with a selector populated from saved works; new links store a stable related work ID rather than relying on title text matching.
- Linked works now share a series group automatically. Linking to any work already in a group joins that existing group; connected works are grouped even when their earlier links used legacy title-based references.
- Creator name is taken from the signed-in account display name and is read-only in the publishing form, so creators do not need to re-enter a pen name for every new work.
- Selecting a series tile now filters the catalog to that series' works rather than searching for an exact series label in titles and descriptions.
- Updated the service-worker cache namespace to v1.18.0.
- This remains a local-browser publishing prototype; the grouping and creator defaults do not imply shared server storage or cross-device sync.

## v1.17.0
- Linked standalone works automatically join the related work's series when a sequel, prequel, spin-off, or side story points to an existing title.
- A connected standalone work can be assigned to the same group when it links to a related work.
- Related works in the same series name are grouped together in the series shelf; manual series naming remains optional when a related title can be resolved.
- Existing relationship types remain available; series grouping is dynamic based on linked titles and shared series names.


## v1.16.0
- Removed the `Naskah` category and the `Seri` / `Antologi` work-type choices; sequel, prequel, spin-off, and side-story relationships remain.
- Added private/public visibility for works. New works default to private; public works appear in the public catalog. Private works are restricted to their creator in this browser.
- Added an expanded writing workspace inside Creator Studio, with a taller mobile-friendly editor and live word/character counts that update on every edit.
- Added a one-time browser migration, requested by the site owner, that removes legacy works whose category is `Novel` and clears their local favorites, reading progress, history, and bookmarks.
- Existing features remain in place; the service-worker cache is bumped to v1.16.0.
- Coin contracts and real-money withdrawals are not yet activated; they require a server-side contract ledger, owner/admin approval, identity/payment verification, and a payment provider integration.


## v1.15.0
- Added a local Owner role: the first account on an existing browser is promoted once when no owner exists; the first new account is the owner on an empty browser.
- Owner can delete any work directly from the home bookshelf, catalog cards, or work detail page without opening Creator Studio.
- Writers retain edit/delete access to their own works only; owner can edit only their own works but can remove any work.
- Deleting a work also clears its local chapters/images, favorites, reading progress, history, bookmarks, and drafts editing that work; direct references from other works are detached.
- Aligned backend role values to reader/writer/owner and added owner-only server endpoints for listing all works and deleting any work.
- Documented that the public frontend owner role remains browser-local until the backend is configured and integrated.


## v1.14.3
- Added explicit account types: Reader and Writer.
- Reader accounts can read, search, save favorites, and manage personal collections, but cannot open Creator Studio or publish works.
- Writer accounts can publish works and edit/delete only works owned by their username.
- Added ownership checks again at save time to block edits to another account’s work.
- Clarified that these permissions currently operate in the local browser prototype; they are not server-enforced multi-user security.


## v1.14.2
- Removed reader/writer role labels and selectors; the single owner account can publish and manage works directly.
- Removed the reader/writer role explanation from the guide.


## v1.14.1
- Simplified the work relationship label from “Bagian dari seri” to “Seri”.
- Simplified account role choices to “Pembaca” and “Penulis”; existing saved role values remain compatible.


## v0.1.1
- Added app icon and PWA manifest icon metadata.
- Refreshed offline cache strategy and cache version.
- Added Android home-screen installation guidance.
- Expanded project documentation and development roadmap.

## v0.1.0
- Initial web prototype with local catalogue, creator form, multiple chapters, reading view, favorites, search, filters, and JSON backup/restore.
- Added basic PWA manifest and service worker.


## v0.2.0
- Added local user-role labels for reader-only, reader-writer, and writer-reader profiles.
- Added work relationship labels for standalone works, series, sequels, prequels, spin-offs, anthologies, and side stories.
- Added chapter-section labels for Prologue, Chapter, Epilogue, Interlude, Author Note, Bonus, and Side Story.
- Added per-work reading routes and share-link controls, with an explicit local-storage limitation notice.
- Updated the prototype documentation and cache version.


## v0.3.0
- Added local registration and login using a username and password; no Gmail, email, phone number, or third-party identity provider is required.
- Added local account settings for display name, reader/writer role, and password changes.
- Added salted PBKDF2 password verification through the browser Web Crypto API; this remains a local prototype, not production authentication.
- Added per-account ownership checks for editing and deleting newly created works.
- Documented local-only account and data limitations.


## v1.0.0
- Added an online/offline connection indicator and clearer focus states for keyboard accessibility.
- Added safer local-storage write handling and explicit storage-capacity error messages.
- Hardened backup import with file-size limits, field sanitization, safe ID validation, and favorite-reference validation.
- Updated PWA cache version and release documentation.
- This remains a local-data release; server authentication, shared database, and cross-device sync are not included.


## v1.1.0
- Added chapter selector and previous/next reading navigation.
- Saved the reader's last opened chapter locally and added a Continue Reading action to work cards.
- Included reading progress in JSON backup and validated progress references on restore.
- Kept all reading progress local to the current browser/device; no cloud sync is implied.

## v1.2.0
- Added automatic local creator-draft saving while editing a work.
- Added per-local-account draft restore and discard controls.
- Draft includes metadata, chapters, and selected cover image; it remains in the current browser/device.
- No cloud draft sync or online publishing is implied.

## v1.3.0
- Added per-chapter bookmarks and adjustable reader text size (14–24 px).
- Added backup export/import support for chapter bookmarks and reader font preference, with validation and rollback on storage failure.
- Kept bookmarks and reader settings local to the current browser/device.

## v1.4.0
- Added genre filters based on creator-entered genre metadata.
- Added catalog sorting by newest, title ascending/descending, and chapter count.
- Improved no-results messaging and one-tap filter reset.
- Added creation timestamps to new works and retained valid timestamps during backup import.
- All catalog data remains local to the browser/device.

## v1.5.0
- Added dark, light, and sepia reader themes for the reading text area.
- Persisted reader theme locally and included it in backup export/import with safe validation and rollback.

## v1.6.0
- Added related-work navigation in the reader using matching series names, explicitly referenced titles, and reverse references.
- Related works open directly in the local reader; cross-device sharing still requires online storage.

## v1.7.0
- Added a creator-name filter to the catalog, populated from locally available work metadata.
- Filter options update with the local catalog and can be cleared with other search filters.
- This is local creator discovery, not a public creator profile or cross-device account service.

## v1.8.0
- Added move-up and move-down controls for chapter/section ordering in Creator Studio.
- Reordering and deletion trigger the existing local autosave draft mechanism.
- Chapter content order is preserved in the work and JSON backup.

## v1.9.0
- Added a local reading-history list showing up to 30 recently opened works, last chapter, and timestamp.
- Added continue-reading actions from the history list.
- Included history in backup export/import with validation and rollback when local persistence fails.
- History remains private to the current browser/device.

## Persiapan v2.0 (belum dirilis)
- Added a Cloudflare Worker API foundation for username/password accounts and server-owned work CRUD.
- Added D1 schema for users, sessions, works, favorites, reading progress, bookmarks, follows, comments, reports, and creator drafts.
- Added setup documentation and explicit production blockers. The public frontend remains local-only; no live server account or sync is claimed.


## v1.10.0
- Refreshed the interface with a warm ivory background, white rounded panels, subtle shadows, and forest-green actions inspired by the supplied visual reference.
- Improved book-cover presentation and catalog card proportions for phone and desktop layouts.
- Simplified the responsive navigation and updated the PWA theme color.
- Preserved the existing local publishing, account prototype, catalog, reader, favorites, history, and backup features.


## v1.11.0
- Rebuilt the homepage around a compact book-library layout: welcome panel, category rail, latest books, and series shelf.
- Reorganized the header with compact navigation, account access, connection status, and a working light/dark theme toggle.
- Added dynamic homepage sections populated from locally stored works and series.
- Refined book cards, cover proportions, spacing, and mobile layout while preserving existing creator, reader, account prototype, collection, history, and backup flows.


## v1.12.0
- Rebuilt the home page around the reference bookshelf layout: compact identity header, coin display, theme control, centered **Buku / Seri** switch, and portrait book-cover grid.
- Added a series shelf with vertical book spines and a title/count rail.
- Added a dedicated work-detail page with cover and metadata, reading action, synopsis, creator row, character gallery, and chapter list.
- Added optional character-name metadata in Creator Studio; names are retained in local drafts and backup import/export.
- Added an announcements page for platform notices; the coin display is informational only and no top-up or payment service is active.
- Preserved the existing local Creator Studio, catalog filters, accounts, favorites, reading progress/history, reader settings, and backup tools.
- Updated the service-worker cache namespace to v1.12.0.
- The service remains a local browser prototype; online accounts, shared publishing, cross-device sync, and monetization are not enabled.


## v1.12.1
- Revised Indonesian interface copy across the bookshelf, catalog, Creator Studio, local account, collection, reader, announcements, and help pages.
- Replaced outdated or inconsistent labels such as the old “Upload” navigation reference and mixed “backup/draft/bookmark” wording.
- Clarified that accounts, works, collections, and reading history remain local to the current browser; online accounts, public publishing, cloud sync, and coin transactions are not active.
- Updated empty states, confirmation prompts, validation messages, and reader navigation wording.
- Updated the service-worker cache namespace to v1.12.1.

## v1.13.0
- Refined Indonesian interface copy for clarity and consistency.
- Renamed the work relationship selector to **Jenis karya**.
- Made series and related-work fields conditional on the selected work type; standalone works no longer show or save unnecessary relationship metadata.
- Updated Creator Studio guidance and the reader label for related works.
- Refreshed the service-worker cache namespace for this release.

## v1.14.0
- Category-aware publishing editor: novels, short stories, poetry and scripts use text; comics, manga, manhwa, manhua and webtoons use image pages; visual novels can combine text and images.
- Image pages support multiple uploads per section, previews, removal, reading display, draft recovery, editing and backup import.
- Changing category switches the editor without silently deleting existing text or image content.
- Series membership remains creator-selected through the work type; standalone works do not require series metadata.

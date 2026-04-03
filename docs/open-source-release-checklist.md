# Open Source Release Checklist

Gunakan checklist ini sebelum mendorong repo KetikTekno ke GitHub sebagai proyek open source publik.

## 1. Legal dan Governance

- [ ] Tambahkan file `LICENSE` yang sesuai.
- [ ] Pastikan [`README.md`](../README.md) sudah mencerminkan kondisi proyek terkini.
- [ ] Pastikan [`CONTRIBUTING.md`](../CONTRIBUTING.md), [`CODE_OF_CONDUCT.md`](../CODE_OF_CONDUCT.md), dan [`SECURITY.md`](../SECURITY.md) sudah final.
- [ ] Tentukan kanal resmi maintainer untuk laporan keamanan dan pelanggaran komunitas.

## 2. Kebersihan Repository

- [ ] Pastikan `.next/`, `.npm-cache/`, `cms/node_modules/`, `cms/build/`, `cms/dist/`, dan artefak lokal lain tidak ikut ter-commit.
- [ ] Pastikan file `.env` tidak ikut masuk git.
- [ ] Periksa apakah ada file besar atau cache transient yang sudah terlanjur di-stage.
- [ ] Pastikan `.gitignore` sudah memblokir artefak lokal yang umum muncul saat development.

## 3. Rahasia dan Konfigurasi

- [ ] Hapus token API, password database, dan secret Strapi dari commit history maupun staging area.
- [ ] Pastikan hanya file contoh seperti `.env.example` yang dibagikan.
- [ ] Tinjau `STRAPI_API_TOKEN` agar hanya memiliki akses minimum yang diperlukan.
- [ ] Tinjau konfigurasi CORS dan middleware keamanan di [`cms/config/middlewares.ts`](../cms/config/middlewares.ts).

## 4. Kesiapan Produk

- [ ] Tambahkan `public/logo.png` atau sesuaikan helper structured data agar tidak merujuk asset yang tidak ada.
- [ ] Putuskan apakah form newsletter akan dihubungkan ke provider nyata atau diberi label jelas sebagai stub.
- [ ] Ganti placeholder halaman `privacy` dan `terms` dengan dokumen final bila repo akan dipakai untuk production.
- [ ] Verifikasi alamat email brand dan domain publik yang disebut di repo.

## 5. Dokumentasi Teknis

- [ ] Pastikan panduan setup lokal berhasil diikuti dari mesin baru.
- [ ] Pastikan dokumen deployment masih relevan dengan infrastruktur target.
- [ ] Pastikan model konten Strapi di dokumentasi sesuai schema yang ada.
- [ ] Tambahkan changelog atau release notes bila Anda membuka repo setelah periode pengembangan privat yang panjang.

## 6. Validasi Teknis

- [ ] Jalankan `npm run lint` di root.
- [ ] Jalankan `npm run build` di root bila ingin memverifikasi build frontend production.
- [ ] Jalankan `cd cms && npm run build` untuk memastikan admin Strapi tetap dapat dibangun.
- [ ] Lakukan smoke test untuk homepage, halaman artikel, arsip kategori, author, tag, sitemap, dan robots.

## 7. GitHub Project Setup

- [ ] Aktifkan GitHub private vulnerability reporting.
- [ ] Tambahkan deskripsi repo, website, dan topics yang relevan.
- [ ] Siapkan branch protection untuk branch utama.
- [ ] Tentukan apakah issue tracker, discussions, atau PR template akan dipakai sejak hari pertama.

## Catatan Repo Ini

Saat dokumen ini dibuat, ada beberapa item yang secara khusus perlu diperhatikan sebelum repo KetikTekno dibuka ke publik:

- lisensi belum dipilih,
- aset `public/logo.png` belum tersedia,
- halaman legal masih placeholder,
- dan worktree pernah menunjukkan cache `.npm-cache` serta file `cms/.env` ikut berada di staging area.

Sebelum publish, pastikan area-area itu benar-benar dibersihkan.

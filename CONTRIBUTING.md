# Contributing to KetikTekno

Terima kasih sudah tertarik berkontribusi ke KetikTekno. Repo ini berisi dua aplikasi yang saling terhubung:

- frontend publik berbasis Next.js di root repo,
- CMS Strapi di folder [`cms/`](cms/).

Dokumen ini menjelaskan cara berkontribusi dengan aman, konsisten, dan minim friction untuk maintainer lain.

## Jenis Kontribusi yang Diterima

- Perbaikan bug
- Peningkatan performa atau aksesibilitas
- Penyempurnaan dokumentasi
- Refactor yang memperjelas struktur kode
- Penambahan fitur editorial atau SEO yang relevan dengan visi produk
- Perbaikan content model atau integrasi frontend-CMS

## Prinsip Dasar Kontribusi

- Jaga perubahan tetap fokus. PR kecil lebih mudah direview daripada perubahan besar yang mencampur banyak hal.
- Jangan commit rahasia, token, `.env`, build output, atau cache lokal.
- Bila Anda mengubah command, env variable, folder structure, atau alur setup, ikut perbarui dokumentasi.
- Jangan menambahkan styling concern ke Strapi. Seluruh styling tetap menjadi tanggung jawab frontend.
- Transparan soal trade-off. Jika ada bagian yang belum selesai atau masih stub, tulis jelas di PR description.

## Sebelum Menulis Kode

1. Baca [`README.md`](README.md) untuk memahami gambaran proyek.
2. Baca [`docs/architecture.md`](docs/architecture.md) bila perubahan menyentuh alur data atau integrasi frontend-CMS.
3. Jika mengubah area Next.js atau App Router, baca panduan yang relevan di `node_modules/next/dist/docs/`.
4. Jika mengubah schema atau editorial field, baca [`docs/strapi-content-model.md`](docs/strapi-content-model.md).

Catatan penting: repo ini memakai Next.js 16 dan instruksi lokal proyek menegaskan bahwa API, struktur, dan konvensinya bisa berbeda dari asumsi lama. Jangan menebak perilaku framework tanpa mengecek dokumentasi lokal yang dibundel di repo.

## Setup Lokal

### Install dependensi

```bash
npm install
cd cms && npm install
```

### Jalankan frontend saja

Frontend akan fallback ke data lokal jika CMS tidak aktif.

```bash
npm run dev
```

### Jalankan full stack

Terminal 1:

```bash
cd cms
npm run develop
```

Terminal 2:

```bash
npm run dev
```

Panduan detail tersedia di [`docs/local-development.md`](docs/local-development.md).

## Standar Kode

### Frontend

- Gunakan TypeScript.
- Ikuti pola App Router yang sudah ada di folder [`app/`](app/).
- Content fetching dan normalisasi data sebaiknya tetap terpusat di [`lib/content.ts`](lib/content.ts).
- Metadata dan structured data sebaiknya memakai helper di [`lib/seo.ts`](lib/seo.ts) dan [`lib/content.ts`](lib/content.ts).
- Jangan menambahkan state client bila route dapat tetap menjadi server component.
- Untuk UI, pertahankan bahasa visual editorial yang sudah ada.

### CMS

- Jangan menambahkan field tanpa tujuan render, SEO, atau editorial yang jelas.
- Pertahankan relasi inti `article -> category` dan `article -> author`.
- Bila menambah field baru, dokumentasikan mapping UI-nya.
- Hindari memindahkan styling concern ke content model.

### Dokumentasi

- Dokumentasi boleh memakai bahasa Indonesia teknis seperti repo ini.
- Gunakan nama file yang deskriptif dan letakkan di folder [`docs/`](docs/) bila bersifat teknis/operasional.
- Jika fitur belum final, tulis statusnya dengan jujur.

## Verifikasi Sebelum Mengirim PR

Pilih verifikasi sesuai area yang diubah.

### Untuk perubahan frontend

```bash
npm run lint
```

Bila perubahan menyentuh runtime, routing, atau metadata penting, jalankan juga:

```bash
npm run build
```

### Untuk perubahan CMS

```bash
cd cms
npm run build
```

### Untuk perubahan dokumentasi saja

- Pastikan command, path, dan nama file valid.
- Pastikan tautan antar dokumen tidak putus.
- Pastikan README tetap mewakili kondisi repo saat ini.

Catatan: saat ini repo belum memiliki suite test otomatis yang komprehensif. Jika Anda menemukan gap verifikasi, sebutkan secara eksplisit di PR.

## Pull Request Checklist

Sebelum membuka PR, cek hal berikut:

- [ ] Perubahan saya fokus pada satu masalah atau satu area besar yang jelas.
- [ ] Saya tidak menyertakan `.env`, token, cache lokal, atau build output.
- [ ] Saya sudah menjalankan verifikasi yang relevan.
- [ ] Saya sudah memperbarui dokumentasi bila ada perubahan workflow, env, script, atau arsitektur.
- [ ] Saya sudah menjelaskan keterbatasan, follow-up, atau risiko yang belum tertangani.

## Isu dan Diskusi

- Gunakan issue untuk bug report, proposal fitur, atau task dokumentasi.
- Gunakan PR draft bila implementasi masih membutuhkan umpan balik arsitektur.
- Untuk laporan keamanan, jangan buka issue publik. Ikuti proses di [`SECURITY.md`](SECURITY.md).

## Area yang Cocok untuk Kontribusi Awal

- Perbaikan copy dokumentasi dan dead link
- Penggantian placeholder legal pages
- Integrasi newsletter yang saat ini masih stub
- Penambahan aset brand seperti `public/logo.png`
- Penyempurnaan search experience dan accessibility
- Pembersihan repo agar lebih siap dipublikasikan

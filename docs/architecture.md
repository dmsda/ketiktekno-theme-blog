# Arsitektur KetikTekno

Dokumen ini menjelaskan bagaimana frontend Next.js, content layer, dan Strapi CMS saling terhubung di dalam repo KetikTekno.

## Gambaran Umum

KetikTekno memakai arsitektur headless:

- frontend publik bertanggung jawab atas rendering UI, routing, metadata, dan SEO,
- Strapi bertanggung jawab atas authoring, content model, dan distribusi data melalui REST API,
- dan fallback dataset lokal menjaga frontend tetap bisa berjalan saat CMS tidak tersedia.

## Diagram Sistem

```mermaid
flowchart LR
  Editors["Editor / Maintainer"] -->|Create & update content| Strapi["Strapi CMS"]
  Strapi -->|REST API + media| Next["Next.js Frontend"]
  Legacy["Fallback data: lib/data.ts"] --> Next
  Next -->|SSR / ISR / metadata| Readers["Pembaca"]
  Next -->|sitemap, robots, JSON-LD| Search["Search Engine / AI Discovery"]
```

## Komponen Utama

### 1. Frontend Next.js

Frontend berada di root repo dan menggunakan App Router. Tanggung jawab utamanya:

- merender homepage, article page, archive page, dan halaman statis,
- mengambil data dari Strapi melalui helper di [`lib/content.ts`](../lib/content.ts),
- menghasilkan metadata per halaman melalui [`lib/seo.ts`](../lib/seo.ts),
- dan menyusun structured data untuk kebutuhan discovery.

Route penting:

- [`app/page.tsx`](../app/page.tsx)
- [`app/[slug]/page.tsx`](../app/[slug]/page.tsx)
- [`app/category/[slug]/page.tsx`](../app/category/[slug]/page.tsx)
- [`app/author/[slug]/page.tsx`](../app/author/[slug]/page.tsx)
- [`app/tag/[slug]/page.tsx`](../app/tag/[slug]/page.tsx)
- [`app/robots.ts`](../app/robots.ts)
- [`app/sitemap.ts`](../app/sitemap.ts)

### 2. Content Layer

Layer ini menjadi adapter antara frontend dan sumber konten. Ia hidup di [`lib/content.ts`](../lib/content.ts).

Tugas utamanya:

- membangun query string Strapi,
- melakukan fetch dengan revalidation,
- menormalisasi entity dan relasi,
- menyusun fallback image, author, category, dan excerpt,
- membentuk daftar heading dari rich text HTML,
- menghitung reading time,
- membangun search index,
- dan membuat JSON-LD untuk halaman artikel.

### 3. CMS Strapi

CMS hidup di folder [`cms/`](../cms/). Area ini menangani:

- content types `article`, `author`, dan `category`,
- komponen `faq-item` dan `social-link`,
- konfigurasi database,
- middleware keamanan dan CORS,
- serta admin panel editorial.

Schema berada di:

- [`cms/src/api/article/content-types/article/schema.json`](../cms/src/api/article/content-types/article/schema.json)
- [`cms/src/api/author/content-types/author/schema.json`](../cms/src/api/author/content-types/author/schema.json)
- [`cms/src/api/category/content-types/category/schema.json`](../cms/src/api/category/content-types/category/schema.json)

## Alur Data

### Alur normal

1. Editor memublikasikan konten di Strapi.
2. Frontend memanggil endpoint REST Strapi, misalnya `articles`, `authors`, atau `categories`.
3. Response dinormalisasi menjadi tipe `CmsArticle`, `CmsAuthor`, dan `CmsCategory`.
4. Halaman Next.js menggunakan data itu untuk render UI dan metadata.

### Alur fallback

1. Jika `STRAPI_URL` tidak tersedia atau request Strapi gagal, fungsi fetch mengembalikan `null`.
2. Frontend lalu memakai fallback dataset dari [`lib/data.ts`](../lib/data.ts).
3. Halaman tetap bisa dirender untuk kebutuhan pengembangan UI atau demo lokal.

Implikasinya:

- contributor frontend tidak wajib menjalankan Strapi untuk memulai,
- tetapi pengujian integrasi konten nyata tetap perlu dilakukan sebelum merge fitur yang menyentuh CMS.

## Caching dan Revalidation

Fetch Strapi memakai `next.fetch` dengan `revalidate` yang diambil dari `CMS_REVALIDATE_SECONDS`. Default-nya 300 detik.

Selain itu:

- banyak fungsi dibungkus `cache()` untuk mengurangi kerja ulang,
- route artikel, kategori, author, dan tag juga mengekspor `revalidate = 300`,
- dan sitemap dibangun dari payload konten terkini hasil layer yang sama.

## Search dan Navigasi

Navigasi utama dirakit di [`components/layout/Navbar.tsx`](../components/layout/Navbar.tsx). Komponen ini menerima:

- daftar kategori untuk menu desktop dan mobile,
- search index sederhana untuk overlay pencarian di sisi klien.

Search saat ini:

- bukan full-text engine eksternal,
- bekerja dengan pencocokan string sederhana,
- hanya menampilkan maksimal 4 hasil,
- dan baru aktif setelah pengguna mengetik minimal 3 karakter.

## SEO dan Structured Data

KetikTekno menempatkan SEO sebagai bagian dari arsitektur, bukan lapisan tambahan belakangan.

Implementasi saat ini mencakup:

- metadata root, article, category, author, dan tag,
- `Organization` JSON-LD di root layout,
- `NewsArticle`, `Person`, `BreadcrumbList`, dan `FAQPage` di halaman artikel,
- `robots.ts`,
- `sitemap.ts`,
- dan AI summary sebagai ringkasan editorial yang juga bermanfaat untuk discovery.

Catatan penting:

- helper structured data saat ini mengacu pada `/logo.png`,
- tetapi aset itu belum tersedia di [`public/`](../public/),
- sehingga maintainer perlu menambahkannya sebelum rilis publik penuh.

## Konvensi Desain Sistem Konten

Beberapa keputusan desain penting:

- CMS hanya menyimpan data, bukan styling.
- Frontend memegang kontrol penuh atas presentasi.
- Field CMS hanya ditambahkan bila ada kegunaan render, SEO, atau editorial yang jelas.
- Route author, category, dan tag tetap stabil lewat slug.

Dokumen detailnya ada di [`docs/strapi-content-model.md`](strapi-content-model.md).

## Area yang Masih Stub atau Perlu Penyempurnaan

- Form newsletter masih stub dan hanya menampilkan alert.
- Halaman `privacy` dan `terms` masih placeholder.
- Belum ada test suite otomatis yang lengkap.
- Lisensi open source belum dipilih.

Area-area ini tidak menghalangi pengembangan, tetapi sebaiknya dibereskan sebelum publikasi besar atau adopsi komunitas lebih luas.

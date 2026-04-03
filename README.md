# KetikTekno

KetikTekno adalah platform media teknologi berbahasa Indonesia yang dibangun sebagai stack headless: frontend publik memakai Next.js App Router, sementara pengelolaan konten berjalan di Strapi CMS. Proyek ini dirancang untuk kebutuhan editorial modern: cepat dipublikasikan, mudah dirawat, ramah SEO, dan tetap dapat berjalan walau CMS belum aktif.

## Ringkasan

- Frontend publik menggunakan Next.js 16, React 19, TypeScript, dan Tailwind CSS 4.
- CMS menggunakan Strapi 5 dengan model konten untuk artikel, author, category, FAQ, dan social links.
- Data artikel diambil dari Strapi bila tersedia, lalu otomatis fallback ke dataset lokal di [`lib/data.ts`](lib/data.ts) bila CMS belum siap atau tidak dapat diakses.
- Struktur metadata, JSON-LD, sitemap, dan robots sudah disiapkan untuk kebutuhan SEO teknikal dan AI-first discovery.
- UI editorial mencakup homepage bergaya newsroom, halaman artikel, arsip kategori, halaman author, halaman tag, pencarian cepat, mode gelap, dan komponen newsletter.

## Fitur Utama

- Homepage editorial dengan breaking ticker, headline utama, top stories, daftar berita terbaru, pagination, dan section kategori prioritas.
- Detail artikel dengan hero image, AI summary, daftar isi otomatis dari heading H2/H3, FAQ, byline author, related articles, dan structured data.
- Arsip dinamis untuk kategori, author, dan tag.
- Search overlay di sisi klien dengan index konten hasil normalisasi frontend.
- Dark mode berbasis penyimpanan preferensi pengguna.
- Integrasi SEO yang mencakup `Organization`, `NewsArticle`, `Person`, `BreadcrumbList`, dan `FAQPage` JSON-LD.
- Sitemap dan robots route bawaan App Router.
- ISR/revalidation untuk fetch CMS yang dapat dikontrol lewat environment variable.

## Arsitektur Singkat

Repo ini terdiri dari dua aplikasi:

1. Frontend publik di root repo.
2. CMS Strapi di folder [`cms/`](cms/).

Alur datanya:

1. Editor membuat atau mengubah konten di Strapi.
2. Frontend Next.js mengambil data dari REST API Strapi dengan `populate` yang sudah ditentukan.
3. Jika request CMS gagal atau `STRAPI_URL` tidak valid, frontend memakai fallback data lokal dari [`lib/data.ts`](lib/data.ts).
4. Konten yang sudah dinormalisasi dipakai untuk render UI, metadata, sitemap, dan JSON-LD.

Dokumen arsitektur yang lebih detail tersedia di [`docs/architecture.md`](docs/architecture.md).

## Tech Stack

| Layer | Teknologi |
| --- | --- |
| Frontend | Next.js 16.2.1, React 19.2.4, TypeScript 5, Tailwind CSS 4 |
| CMS | Strapi 5.40.0, TypeScript 5 |
| Database CMS | SQLite untuk mode lokal cepat, MySQL untuk mode production-like |
| UI Helpers | `lucide-react`, `next-themes`, `@tailwindcss/typography` |
| Tooling | ESLint 9, npm, package-lock |

## Struktur Folder

```text
.
|-- app/                    # Route App Router Next.js
|-- components/             # Komponen layout, SEO, dan UI
|-- lib/                    # Brand config, SEO helpers, content layer, fallback data
|-- public/                 # Aset statis frontend
|-- docs/                   # Dokumentasi proyek
|-- cms/                    # Aplikasi Strapi CMS
|   |-- config/             # Konfigurasi server, database, middleware, API
|   |-- src/api/            # Content types article, author, category
|   |-- src/components/     # Komponen Strapi untuk FAQ dan social links
|   |-- public/             # Public assets CMS
|   `-- types/              # Generated Strapi types
|-- package.json            # Script dan dependensi frontend
`-- next.config.ts          # Konfigurasi Next.js
```

## Halaman yang Tersedia

- `/` homepage editorial
- `/[slug]` detail artikel
- `/category/[slug]` arsip kategori
- `/author/[slug]` halaman profil author dan arsip artikel
- `/tag/[slug]` arsip berdasarkan keyword/tag
- `/about` halaman tentang brand
- `/manifesto` manifesto editorial
- `/contact` kontak redaksi
- `/careers` informasi karier
- `/privacy` placeholder kebijakan privasi
- `/terms` placeholder syarat dan ketentuan
- `/robots.txt` route robots
- `/sitemap.xml` route sitemap

## Status Implementasi Saat Ini

Beberapa bagian proyek sudah siap untuk dikembangkan secara terbuka, tetapi masih ada beberapa area yang perlu diketahui maintainer:

- Form newsletter saat ini masih berupa UI stub dan belum terhubung ke provider email apa pun.
- Halaman `privacy` dan `terms` masih placeholder dan belum berisi dokumen legal final.
- Structured data organisasi merujuk ke `/logo.png`, tetapi aset tersebut belum ada di folder [`public/`](public/).
- Repo belum memiliki file lisensi. Pilih lisensi open source sebelum repository dibuka ke publik.

Checklist publikasi open source tersedia di [`docs/open-source-release-checklist.md`](docs/open-source-release-checklist.md).

## Prasyarat

- Node.js 20.x atau lebih baru
- npm 10.x atau lebih baru
- MySQL hanya diperlukan bila Anda ingin menjalankan Strapi dengan konfigurasi yang menyerupai production

## Quick Start

### 1. Install dependensi

```bash
npm install
cd cms && npm install
```

### 2. Siapkan environment frontend

```bash
cp .env.example .env
```

Default environment frontend:

```env
NEXT_PUBLIC_SITE_URL=https://ketiktekno.com
STRAPI_URL=http://127.0.0.1:1337
STRAPI_API_TOKEN=
CMS_REVALIDATE_SECONDS=300
```

### 3. Jalankan frontend saja

Mode ini cocok untuk contributor yang ingin mengerjakan UI, routing, atau dokumentasi tanpa harus menyalakan CMS. Bila Strapi tidak aktif, frontend akan memakai fallback data lokal.

```bash
npm run dev
```

Frontend akan tersedia di `http://localhost:3000`.

### 4. Jalankan full stack

Di terminal pertama:

```bash
cd cms
npm run develop
```

Di terminal kedua:

```bash
npm run dev
```

Strapi akan tersedia di `http://localhost:1337`, dan frontend di `http://localhost:3000`.

Panduan local development yang lebih rinci tersedia di [`docs/local-development.md`](docs/local-development.md).

## Konfigurasi Environment

### Frontend

| Variable | Wajib | Deskripsi |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Ya | URL kanonik website publik. Dipakai untuk metadata, sitemap, dan structured data. |
| `STRAPI_URL` | Disarankan | Base URL Strapi untuk server-side fetch. |
| `NEXT_PUBLIC_STRAPI_URL` | Opsional | Alternatif publik untuk host asset Strapi. |
| `STRAPI_API_TOKEN` | Opsional | Token read-only Strapi bila endpoint tidak dibuka untuk publik. |
| `CMS_REVALIDATE_SECONDS` | Opsional | Interval ISR/revalidation fetch konten. Default `300`. |

### CMS

| Variable | Wajib | Deskripsi |
| --- | --- | --- |
| `HOST` | Ya | Host Strapi. Default umum: `0.0.0.0`. |
| `PORT` | Ya | Port Strapi. Default `1337`. |
| `APP_KEYS` | Ya | Secret aplikasi Strapi. |
| `API_TOKEN_SALT` | Ya | Salt untuk API token Strapi. |
| `ADMIN_JWT_SECRET` | Ya | Secret auth admin. |
| `TRANSFER_TOKEN_SALT` | Ya | Salt transfer token. |
| `JWT_SECRET` | Ya | Secret JWT Strapi. |
| `ENCRYPTION_KEY` | Ya | Kunci enkripsi internal Strapi. |
| `DATABASE_CLIENT` | Opsional | Bila diisi `mysql`, Strapi akan memakai MySQL. Bila tidak diisi, konfigurasi default mengarah ke SQLite lokal. |
| `DATABASE_HOST` | Jika MySQL | Host database MySQL. |
| `DATABASE_PORT` | Jika MySQL | Port database MySQL. |
| `DATABASE_NAME` | Jika MySQL | Nama database MySQL. |
| `DATABASE_USERNAME` | Jika MySQL | User database MySQL. |
| `DATABASE_PASSWORD` | Jika MySQL | Password database MySQL. |
| `DATABASE_SSL` | Opsional | Aktifkan SSL koneksi database bila dibutuhkan. |
| `DATABASE_POOL_MIN` | Opsional | Pool minimum koneksi DB. |
| `DATABASE_POOL_MAX` | Opsional | Pool maksimum koneksi DB. |

Contoh env production-like untuk CMS tersedia di [`cms/.env.example`](cms/.env.example).

## Script yang Tersedia

### Frontend

| Script | Fungsi |
| --- | --- |
| `npm run dev` | Menjalankan frontend dalam mode development |
| `npm run build` | Build production frontend |
| `npm run start` | Menjalankan hasil build production |
| `npm run lint` | Menjalankan ESLint |

### CMS

| Script | Fungsi |
| --- | --- |
| `npm run develop` | Menjalankan Strapi dengan auto reload |
| `npm run build` | Build admin panel Strapi |
| `npm run start` | Menjalankan Strapi mode production |
| `npm run console` | Membuka Strapi console |
| `npm run upgrade:dry` | Simulasi upgrade Strapi |
| `npm run upgrade` | Upgrade Strapi ke versi terbaru |

## Cara Kerja Content Layer

Seluruh integrasi konten frontend berada di [`lib/content.ts`](lib/content.ts). File ini bertanggung jawab untuk:

- membangun query REST API Strapi,
- melakukan normalisasi relasi dan media asset,
- menghitung `readingTimeMinutes`,
- membentuk `headings` dari HTML artikel,
- membangun search index sederhana,
- menyusun payload homepage,
- dan membuat JSON-LD untuk kebutuhan SEO.

Fallback data lokal berada di [`lib/data.ts`](lib/data.ts). Mekanisme fallback ini membuat frontend tetap dapat diakses saat:

- Strapi belum dijalankan,
- token API tidak tersedia,
- request CMS gagal,
- atau contributor hanya ingin mengerjakan UI tanpa backend.

## Model Konten CMS

Strapi saat ini memiliki model inti berikut:

- `article`
- `author`
- `category`
- `shared.faq-item`
- `shared.social-link`

Dokumen rinci field dan mapping UI tersedia di [`docs/strapi-content-model.md`](docs/strapi-content-model.md).

## SEO dan Discovery

Frontend sudah menyiapkan beberapa fondasi discovery:

- metadata per halaman dengan canonical URL,
- `Organization` JSON-LD di root layout,
- `NewsArticle`, `Person`, `BreadcrumbList`, dan `FAQPage` di halaman artikel,
- route `robots.ts`,
- route `sitemap.ts`,
- metadata kategori, author, dan tag,
- AI summary sebagai ringkasan editorial yang bisa dipakai ulang untuk snippet dan jawaban cepat.

## Dokumentasi Tambahan

- [`docs/architecture.md`](docs/architecture.md) gambaran arsitektur dan alur data
- [`docs/local-development.md`](docs/local-development.md) setup lokal untuk frontend-only dan full stack
- [`docs/deploy.md`](docs/deploy.md) catatan deployment
- [`docs/strapi-content-model.md`](docs/strapi-content-model.md) definisi content model
- [`docs/brand-identity.md`](docs/brand-identity.md) positioning dan identitas brand
- [`docs/audit-checklist.md`](docs/audit-checklist.md) audit kesiapan teknis
- [`docs/open-source-release-checklist.md`](docs/open-source-release-checklist.md) checklist sebelum repo dipublikasikan

## Contributing

Panduan kontribusi tersedia di [`CONTRIBUTING.md`](CONTRIBUTING.md). Beberapa hal penting:

- gunakan `npm`, bukan campuran package manager lain,
- jangan commit file rahasia, cache lokal, atau build artifact,
- bila mengubah Next.js internals atau pola App Router, baca dulu panduan relevan di `node_modules/next/dist/docs/`,
- perbarui dokumentasi bila ada perubahan arsitektur, script, env, atau workflow.

## Code of Conduct

Repositori ini mengikuti pedoman perilaku di [`CODE_OF_CONDUCT.md`](CODE_OF_CONDUCT.md).

## Security

Laporan keamanan dan kebijakan responsible disclosure tersedia di [`SECURITY.md`](SECURITY.md).

## License

Lisensi belum ditetapkan. Sebelum repository dibuka ke publik, maintainer sebaiknya menambahkan file `LICENSE` yang sesuai dengan model distribusi proyek ini.

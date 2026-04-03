# KetikTekno CMS

Folder ini berisi aplikasi Strapi yang menjadi backend konten untuk KetikTekno. CMS ini menyuplai artikel, author, kategori, FAQ, dan metadata SEO ke frontend Next.js di root repo.

## Peran CMS dalam Sistem

Strapi di repo ini bertanggung jawab untuk:

- mengelola content type editorial,
- menyediakan REST API untuk frontend,
- menyimpan relasi author dan category,
- mengelola asset media,
- serta mendukung kebutuhan EEAT, FAQ, dan structured data.

Frontend yang mengonsumsi CMS berada di root repo. Lihat [`README.md`](../README.md) untuk gambaran proyek lengkap.

## Content Types

CMS saat ini memiliki model inti:

- `article`
- `author`
- `category`
- `shared.faq-item`
- `shared.social-link`

Dokumen field-by-field tersedia di [`../docs/strapi-content-model.md`](../docs/strapi-content-model.md).

## Prasyarat

- Node.js 20.x atau lebih baru
- npm 10.x atau lebih baru

## Install

```bash
npm install
```

## Menjalankan Secara Lokal

### Opsi cepat: SQLite lokal

Buat file `.env` minimal tanpa `DATABASE_CLIENT=mysql` agar konfigurasi default jatuh ke SQLite:

```env
HOST=0.0.0.0
PORT=1337
APP_KEYS="devKey1,devKey2"
API_TOKEN_SALT=dev-api-token-salt
ADMIN_JWT_SECRET=dev-admin-jwt-secret
TRANSFER_TOKEN_SALT=dev-transfer-token-salt
JWT_SECRET=dev-jwt-secret
ENCRYPTION_KEY=dev-encryption-key
```

Lalu jalankan:

```bash
npm run develop
```

### Opsi production-like: MySQL

Gunakan file contoh:

```bash
cp .env.example .env
```

Isi seluruh nilai database MySQL dan secret Strapi, lalu jalankan:

```bash
npm run develop
```

## Script yang Tersedia

| Script | Fungsi |
| --- | --- |
| `npm run develop` | Menjalankan Strapi dengan auto reload |
| `npm run build` | Build admin panel Strapi |
| `npm run start` | Menjalankan Strapi mode production |
| `npm run console` | Membuka console Strapi |
| `npm run strapi` | Menjalankan CLI Strapi |
| `npm run upgrade:dry` | Simulasi upgrade Strapi |
| `npm run upgrade` | Upgrade Strapi |

## File Konfigurasi Penting

- [`config/database.ts`](config/database.ts) konfigurasi koneksi database
- [`config/middlewares.ts`](config/middlewares.ts) security middleware dan CORS
- [`config/api.ts`](config/api.ts) limit default REST API
- [`src/api/article/content-types/article/schema.json`](src/api/article/content-types/article/schema.json) schema artikel
- [`src/api/author/content-types/author/schema.json`](src/api/author/content-types/author/schema.json) schema author
- [`src/api/category/content-types/category/schema.json`](src/api/category/content-types/category/schema.json) schema kategori

## Integrasi dengan Frontend

Frontend Next.js memakai:

- endpoint `articles`, `authors`, dan `categories`,
- populate relation untuk `featuredImage`, `ogImage`, `author.avatar`, `author.socialLinks`, dan `faq`,
- token API read-only bila diperlukan melalui `STRAPI_API_TOKEN`.

Normalisasi data dilakukan di [`../lib/content.ts`](../lib/content.ts).

## Catatan Operasional

- Untuk repo open source, jangan commit file `.env`.
- Jika ingin membuka endpoint ke frontend secara aman, lebih baik gunakan API token read-only daripada token admin.
- Bila Anda menambah field baru, perbarui juga dokumentasi content model dan mapping UI.
- Jangan memindahkan keputusan styling ke CMS.

## Dokumentasi Terkait

- [`../README.md`](../README.md)
- [`../docs/local-development.md`](../docs/local-development.md)
- [`../docs/strapi-content-model.md`](../docs/strapi-content-model.md)
- [`../docs/deploy.md`](../docs/deploy.md)
- [`../SECURITY.md`](../SECURITY.md)

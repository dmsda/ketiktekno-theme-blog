# Local Development

Dokumen ini menjelaskan beberapa cara menjalankan KetikTekno di mesin lokal, mulai dari mode frontend-only sampai full stack dengan Strapi.

## Mode Pengembangan yang Tersedia

### 1. Frontend-only

Gunakan mode ini bila Anda ingin:

- mengerjakan UI,
- memperbaiki layout atau styling,
- mengubah route frontend,
- atau menulis dokumentasi.

Frontend tetap bisa berjalan karena ada fallback data lokal di [`lib/data.ts`](../lib/data.ts).

### 2. Full stack dengan Strapi

Gunakan mode ini bila Anda ingin:

- mengubah content model,
- menguji fetch terhadap Strapi,
- memeriksa populate relation,
- atau memverifikasi alur publikasi konten nyata.

## Prasyarat

- Node.js 20.x atau lebih baru
- npm 10.x atau lebih baru
- MySQL hanya bila Anda ingin meniru environment production

## Install Dependensi

Dari root repo:

```bash
npm install
cd cms && npm install
```

## Setup Environment Frontend

Buat file `.env` di root:

```bash
cp .env.example .env
```

Nilai minimal yang umum dipakai saat lokal:

```env
NEXT_PUBLIC_SITE_URL=http://localhost:3000
STRAPI_URL=http://127.0.0.1:1337
STRAPI_API_TOKEN=
CMS_REVALIDATE_SECONDS=300
```

## Mode A: Menjalankan Frontend Saja

```bash
npm run dev
```

Apa yang terjadi bila Strapi tidak aktif:

- request ke Strapi akan gagal dengan aman,
- content layer akan fallback ke data lokal,
- halaman tetap dapat dirender untuk keperluan pengembangan.

Mode ini sangat cepat untuk onboarding contributor baru.

## Mode B: Menjalankan Full Stack dengan SQLite Lokal

Cara termudah menjalankan Strapi lokal adalah membiarkan konfigurasi database default jatuh ke SQLite. Untuk itu, buat `cms/.env` dengan secret minimum dan tanpa `DATABASE_CLIENT=mysql`.

Contoh minimal:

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

Kemudian jalankan:

```bash
cd cms
npm run develop
```

Saat pertama kali membuka `http://localhost:1337/admin`, Strapi akan meminta Anda membuat akun admin.

## Mode C: Menjalankan Full Stack dengan MySQL

Gunakan mode ini bila Anda ingin meniru konfigurasi production dengan lebih dekat.

1. Salin file contoh:

```bash
cp cms/.env.example cms/.env
```

2. Isi nilai database:

```env
DATABASE_CLIENT=mysql
DATABASE_HOST=localhost
DATABASE_PORT=3306
DATABASE_NAME=ketiktekno
DATABASE_USERNAME=ketiktekno
DATABASE_PASSWORD=your_password
DATABASE_SSL=false
```

3. Jalankan Strapi:

```bash
cd cms
npm run develop
```

## Menyalakan Frontend Bersamaan dengan Strapi

Terminal 1:

```bash
cd cms
npm run develop
```

Terminal 2:

```bash
npm run dev
```

Frontend membaca `STRAPI_URL` dari `.env` root. Pastikan nilainya sesuai dengan host/port tempat Strapi berjalan.

## Membuat API Token Strapi

Frontend mendukung token read-only melalui `STRAPI_API_TOKEN`, tetapi token ini opsional jika endpoint dibuka untuk publik.

Langkah umum:

1. Buka Strapi admin.
2. Masuk ke `Settings -> API Tokens`.
3. Buat token baru bertipe read-only.
4. Beri akses `find` dan `findOne` untuk content type yang dibutuhkan.
5. Simpan token di `.env` root sebagai `STRAPI_API_TOKEN`.

## Endpoint dan Populate yang Dipakai Frontend

Frontend memerlukan relasi dan media tertentu saat mengambil artikel. Query populate yang dipakai saat ini:

```txt
populate[featuredImage]=*
populate[ogImage]=*
populate[category]=*
populate[author][populate][0]=avatar
populate[author][populate][1]=socialLinks
populate[faq]=*
```

Detail content model tersedia di [`docs/strapi-content-model.md`](strapi-content-model.md).

## Workflow yang Disarankan

### Bila Anda mengerjakan frontend

1. Jalankan frontend-only terlebih dahulu.
2. Gunakan fallback data untuk mempercepat iterasi.
3. Setelah UI stabil, nyalakan Strapi untuk smoke test integrasi.

### Bila Anda mengerjakan CMS

1. Jalankan Strapi lokal.
2. Verifikasi schema, relation, dan data admin panel.
3. Nyalakan frontend untuk memastikan normalisasi data tidak rusak.

### Bila Anda mengubah keduanya

1. Mulai dari schema/content layer.
2. Verifikasi fetch di frontend.
3. Perbarui dokumentasi bila field, env, atau workflow berubah.

## Verifikasi Lokal

Frontend:

```bash
npm run lint
```

Jika perlu build production:

```bash
npm run build
```

CMS:

```bash
cd cms
npm run build
```

## Troubleshooting

### Frontend tampil, tetapi konten selalu data lokal

Periksa:

- apakah Strapi benar-benar berjalan,
- apakah `STRAPI_URL` benar,
- apakah endpoint mengembalikan `200`,
- dan apakah token API valid bila endpoint tidak public.

### Gambar dari Strapi tidak tampil

Periksa:

- host asset Strapi sesuai dengan `STRAPI_URL` atau `NEXT_PUBLIC_STRAPI_URL`,
- dan pola image remote di [`next.config.ts`](../next.config.ts).

### Strapi gagal start karena database

Periksa:

- apakah Anda sengaja memakai MySQL,
- apakah `DATABASE_CLIENT=mysql` terisi,
- atau apakah Anda sebetulnya ingin mode SQLite lokal yang lebih sederhana.

### Metadata atau JSON-LD merujuk asset yang hilang

Saat ini helper organisasi mengacu pada `/logo.png`. Tambahkan aset itu ke [`public/`](../public/) sebelum pengujian production.

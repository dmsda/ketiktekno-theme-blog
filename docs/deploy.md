# Panduan Deployment KetikTekno (cPanel / Shared Hosting)

## Prasyarat

- Node.js ≥ 20.x
- MySQL database (dibuat via cPanel)
- Akses FTP atau File Manager cPanel

---

## 1. Setup Database MySQL di cPanel

1. Login ke **cPanel** → **MySQL Databases**
2. Buat database baru: `ketiktekno_cms`
3. Buat user baru: `ketiktekno_user` dengan password kuat
4. Assign user ke database → **ALL PRIVILEGES**
5. Catat credentials:
   - Host: `localhost`
   - Port: `3306`
   - Database: `ketiktekno_cms` (biasanya prefix: `cpaneluser_ketiktekno_cms`)
   - Username: `ketiktekno_user` (biasanya prefix: `cpaneluser_ketiktekno_user`)
   - Password: sesuai yang dibuat

---

## 2. Deploy Strapi CMS

### Build di Komputer Lokal (WAJIB)

> ⚠️ **JANGAN pernah menjalankan `npm run build` di server 1GB RAM.**

```bash
# Di komputer lokal
cd cms

# Masukkan credentials MySQL lokal atau production di .env
# Pastikan DATABASE_CLIENT=mysql

# Build
npm run build
```

### Upload ke Server

Upload file berikut via FTP/File Manager ke folder `cms/` di hosting:

```
cms/
├── config/
├── dist/            ← hasil build
├── node_modules/    ← upload juga (atau `npm install --production` di server)
├── public/
├── src/
├── .env             ← isi credentials MySQL cPanel
├── package.json
├── tsconfig.json
```

### Jalankan di Server

Gunakan **Node.js Selector** di cPanel:

1. cPanel → **Setup Node.js App**
2. Node.js version: `20.x`
3. Application root: `/path/to/cms`
4. Application startup file: `node_modules/@strapi/strapi/bin/strapi.js`
5. Environment: `production`
6. Klik **Create** dan aktifkan
7. Tambahkan env: `NODE_ENV=production`

Atau jika ada akses SSH:
```bash
cd cms
NODE_ENV=production npm run start
```

---

## 3. Deploy Next.js Frontend

### Build di Komputer Lokal

```bash
# Di komputer lokal
cd /path/to/KetikTekno

# Pastikan .env berisi STRAPI_URL yang benar
# Untuk production: STRAPI_URL=https://cms.ketiktekno.com (atau sesuaikan)

npm run build
```

### Upload ke Server

Upload file berikut:

```
KetikTekno/
├── .next/           ← hasil build
├── public/
├── node_modules/
├── package.json
├── next.config.ts
```

### Jalankan di Server

Gunakan **Node.js Selector** di cPanel:

1. Application startup file: `node_modules/next/dist/bin/next`
2. Tambahkan argument: `start`
3. Port: sesuaikan dengan yang tersedia

---

## 4. Buat API Token Strapi

1. Buka Strapi Admin: `http://your-domain:1337/admin`
2. Settings → API Tokens → Create new API token
3. Name: `nextjs-frontend`
4. Token type: **Read-only** (Custom jika butuh filter)
5. Permissions: centang **find** dan **findOne** untuk:
   - Article
   - Author
   - Category
6. Copy token → masukkan ke `.env` Next.js: `STRAPI_API_TOKEN=<token>`

---

## 5. Cloudflare (Disarankan)

1. Daftarkan domain di **Cloudflare** (gratis)
2. Aktifkan **Caching** untuk halaman statis
3. Aktifkan **SSL** mode Full
4. Aktifkan **Auto Minify** (JS, CSS, HTML)
5. Set **Page Rules** untuk cache homepage 1 jam

---

## Troubleshooting

| Masalah | Solusi |
|---------|--------|
| Strapi error "SQLITE_ERROR" | Pastikan `DATABASE_CLIENT=mysql` di `.env` |
| "ER_ACCESS_DENIED_ERROR" | Cek username/password MySQL di cPanel |
| Next.js "ECONNREFUSED" | Pastikan Strapi sudah berjalan dan `STRAPI_URL` benar |
| Build gagal "ENOMEM" | Build di komputer lokal, bukan di server |
| "Killed" saat npm install | Buat swap file: `fallocate -l 2G /swapfile` |

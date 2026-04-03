# KetikTekno Deployment Guide (cPanel / Shared Hosting)

## Requirements

- Node.js 20.x or newer
- A MySQL database created through cPanel
- FTP access or the cPanel File Manager

## 1. Set Up a MySQL Database in cPanel

1. Log in to **cPanel** -> **MySQL Databases**
2. Create a new database: `ketiktekno_cms`
3. Create a new user: `ketiktekno_user` with a strong password
4. Assign the user to the database -> **ALL PRIVILEGES**
5. Save the credentials:
   - Host: `localhost`
   - Port: `3306`
   - Database: `ketiktekno_cms` (often prefixed, for example `cpaneluser_ketiktekno_cms`)
   - Username: `ketiktekno_user` (often prefixed, for example `cpaneluser_ketiktekno_user`)
   - Password: the password you created

## 2. Deploy the Strapi CMS

### Build Locally First

Do not build on a 1 GB RAM shared server if you can avoid it.

```bash
cd cms

# Fill in your local or production DB credentials in .env
# Make sure DATABASE_CLIENT=mysql for a MySQL deployment

npm run build
```

### Upload to the Server

Upload the following to your hosting environment, for example under `cms/`:

```text
cms/
|-- config/
|-- dist/            # build output
|-- node_modules/    # or install production dependencies on the server
|-- public/
|-- src/
|-- .env             # production MySQL credentials
|-- package.json
`-- tsconfig.json
```

### Start on the Server

If your host provides **Node.js Selector** or an equivalent panel:

1. Open **Setup Node.js App**
2. Choose Node.js `20.x`
3. Set the application root to `/path/to/cms`
4. Use `node_modules/@strapi/strapi/bin/strapi.js` as the startup file
5. Set the environment to `production`
6. Create and enable the application
7. Add `NODE_ENV=production`

If SSH access is available:

```bash
cd cms
NODE_ENV=production npm run start
```

## 3. Deploy the Next.js Frontend

### Build Locally

```bash
cd /path/to/KetikTekno

# Make sure .env points to the correct production Strapi URL
# Example: STRAPI_URL=https://cms.ketiktekno.com

npm run build
```

### Upload to the Server

Upload the following:

```text
KetikTekno/
|-- .next/           # production build
|-- public/
|-- node_modules/
|-- package.json
`-- next.config.ts
```

### Start on the Server

With a Node.js hosting panel:

1. Use `node_modules/next/dist/bin/next` as the startup file
2. Pass `start` as the argument
3. Configure an available port according to your hosting provider

## 4. Create a Strapi API Token

1. Open the Strapi admin panel
2. Go to `Settings -> API Tokens -> Create new API token`
3. Name it something like `nextjs-frontend`
4. Choose **Read-only** or a custom read scope
5. Grant `find` and `findOne` to:
   - Article
   - Author
   - Category
6. Copy the token and add it to the frontend `.env` as:

```env
STRAPI_API_TOKEN=<token>
```

## 5. Cloudflare Recommendation

If you use Cloudflare in front of the site, consider:

1. Adding the domain to Cloudflare
2. Enabling SSL with **Full** mode
3. Enabling minification for HTML, CSS, and JS
4. Configuring sensible caching for static pages and assets

## Troubleshooting

| Problem | Fix |
| --- | --- |
| Strapi throws `SQLITE_ERROR` | Make sure `DATABASE_CLIENT=mysql` is set in `.env` |
| `ER_ACCESS_DENIED_ERROR` | Recheck your MySQL username and password |
| Next.js shows `ECONNREFUSED` | Make sure Strapi is running and `STRAPI_URL` is correct |
| Build fails with `ENOMEM` | Build locally instead of on the shared server |
| `npm install` gets killed | Ask your host about memory limits or swap options |

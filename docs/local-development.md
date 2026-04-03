# Local Development

This document explains the main ways to run KetikTekno locally, from frontend-only mode to the full stack with Strapi.

## Available Development Modes

### 1. Frontend-only

Use this mode if you want to:

- work on the UI,
- adjust layout or styling,
- change frontend routes,
- or improve documentation.

The frontend can still run because it falls back to the local dataset in [`lib/data.ts`](../lib/data.ts).

### 2. Full stack with Strapi

Use this mode if you want to:

- change the content model,
- test real Strapi fetch behavior,
- verify relation population,
- or validate real editorial publishing flows.

## Requirements

- Node.js 20.x or newer
- npm 10.x or newer
- MySQL only if you want to mirror a production-like database setup

## Install Dependencies

From the repository root:

```bash
npm install
cd cms && npm install
```

## Set Up Frontend Environment Variables

Create a root `.env` file:

```bash
cp .env.example .env
```

A common local setup:

```env
NEXT_PUBLIC_SITE_URL=http://localhost:3000
STRAPI_URL=http://127.0.0.1:1337
STRAPI_API_TOKEN=
CMS_REVALIDATE_SECONDS=300
```

## Mode A: Run the Frontend Only

```bash
npm run dev
```

What happens if Strapi is not running:

- Strapi requests fail safely,
- the content layer falls back to local data,
- and pages still render for development work.

This is the fastest onboarding path for new contributors.

## Mode B: Run the Full Stack with Local SQLite

The easiest way to run Strapi locally is to let the default database configuration fall back to SQLite. To do that, create `cms/.env` with the required secrets but without `DATABASE_CLIENT=mysql`.

Minimal example:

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

Then run:

```bash
cd cms
npm run develop
```

When you first open `http://localhost:1337/admin`, Strapi will prompt you to create an admin account.

## Mode C: Run the Full Stack with MySQL

Use this mode if you want a setup closer to production.

1. Copy the example file:

```bash
cp cms/.env.example cms/.env
```

2. Fill in the database values:

```env
DATABASE_CLIENT=mysql
DATABASE_HOST=localhost
DATABASE_PORT=3306
DATABASE_NAME=ketiktekno
DATABASE_USERNAME=ketiktekno
DATABASE_PASSWORD=your_password
DATABASE_SSL=false
```

3. Start Strapi:

```bash
cd cms
npm run develop
```

## Run Frontend and Strapi Together

Terminal 1:

```bash
cd cms
npm run develop
```

Terminal 2:

```bash
npm run dev
```

The frontend reads `STRAPI_URL` from the root `.env` file, so make sure it matches the host and port where Strapi is running.

## Create a Strapi API Token

The frontend supports a read-only token through `STRAPI_API_TOKEN`, but the token is optional if your endpoints are public.

General steps:

1. Open the Strapi admin panel.
2. Go to `Settings -> API Tokens`.
3. Create a new token with read-only access.
4. Grant `find` and `findOne` to the required content types.
5. Save the token in the root `.env` as `STRAPI_API_TOKEN`.

## Endpoints and Populate Rules Used by the Frontend

The frontend expects specific relations and media fields when fetching articles. Current populate rules:

```txt
populate[featuredImage]=*
populate[ogImage]=*
populate[category]=*
populate[author][populate][0]=avatar
populate[author][populate][1]=socialLinks
populate[faq]=*
```

See [`docs/strapi-content-model.md`](strapi-content-model.md) for the full content-model reference.

## Recommended Workflow

### If you are working on the frontend

1. Start with frontend-only mode.
2. Use fallback data to iterate quickly.
3. Once the UI is stable, start Strapi for a basic integration smoke test.

### If you are working on the CMS

1. Run Strapi locally.
2. Verify schema, relations, and admin data.
3. Start the frontend to confirm content normalization still works.

### If you are changing both

1. Start from the schema or content layer.
2. verify fetch behavior in the frontend.
3. Update the docs if fields, environment variables, or workflows changed.

## Local Verification

Frontend:

```bash
npm run lint
```

If you want to verify a production build:

```bash
npm run build
```

CMS:

```bash
cd cms
npm run build
```

## Troubleshooting

### The frontend works, but it always shows local fallback content

Check:

- whether Strapi is actually running,
- whether `STRAPI_URL` is correct,
- whether the endpoint returns `200`,
- and whether the API token is valid if the endpoint is protected.

### Images from Strapi are not rendering

Check:

- whether the Strapi asset host matches `STRAPI_URL` or `NEXT_PUBLIC_STRAPI_URL`,
- and whether the image remote patterns in [`next.config.ts`](../next.config.ts) allow it.

### Strapi fails to start because of the database

Check:

- whether you intentionally enabled MySQL,
- whether `DATABASE_CLIENT=mysql` is set,
- or whether you actually wanted the simpler local SQLite fallback.

### Metadata or JSON-LD references a missing asset

The organization helper currently references `/logo.png`. Add that asset to [`public/`](../public/) before production deployment.

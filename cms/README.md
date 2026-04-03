# KetikTekno CMS

This folder contains the Strapi application that powers KetikTekno's content backend. The CMS supplies articles, authors, categories, FAQ entries, and SEO metadata to the Next.js frontend in the root repository.

## The CMS Role in the System

This Strapi app is responsible for:

- managing editorial content types,
- serving content through a REST API,
- storing author and category relationships,
- managing media assets,
- supporting EEAT-related author data,
- and providing FAQ and metadata fields used for structured data.

The frontend that consumes this CMS lives at the repository root. See [`../README.md`](../README.md) for the full project overview.

## Content Types

The CMS currently defines these core models:

- `article`
- `author`
- `category`
- `shared.faq-item`
- `shared.social-link`

Field-by-field documentation is available in [`../docs/strapi-content-model.md`](../docs/strapi-content-model.md).

## Requirements

- Node.js 20.x or newer
- npm 10.x or newer

## Install

```bash
npm install
```

## Running Locally

### Quick option: local SQLite

Create a minimal `.env` file without `DATABASE_CLIENT=mysql` so the default configuration falls back to SQLite:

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
npm run develop
```

### Production-like option: MySQL

Start from the example file:

```bash
cp .env.example .env
```

Fill in your MySQL values and Strapi secrets, then run:

```bash
npm run develop
```

## Available Scripts

| Script | Purpose |
| --- | --- |
| `npm run develop` | Start Strapi with auto reload |
| `npm run build` | Build the Strapi admin panel |
| `npm run start` | Start Strapi in production mode |
| `npm run console` | Open the Strapi console |
| `npm run strapi` | Run the Strapi CLI |
| `npm run upgrade:dry` | Dry-run a Strapi upgrade |
| `npm run upgrade` | Upgrade Strapi |

## Important Configuration Files

- [`config/database.ts`](config/database.ts) database connection configuration
- [`config/middlewares.ts`](config/middlewares.ts) security middleware and CORS
- [`config/api.ts`](config/api.ts) REST API limits
- [`src/api/article/content-types/article/schema.json`](src/api/article/content-types/article/schema.json) article schema
- [`src/api/author/content-types/author/schema.json`](src/api/author/content-types/author/schema.json) author schema
- [`src/api/category/content-types/category/schema.json`](src/api/category/content-types/category/schema.json) category schema

## Frontend Integration

The Next.js frontend uses:

- the `articles`, `authors`, and `categories` endpoints,
- populated relations for `featuredImage`, `ogImage`, `author.avatar`, `author.socialLinks`, and `faq`,
- and an optional read-only API token exposed through `STRAPI_API_TOKEN`.

Data normalization happens in [`../lib/content.ts`](../lib/content.ts).

## Operational Notes

- Do not commit `.env` files in an open-source workflow.
- If the frontend needs protected access, prefer a narrow read-only API token instead of an admin credential.
- If you add a new field, also update the content-model documentation and UI mapping notes.
- Do not move styling decisions into the CMS.

## Related Documentation

- [`../README.md`](../README.md)
- [`../docs/local-development.md`](../docs/local-development.md)
- [`../docs/strapi-content-model.md`](../docs/strapi-content-model.md)
- [`../docs/deploy.md`](../docs/deploy.md)
- [`../SECURITY.md`](../SECURITY.md)

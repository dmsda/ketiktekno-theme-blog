# KetikTekno

KetikTekno is an Indonesian technology media starter built as a headless publishing stack: the public-facing site runs on Next.js App Router, while content management runs on Strapi CMS. The project is designed for modern editorial workflows: fast publishing, maintainable structure, strong SEO foundations, and a graceful fallback when the CMS is unavailable.

## Overview

- The public frontend uses Next.js 16, React 19, TypeScript, and Tailwind CSS 4.
- The CMS uses Strapi 5 with content models for articles, authors, categories, FAQ items, and social links.
- Articles are fetched from Strapi when available, then automatically fall back to the local dataset in [`lib/data.ts`](lib/data.ts) when the CMS is not configured or cannot be reached.
- Metadata, JSON-LD, sitemap, and robots handling are already included for technical SEO and AI-first discovery.
- The editorial UI includes a newsroom-style homepage, article pages, category archives, author pages, tag archives, quick search, dark mode, and a newsletter component.

## Key Features

- Editorial homepage with a breaking ticker, featured story, top stories, latest news feed, pagination, and prioritized category sections.
- Article detail pages with hero images, AI summary, auto-generated table of contents from H2/H3 headings, FAQ blocks, author byline, related articles, and structured data.
- Dynamic archive pages for categories, authors, and tags.
- Client-side search overlay powered by a normalized search index.
- Dark mode based on persisted user preference.
- SEO integration with `Organization`, `NewsArticle`, `Person`, `BreadcrumbList`, and `FAQPage` JSON-LD.
- Built-in App Router routes for sitemap and robots.
- ISR/revalidation for CMS fetches controlled through environment variables.

## Architecture Summary

This repository contains two applications:

1. The public frontend at the repository root.
2. The Strapi CMS in [`cms/`](cms/).

Data flow:

1. Editors create or update content in Strapi.
2. The Next.js frontend fetches data from the Strapi REST API using predefined `populate` rules.
3. If the CMS request fails or `STRAPI_URL` is invalid, the frontend falls back to the local dataset in [`lib/data.ts`](lib/data.ts).
4. Normalized content is then used to render the UI, metadata, sitemap, and JSON-LD.

For a more detailed breakdown, see [`docs/architecture.md`](docs/architecture.md).

## Tech Stack

| Layer | Technology |
| --- | --- |
| Frontend | Next.js 16.2.1, React 19.2.4, TypeScript 5, Tailwind CSS 4 |
| CMS | Strapi 5.40.0, TypeScript 5 |
| CMS Database | SQLite for lightweight local development, MySQL for production-like environments |
| UI Helpers | `lucide-react`, `next-themes`, `@tailwindcss/typography` |
| Tooling | ESLint 9, npm, package-lock |

## Folder Structure

```text
.
|-- app/                    # Next.js App Router routes
|-- components/             # Layout, SEO, and UI components
|-- lib/                    # Brand config, SEO helpers, content layer, fallback data
|-- public/                 # Frontend static assets
|-- docs/                   # Project documentation
|-- cms/                    # Strapi CMS application
|   |-- config/             # Server, database, middleware, and API configuration
|   |-- src/api/            # Content types for articles, authors, categories
|   |-- src/components/     # Strapi components for FAQ and social links
|   |-- public/             # CMS public assets
|   `-- types/              # Generated Strapi types
|-- package.json            # Frontend scripts and dependencies
`-- next.config.ts          # Next.js configuration
```

## Available Routes

- `/` editorial homepage
- `/[slug]` article detail page
- `/category/[slug]` category archive
- `/author/[slug]` author profile and archive
- `/tag/[slug]` keyword/tag archive
- `/about` brand overview
- `/manifesto` editorial manifesto
- `/contact` editorial contact page
- `/careers` careers information
- `/privacy` privacy policy placeholder
- `/terms` terms placeholder
- `/robots.txt` robots route
- `/sitemap.xml` sitemap route

## Current Implementation Status

Several parts of the project are ready for open-source collaboration, but maintainers should be aware of a few unfinished areas:

- The newsletter form is currently a UI stub and is not connected to any email provider.
- The `privacy` and `terms` pages are still placeholders and do not contain final legal content.
- Organization structured data references `/logo.png`, but that asset does not yet exist in [`public/`](public/).
- The repository still does not include a license file. Choose and add an open-source license before wider distribution.

An open-source publishing checklist is available at [`docs/open-source-release-checklist.md`](docs/open-source-release-checklist.md).

## Requirements

- Node.js 20.x or newer
- npm 10.x or newer
- MySQL is only needed if you want to run Strapi in a production-like setup

## Quick Start

### 1. Install dependencies

```bash
npm install
cd cms && npm install
```

### 2. Set up frontend environment variables

```bash
cp .env.example .env
```

Default frontend environment:

```env
NEXT_PUBLIC_SITE_URL=https://ketiktekno.com
STRAPI_URL=http://127.0.0.1:1337
STRAPI_API_TOKEN=
CMS_REVALIDATE_SECONDS=300
```

### 3. Run the frontend only

This mode is ideal for contributors working on UI, routing, or documentation without starting the CMS. If Strapi is not running, the frontend will automatically use the local fallback dataset.

```bash
npm run dev
```

The frontend will be available at `http://localhost:3000`.

### 4. Run the full stack

In the first terminal:

```bash
cd cms
npm run develop
```

In the second terminal:

```bash
npm run dev
```

Strapi will be available at `http://localhost:1337`, and the frontend at `http://localhost:3000`.

For a more detailed setup guide, see [`docs/local-development.md`](docs/local-development.md).

## Environment Configuration

### Frontend

| Variable | Required | Description |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Yes | Canonical public website URL. Used for metadata, sitemap, and structured data. |
| `STRAPI_URL` | Recommended | Base URL of the Strapi instance for server-side fetching. |
| `NEXT_PUBLIC_STRAPI_URL` | Optional | Public alternative host for Strapi assets. |
| `STRAPI_API_TOKEN` | Optional | Read-only Strapi API token when endpoints are not public. |
| `CMS_REVALIDATE_SECONDS` | Optional | ISR/revalidation interval for content fetches. Defaults to `300`. |

### CMS

| Variable | Required | Description |
| --- | --- | --- |
| `HOST` | Yes | Strapi host. Common default: `0.0.0.0`. |
| `PORT` | Yes | Strapi port. Default: `1337`. |
| `APP_KEYS` | Yes | Strapi application secrets. |
| `API_TOKEN_SALT` | Yes | Salt used for API tokens. |
| `ADMIN_JWT_SECRET` | Yes | Admin authentication secret. |
| `TRANSFER_TOKEN_SALT` | Yes | Transfer token salt. |
| `JWT_SECRET` | Yes | JWT secret for Strapi. |
| `ENCRYPTION_KEY` | Yes | Internal encryption key. |
| `DATABASE_CLIENT` | Optional | If set to `mysql`, Strapi uses MySQL. If omitted, the configuration falls back to local SQLite. |
| `DATABASE_HOST` | For MySQL | MySQL database host. |
| `DATABASE_PORT` | For MySQL | MySQL database port. |
| `DATABASE_NAME` | For MySQL | MySQL database name. |
| `DATABASE_USERNAME` | For MySQL | MySQL database user. |
| `DATABASE_PASSWORD` | For MySQL | MySQL database password. |
| `DATABASE_SSL` | Optional | Enables SSL for the database connection when needed. |
| `DATABASE_POOL_MIN` | Optional | Minimum DB connection pool size. |
| `DATABASE_POOL_MAX` | Optional | Maximum DB connection pool size. |

An example production-like CMS env file is available at [`cms/.env.example`](cms/.env.example).

## Available Scripts

### Frontend

| Script | Purpose |
| --- | --- |
| `npm run dev` | Start the frontend in development mode |
| `npm run build` | Create a production frontend build |
| `npm run start` | Run the production build |
| `npm run lint` | Run ESLint |

### CMS

| Script | Purpose |
| --- | --- |
| `npm run develop` | Start Strapi with auto reload |
| `npm run build` | Build the Strapi admin panel |
| `npm run start` | Run Strapi in production mode |
| `npm run console` | Open the Strapi console |
| `npm run upgrade:dry` | Dry-run a Strapi upgrade |
| `npm run upgrade` | Upgrade Strapi to the latest version |

## How the Content Layer Works

All frontend content integration lives in [`lib/content.ts`](lib/content.ts). This file is responsible for:

- building Strapi REST queries,
- normalizing relations and media assets,
- calculating `readingTimeMinutes`,
- extracting `headings` from article HTML,
- building a lightweight search index,
- assembling homepage payloads,
- and generating JSON-LD payloads for SEO.

The local fallback dataset lives in [`lib/data.ts`](lib/data.ts). This fallback mechanism allows the frontend to remain usable when:

- Strapi is not running,
- no API token is available,
- CMS requests fail,
- or contributors only want to work on the UI without starting the backend.

## CMS Content Models

Strapi currently defines the following core models:

- `article`
- `author`
- `category`
- `shared.faq-item`
- `shared.social-link`

Detailed field definitions and UI mapping are documented in [`docs/strapi-content-model.md`](docs/strapi-content-model.md).

## SEO and Discovery

The frontend already includes strong discovery foundations:

- page-level metadata with canonical URLs,
- `Organization` JSON-LD in the root layout,
- `NewsArticle`, `Person`, `BreadcrumbList`, and `FAQPage` on article pages,
- `robots.ts`,
- `sitemap.ts`,
- category, author, and tag metadata,
- and AI summary blocks that can support snippets and quick-answer experiences.

## Additional Documentation

- [`docs/architecture.md`](docs/architecture.md) architecture and data-flow overview
- [`docs/local-development.md`](docs/local-development.md) local setup for frontend-only and full-stack development
- [`docs/deploy.md`](docs/deploy.md) deployment notes
- [`docs/strapi-content-model.md`](docs/strapi-content-model.md) CMS content model definition
- [`docs/brand-identity.md`](docs/brand-identity.md) brand positioning and identity
- [`docs/audit-checklist.md`](docs/audit-checklist.md) technical readiness audit
- [`docs/open-source-release-checklist.md`](docs/open-source-release-checklist.md) pre-release open-source checklist

## Contributing

Contribution guidelines are available in [`CONTRIBUTING.md`](CONTRIBUTING.md). A few important notes:

- use `npm`, not a mix of multiple package managers,
- do not commit secrets, local cache, or build artifacts,
- if you change Next.js internals or App Router patterns, read the relevant guide in `node_modules/next/dist/docs/` first,
- and update the documentation whenever architecture, scripts, environment variables, or workflows change.

## Code of Conduct

This repository follows the guidelines in [`CODE_OF_CONDUCT.md`](CODE_OF_CONDUCT.md).

## Security

Security reporting and responsible disclosure guidelines are available in [`SECURITY.md`](SECURITY.md).

## License

No license has been selected yet. Before promoting the repository as public open source, maintainers should add an appropriate `LICENSE` file.

# KetikTekno Architecture

This document explains how the Next.js frontend, the content layer, and the Strapi CMS work together inside the KetikTekno repository.

## Overview

KetikTekno uses a headless architecture:

- the public frontend handles UI rendering, routing, metadata, and SEO,
- Strapi handles authoring, content modeling, and content delivery through the REST API,
- and a local fallback dataset keeps the frontend usable when the CMS is unavailable.

## System Diagram

```mermaid
flowchart LR
  Editors["Editors / Maintainers"] -->|Create and update content| Strapi["Strapi CMS"]
  Strapi -->|REST API + media| Next["Next.js Frontend"]
  Legacy["Fallback data: lib/data.ts"] --> Next
  Next -->|SSR / ISR / metadata| Readers["Readers"]
  Next -->|sitemap, robots, JSON-LD| Search["Search Engines / AI Discovery"]
```

## Main Components

### 1. Next.js Frontend

The frontend lives at the repository root and uses the App Router. Its main responsibilities are:

- rendering the homepage, article pages, archive pages, and static pages,
- fetching data from Strapi through helpers in [`lib/content.ts`](../lib/content.ts),
- generating page metadata through [`lib/seo.ts`](../lib/seo.ts),
- and assembling structured data for search and AI discovery.

Important routes:

- [`app/page.tsx`](../app/page.tsx)
- [`app/[slug]/page.tsx`](../app/[slug]/page.tsx)
- [`app/category/[slug]/page.tsx`](../app/category/[slug]/page.tsx)
- [`app/author/[slug]/page.tsx`](../app/author/[slug]/page.tsx)
- [`app/tag/[slug]/page.tsx`](../app/tag/[slug]/page.tsx)
- [`app/robots.ts`](../app/robots.ts)
- [`app/sitemap.ts`](../app/sitemap.ts)

### 2. Content Layer

The content layer acts as the adapter between the frontend and content sources. It lives in [`lib/content.ts`](../lib/content.ts).

Its responsibilities include:

- building Strapi query strings,
- fetching content with revalidation,
- normalizing entities and relations,
- generating fallback images, authors, categories, and excerpts,
- extracting heading anchors from rich-text HTML,
- calculating reading time,
- building a lightweight search index,
- and generating JSON-LD objects for article pages.

### 3. Strapi CMS

The CMS lives in [`cms/`](../cms/). It handles:

- the `article`, `author`, and `category` content types,
- the `faq-item` and `social-link` components,
- database configuration,
- security middleware and CORS,
- and the editorial admin panel.

Schema files:

- [`cms/src/api/article/content-types/article/schema.json`](../cms/src/api/article/content-types/article/schema.json)
- [`cms/src/api/author/content-types/author/schema.json`](../cms/src/api/author/content-types/author/schema.json)
- [`cms/src/api/category/content-types/category/schema.json`](../cms/src/api/category/content-types/category/schema.json)

## Data Flow

### Normal flow

1. Editors publish content in Strapi.
2. The frontend calls Strapi REST endpoints such as `articles`, `authors`, and `categories`.
3. Responses are normalized into `CmsArticle`, `CmsAuthor`, and `CmsCategory`.
4. Next.js pages use that normalized data to render the UI and metadata.

### Fallback flow

1. If `STRAPI_URL` is not available or a Strapi request fails, the fetch helper returns `null`.
2. The frontend then falls back to [`lib/data.ts`](../lib/data.ts).
3. Pages can still render for UI development, demos, or partial local setups.

This means:

- frontend contributors do not have to run Strapi to get started,
- but CMS-integrated changes should still be tested against a real Strapi instance before merging.

## Caching and Revalidation

Strapi requests use `fetch` with `revalidate`, driven by `CMS_REVALIDATE_SECONDS`. The default is 300 seconds.

In addition:

- many content helpers are wrapped with `cache()` to reduce repeated work,
- article, category, author, and tag routes export `revalidate = 300`,
- and the sitemap is generated from the same content layer payloads.

## Search and Navigation

Primary navigation is assembled in [`components/layout/Navbar.tsx`](../components/layout/Navbar.tsx). The component receives:

- the category list for desktop and mobile navigation,
- a small search index for the client-side search overlay.

Current search behavior:

- it is not a full-text external engine,
- it uses simple string matching,
- it only returns up to 4 results,
- and it activates after the user types at least 3 characters.

## SEO and Structured Data

SEO is treated as part of the architecture, not as an afterthought.

Current implementation includes:

- root, article, category, author, and tag metadata,
- `Organization` JSON-LD in the root layout,
- `NewsArticle`, `Person`, `BreadcrumbList`, and `FAQPage` on article pages,
- `robots.ts`,
- `sitemap.ts`,
- and AI summary fields that support snippets and quick-answer experiences.

Important note:

- structured-data helpers currently reference `/logo.png`,
- but that asset does not exist in [`public/`](../public/),
- so maintainers should add it before a polished public release.

## Content System Design Rules

Several architecture decisions are intentional:

- the CMS stores content, not styling,
- the frontend retains full control over presentation,
- CMS fields should only be added when they have a clear UI, SEO, or editorial purpose,
- author, category, and tag routes should remain stable through slugs.

See [`docs/strapi-content-model.md`](strapi-content-model.md) for the detailed content-model rules.

## Areas That Are Still Stubbed or Incomplete

- The newsletter form is still a stub and currently only shows an alert.
- The `privacy` and `terms` pages are still placeholders.
- There is not yet a comprehensive automated test suite.
- No open-source license has been selected yet.

These gaps do not block development, but they should be addressed before broader public promotion or production use.

# Strapi Content Model for KetikTekno

This document defines the Strapi content structure for KetikTekno. The CMS is meant to serve the design system and the frontend UI, not the other way around. Fields should only be added when they have a clear UI, SEO, or editorial purpose.

## Principles

- The UI consumes structured data from the CMS, but all styling remains inside the Next.js components.
- Every article field should have an explicit rendering purpose: headline, metadata, body, AI summary, FAQ, EEAT, or structured data.
- `publishedAt` and `updatedAt` should use Strapi system fields. Do not create custom fields with the same meaning.
- The `article` collection type should keep `draftAndPublish` enabled so publishing workflow and `publishedAt` stay consistent.

## Collection Types

### `article`

Custom fields:

| Field | Type | Required | Purpose |
| --- | --- | --- | --- |
| `title` | string | yes | Main H1 and default page title |
| `slug` | uid | yes | Article URL at `/[slug]` |
| `excerpt` | text | yes | Subheadline, listing excerpt, fallback meta description |
| `content` | richtext | yes | Article body rendered into the prose system |
| `featuredImage` | media single image | yes | Hero image and article card thumbnail |
| `category` | relation many-to-one -> `category` | yes | Badge, category navigation, section metadata |
| `author` | relation many-to-one -> `author` | yes | Byline, EEAT, author schema |
| `metaTitle` | string | yes | SEO title and Open Graph title |
| `metaDescription` | text | yes | Meta description and Open Graph description |
| `keywords` | json array of string | no | Topical clustering and tag archive generation |
| `ogImage` | media single image | yes | Open Graph and social card image |
| `aiSummary` | text | yes | Direct answer block, GEO snippet, summary panel |
| `faq` | repeatable component `shared.faq-item` | yes | FAQ UI and FAQPage schema |

System fields:

| Field | Source | Purpose |
| --- | --- | --- |
| `publishedAt` | Strapi draft/publish | Article publication timestamp |
| `updatedAt` | Strapi core timestamps | Freshness label and `dateModified` schema |

Editorial rules:

- The first paragraph should answer the reader's primary intent quickly.
- The body should contain a clear H2/H3 structure.
- Include bullet points and internal links when relevant.
- Add at least one FAQ item for articles targeting zero-click, voice-search, or quick-answer discovery.

### `author`

| Field | Type | Required | Purpose |
| --- | --- | --- | --- |
| `name` | string | yes | Byline, author page, Person schema |
| `slug` | uid | recommended | Stable author URL at `/author/[slug]` |
| `bio` | text | yes | Author profile and EEAT |
| `avatar` | media single image | no | Author avatar |
| `expertise` | json array of string | yes | Expertise badges on author and article pages |
| `socialLinks` | repeatable component `shared.social-link` | no | Public profile links and `sameAs` schema |

### `category`

| Field | Type | Required | Purpose |
| --- | --- | --- | --- |
| `name` | string | yes | Category label |
| `slug` | uid | yes | Category URL at `/category/[slug]` |
| `description` | text | yes | Category intro and metadata description |

Recommended editorial categories:

- Gadget
- AI
- Tips & Trik
- Bisnis Digital
- Internet
- Keamanan
- Gaming

## Components

### `shared.faq-item`

| Field | Type | Required |
| --- | --- | --- |
| `question` | string | yes |
| `answer` | text | yes |

### `shared.social-link`

| Field | Type | Required |
| --- | --- | --- |
| `label` | string | yes |
| `url` | string | yes |

## Data-to-UI Mapping

| CMS Field | UI Target |
| --- | --- |
| `title` | H1 and headline blocks |
| `excerpt` | Subheadline and article cards |
| `content` | Main article prose body |
| `featuredImage` | Hero, cards, and list thumbnails |
| `category` | Badge, section link, category archive |
| `author` | Metadata row, author section, author archive |
| `aiSummary` | AI summary block |
| `faq` | FAQ list or accordion section |
| `metaTitle` + `metaDescription` | `generateMetadata()` |
| `ogImage` | Open Graph and Twitter cards |
| `publishedAt` + `updatedAt` | Visible date labels, freshness signals, structured data |

## SEO Mapping

- `metaTitle` -> `metadata.title`
- `metaDescription` -> `metadata.description`
- `ogImage` -> `openGraph.images` and `twitter.images`
- `aiSummary` -> summary block and AI-oriented snippet content
- `faq` -> FAQPage JSON-LD
- `author` -> Person JSON-LD
- `article` -> NewsArticle JSON-LD

## Required REST Populate Rules

The frontend currently expects the following populate rules for article fetches:

```txt
populate[featuredImage]=*
populate[ogImage]=*
populate[category]=*
populate[author][populate][0]=avatar
populate[author][populate][1]=socialLinks
populate[faq]=*
```

## Validation Checklist

- `title`, `slug`, `excerpt`, `content`, `featuredImage`, `category`, `author`, `metaTitle`, `metaDescription`, `ogImage`, and `aiSummary` must never be empty.
- `publishedAt` should only come from published articles.
- `updatedAt` should be displayed on the article page.
- Do not add styling fields such as colors, font sizes, border radius, or CSS classes to the CMS.

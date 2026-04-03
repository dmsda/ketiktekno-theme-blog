# Audit Checklist: KetikTekno Production Readiness

Audit date: March 25, 2026

## A. Database

| Item | Status | Notes |
|------|--------|---------|
| Database client: MySQL | Ready | `DATABASE_CLIENT=mysql` in `.env` |
| Driver installed | Ready | `mysql2` is already listed in `package.json` |
| Connection pool optimized | Ready | `min: 1, max: 3` for a 1 GB RAM environment |
| Credentials in `.env` | Needs input | Replace placeholder values with real hosting credentials |
| Database SSL | Optional | Enable if MySQL is hosted separately |

## B. Content Models

| Model | Fields | Relations | Status |
|-------|--------|--------|--------|
| Article | title, slug, excerpt, content, featuredImage, ogImage, metaTitle, metaDescription, keywords, aiSummary, faq | -> Author (manyToOne), -> Category (manyToOne) | Ready |
| Author | name, slug, bio, avatar, expertise, socialLinks | <- Articles (oneToMany) | Ready |
| Category | name, slug, description | <- Articles (oneToMany) | Ready |
| FAQ Item | question, answer | Component inside Article | Ready |
| Social Link | label, url | Component inside Author | Ready |

## C. API Endpoints

| Endpoint | Method | Status | Notes |
|----------|--------|--------|---------|
| `/api/articles` | GET | Ready | Includes populated relations |
| `/api/articles?filters[slug][$eq]=x` | GET | Ready | Single article fetch |
| `/api/categories` | GET | Ready | |
| `/api/authors` | GET | Ready | Includes avatar and socialLinks |
| Pagination | GET | Ready | `defaultLimit: 25, maxLimit: 100` |

## D. Security

| Item | Status | Notes |
|------|--------|---------|
| CORS configured | Ready | `localhost:3000`, `ketiktekno.com` |
| CSP headers | Ready | Defaults plus Strapi marketplace allowances |
| API token auth | Needs setup | Create a token in Strapi Admin -> Settings -> API Tokens |
| Public write access disabled | Ready | Strapi defaults are read-only unless configured otherwise |
| Admin password | User action required | Use a strong password during first setup |
| HTTPS / SSL | User action required | Enable through cPanel, reverse proxy, or Cloudflare |

## E. SEO

| Item | Status | Notes |
|------|--------|---------|
| `metaTitle` / `metaDescription` | Ready | Present in the Article schema |
| `aiSummary` | Ready | Useful for GEO and AI snippets |
| FAQ schema support | Ready | JSON-LD built through `buildFaqJsonLd()` |
| NewsArticle JSON-LD | Ready | Built through `buildArticleJsonLd()` |
| BreadcrumbList | Ready | Built through `buildBreadcrumbJsonLd()` |
| Organization schema | Ready | Built through `buildOrganizationJsonLd()` |
| OG Image | Ready | `ogImage` field on Article |
| Sitemap | Ready | `app/sitemap.ts` |
| Robots.txt | Ready | `app/robots.ts` |

## F. Performance (1 GB RAM)

| Item | Status | Notes |
|------|--------|---------|
| Limited connection pool | Ready | `min:1, max:3` |
| API pagination | Ready | Default limit: 25 |
| Selective populate | Ready | Only the required fields are fetched |
| Local build first | Required | Do not rely on production shared hosting to build everything |

## G. Next.js Integration

| Item | Status | Notes |
|------|--------|---------|
| Strapi fetch layer | Ready | `lib/content.ts` is already implemented |
| Legacy fallback data | Active | Used when Strapi is unreachable |
| Image optimization | Ready | `next.config.ts` includes remote patterns |
| Revalidation | Ready | ISR every 300 seconds through `CMS_REVALIDATE_SECONDS` |
| Error handling | Ready | `fetchStrapiJson` returns `null` on failure |

## Conclusion

| Area | Verdict |
|------|---------|
| Database | Ready with credential setup |
| Content Models | Ready |
| API | Ready |
| Security | Partially ready, still needs token setup and SSL |
| SEO | Ready |
| Performance | Ready |
| Deployment | Needs host-specific setup |

Overall verdict: **Ready**, with the remaining setup work focused on credentials, API token creation, and production infrastructure configuration.

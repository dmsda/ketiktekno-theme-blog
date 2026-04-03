# Audit Checklist — KetikTekno Production

Tanggal audit: 25 Maret 2026

---

## A. Database

| Item | Status | Catatan |
|------|--------|---------|
| Database client: MySQL | ✅ Ready | `DATABASE_CLIENT=mysql` di `.env` |
| Driver terinstal | ✅ Ready | `mysql2` sudah di `package.json` |
| Connection pool optimal | ✅ Ready | `min: 1, max: 3` untuk 1GB RAM |
| Credentials di `.env` | ⚠️ Perlu diisi | Ganti placeholder dengan data cPanel |
| SSL database | ℹ️ Optional | Aktifkan jika MySQL di server terpisah |

---

## B. Content Models

| Model | Fields | Relasi | Status |
|-------|--------|--------|--------|
| Article | title, slug, excerpt, content, featuredImage, ogImage, metaTitle, metaDescription, keywords, aiSummary, faq | → Author (manyToOne), → Category (manyToOne) | ✅ Ready |
| Author | name, slug, bio, avatar, expertise, socialLinks | ← Articles (oneToMany) | ✅ Ready |
| Category | name, slug, description | ← Articles (oneToMany) | ✅ Ready |
| FAQ Item | question, answer | Component di Article | ✅ Ready |
| Social Link | label, url | Component di Author | ✅ Ready |

---

## C. API Endpoints

| Endpoint | Method | Status | Catatan |
|----------|--------|--------|---------|
| `/api/articles` | GET | ✅ Ready | Dengan populate relations |
| `/api/articles?filters[slug][$eq]=x` | GET | ✅ Ready | Single article fetch |
| `/api/categories` | GET | ✅ Ready | |
| `/api/authors` | GET | ✅ Ready | Dengan populate avatar, socialLinks |
| Pagination | GET | ✅ Ready | `defaultLimit: 25, maxLimit: 100` |

---

## D. Security

| Item | Status | Catatan |
|------|--------|---------|
| CORS configured | ✅ Ready | `localhost:3000`, `ketiktekno.com` |
| CSP headers | ✅ Ready | Default + Strapi marketplace |
| API Token auth | ⚠️ Perlu dibuat | Buat di Strapi Admin → Settings → API Tokens |
| Public write disabled | ✅ Default | Strapi default: read-only via API |
| Admin password | ⚠️ User action | Gunakan password kuat saat registrasi pertama |
| HTTPS (SSL) | ⚠️ User action | Aktifkan via cPanel / Cloudflare |

---

## E. SEO

| Item | Status | Catatan |
|------|--------|---------|
| metaTitle / metaDescription | ✅ Ready | Di Article schema |
| aiSummary | ✅ Ready | Untuk GEO & AI snippets |
| FAQ (FAQPage schema) | ✅ Ready | JSON-LD di `buildFaqJsonLd()` |
| NewsArticle JSON-LD | ✅ Ready | Di `buildArticleJsonLd()` |
| BreadcrumbList | ✅ Ready | Di `buildBreadcrumbJsonLd()` |
| Organization schema | ✅ Ready | Di `buildOrganizationJsonLd()` |
| OG Image | ✅ Ready | Field `ogImage` di Article |
| Sitemap | ✅ Ready | `app/sitemap.ts` |
| Robots.txt | ✅ Ready | `app/robots.ts` |

---

## F. Performance (1GB RAM)

| Item | Status | Catatan |
|------|--------|---------|
| Connection pool terbatas | ✅ Ready | min:1, max:3 |
| Pagination API | ✅ Ready | Default limit: 25 |
| Selective populate | ✅ Ready | Hanya field yang dibutuhkan |
| Build di lokal | ℹ️ Wajib | JANGAN build di server |

---

## G. Next.js Integration

| Item | Status | Catatan |
|------|--------|---------|
| Strapi fetch layer | ✅ Ready | `lib/content.ts` lengkap |
| Fallback ke legacy data | ✅ Aktif | Jika Strapi unreachable, pakai `lib/data.ts` |
| Image optimization | ✅ Ready | `next.config.ts` remote patterns configured |
| Revalidation | ✅ Ready | ISR 300 detik (5 menit) via `CMS_REVALIDATE_SECONDS` |
| Error handling | ✅ Ready | `fetchStrapiJson` return null on error |

---

## Kesimpulan

| Area | Verdict |
|------|---------|
| **Database** | ✅ Ready (isi credentials) |
| **Content Models** | ✅ Ready |
| **API** | ✅ Ready |
| **Security** | ⚠️ Partial (buat API token + SSL) |
| **SEO** | ✅ Ready |
| **Performance** | ✅ Ready |
| **Deployment** | ⚠️ Perlu user action (setup cPanel) |

**Overall: READY** — Tinggal isi credentials MySQL dan buat API token, lalu deploy.

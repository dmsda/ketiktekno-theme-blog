# Strapi Content Model for KetikTekno

Dokumen ini mendefinisikan struktur konten Strapi agar tetap tunduk pada design system KetikTekno, bukan sebaliknya. Field hanya ditambahkan bila ada fungsi UI, SEO, atau editorial yang jelas.

## Prinsip

- UI mengambil data terstruktur dari CMS, tetapi seluruh styling tetap hidup di komponen Next.js.
- Semua field artikel harus punya tujuan render yang eksplisit: headline, metadata, body, summary AI, FAQ, EEAT, atau structured data.
- `publishedAt` dan `updatedAt` memakai field sistem Strapi. Jangan buat field custom baru dengan nama yang sama.
- Collection type `article` harus mengaktifkan `draftAndPublish` supaya workflow publikasi dan `publishedAt` konsisten.

## Collection Types

### `article`

Custom fields:

| Field | Type | Required | Tujuan |
| --- | --- | --- | --- |
| `title` | string | yes | H1 dan title utama metadata |
| `slug` | uid | yes | URL artikel `/[slug]` |
| `excerpt` | text | yes | subheadline, listing excerpt, fallback meta description |
| `content` | richtext | yes | body artikel, dirender ke prose system |
| `featuredImage` | media single image | yes | hero image dan kartu artikel |
| `category` | relation many-to-one -> `category` | yes | badge, navigasi kategori, section metadata |
| `author` | relation many-to-one -> `author` | yes | metadata section, EEAT, schema Person |
| `metaTitle` | string | yes | title SEO dan open graph title |
| `metaDescription` | text | yes | meta description dan OG description |
| `keywords` | json array of string | no | tag/topical clustering dan sitemap tag route |
| `ogImage` | media single image | yes | open graph dan social card |
| `aiSummary` | text | yes | jawaban langsung, GEO snippet, summary block |
| `faq` | repeatable component `shared.faq-item` | yes | FAQ UI dan FAQPage schema |

System fields:

| Field | Asal | Tujuan |
| --- | --- | --- |
| `publishedAt` | Strapi draft/publish | timestamp publikasi artikel |
| `updatedAt` | Strapi core timestamps | freshness label dan `dateModified` schema |

Editorial rules:

- Paragraf pertama harus menjawab intent utama pembaca.
- Body harus punya struktur H2/H3 yang jelas.
- Sertakan bullet points dan internal link saat relevan.
- FAQ minimal satu item untuk artikel yang mengincar zero-click / voice search.

### `author`

| Field | Type | Required | Tujuan |
| --- | --- | --- | --- |
| `name` | string | yes | byline, author page, schema Person |
| `slug` | uid | recommended | URL author stabil `/author/[slug]` |
| `bio` | text | yes | author profile dan EEAT |
| `avatar` | media single image | no | avatar author |
| `expertise` | json array of string | yes | badge expertise di author/article page |
| `socialLinks` | repeatable component `shared.social-link` | no | hubungan ke profil publik dan schema `sameAs` |

### `category`

| Field | Type | Required | Tujuan |
| --- | --- | --- | --- |
| `name` | string | yes | label kategori |
| `slug` | uid | yes | URL kategori `/category/[slug]` |
| `description` | text | yes | intro kategori dan metadata |

Rekomendasi kategori editorial final:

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

## Data to UI Mapping

| CMS Field | UI Target |
| --- | --- |
| `title` | H1 / headline blocks |
| `excerpt` | subheadline / article cards |
| `content` | prose body |
| `featuredImage` | hero, cards, list thumbnails |
| `category` | badge, section link, archive page |
| `author` | metadata row, author section, author archive |
| `aiSummary` | AI summary block |
| `faq` | FAQ accordion/cards |
| `metaTitle` + `metaDescription` | `generateMetadata()` |
| `ogImage` | Open Graph / Twitter card |
| `publishedAt` + `updatedAt` | tanggal tampil, freshness, schema |

## SEO Mapping

- `metaTitle` -> `metadata.title`
- `metaDescription` -> `metadata.description`
- `ogImage` -> `openGraph.images` + `twitter.images`
- `aiSummary` -> summary block dan source untuk AI-first snippet
- `faq` -> FAQPage JSON-LD
- `author` -> Person JSON-LD
- `article` -> NewsArticle JSON-LD

## REST Query Requirements

Frontend membutuhkan populate berikut untuk artikel:

```txt
populate[featuredImage]=*
populate[ogImage]=*
populate[category]=*
populate[author][populate][0]=avatar
populate[author][populate][1]=socialLinks
populate[faq]=*
```

## Validation Checklist

- `title`, `slug`, `excerpt`, `content`, `featuredImage`, `category`, `author`, `metaTitle`, `metaDescription`, `ogImage`, dan `aiSummary` tidak boleh kosong.
- `publishedAt` harus berasal dari artikel yang sudah published.
- `updatedAt` harus ditampilkan di halaman artikel.
- Jangan tambahkan field styling seperti warna, ukuran font, radius, atau class CSS ke CMS.

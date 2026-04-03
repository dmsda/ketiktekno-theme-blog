import { cache } from "react";
import { articles as legacyArticles, type Article as LegacyArticle } from "@/lib/data";
import {
  BRAND_CATEGORIES,
  BRAND_ENTITY,
  BRAND_META_DESCRIPTION,
  BRAND_NAME,
  BRAND_TITLE,
  BRAND_URL,
  getBrandCategoryByNameOrSlug,
} from "@/lib/brand";

export const SITE_NAME = BRAND_NAME;
export const SITE_TITLE = BRAND_TITLE;
export const SITE_DESCRIPTION = BRAND_META_DESCRIPTION;
export const SITE_URL = normalizeOrigin(
  process.env.NEXT_PUBLIC_SITE_URL || BRAND_URL
);
export const CMS_REVALIDATE_SECONDS = Number(
  process.env.CMS_REVALIDATE_SECONDS || 300
);

const DEFAULT_OG_IMAGE = "https://picsum.photos/seed/ketiktekno-og/1600/900";
const STRAPI_URL = normalizeOrigin(
  process.env.STRAPI_URL || process.env.NEXT_PUBLIC_STRAPI_URL || ""
);
const STRAPI_API_TOKEN = process.env.STRAPI_API_TOKEN;
const MAX_SEARCH_ITEMS = 50;
const DEFAULT_AUTHOR_BIO =
  `Kontributor editorial ${BRAND_NAME} yang berfokus pada jurnalisme teknologi berbasis analisis, konteks industri, dan implikasi praktis bagi pembaca Indonesia.`;
const DEFAULT_CATEGORY_DESCRIPTION =
  `Kumpulan analisis, wawasan, dan berita teknologi yang dikurasi dengan standar editorial ${BRAND_NAME}.`;

type QueryValue =
  | string
  | number
  | boolean
  | undefined
  | Array<string | number | boolean>;

type StrapiCollectionResponse<T = unknown> = {
  data: T[];
  meta?: {
    pagination?: {
      page: number;
      pageSize: number;
      pageCount: number;
      total: number;
    };
  };
};

type LegacyAuthorProfile = {
  bio: string;
  expertise: string[];
  socialLinks: SocialLink[];
};

type PageWindowOptions = {
  start?: number;
  limit?: number;
  sort?: string;
  categorySlug?: string;
  authorSlug?: string;
  articleSlug?: string;
};

type PageNumberOptions = {
  page?: number;
  pageSize?: number;
  sort?: string;
  categorySlug?: string;
  authorSlug?: string;
};

export type SocialLink = {
  label: string;
  url: string;
};

export type SeoFaqItem = {
  question: string;
  answer: string;
};

export type CmsImage = {
  url: string;
  alt: string;
  width?: number;
  height?: number;
};

export type CmsCategory = {
  name: string;
  slug: string;
  description: string;
  href: string;
};

export type CmsAuthor = {
  name: string;
  slug: string;
  bio: string;
  avatar: CmsImage | null;
  expertise: string[];
  socialLinks: SocialLink[];
  href: string;
};

export type ArticleHeading = {
  id: string;
  text: string;
  level: 2 | 3;
};

export type CmsArticle = {
  title: string;
  slug: string;
  href: string;
  excerpt: string;
  contentHtml: string;
  featuredImage: CmsImage;
  ogImage: CmsImage;
  category: CmsCategory;
  author: CmsAuthor;
  publishedAt: string;
  updatedAt: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  aiSummary: string;
  faq: SeoFaqItem[];
  readingTimeMinutes: number;
  headings: ArticleHeading[];
  leadText: string;
  searchText: string;
};

export type ArticleListResult = {
  items: CmsArticle[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
};

export type SearchResultItem = {
  title: string;
  href: string;
  categoryName: string;
  categoryHref: string;
  excerpt: string;
};

export type HomePageData = {
  breakingArticles: CmsArticle[];
  featuredArticle: CmsArticle | null;
  sideArticles: CmsArticle[];
  latestArticles: CmsArticle[];
  trendingArticles: CmsArticle[];
  categorySections: Array<{
    category: CmsCategory;
    articles: CmsArticle[];
  }>;
  totalPages: number;
};

const LEGACY_AUTHOR_PROFILES: Record<string, LegacyAuthorProfile> = {
  "Budi Santoso": {
    bio: "Jurnalis teknologi yang fokus pada AI, otomasi, dan implikasi bisnis dari perkembangan model bahasa besar.",
    expertise: ["Artificial Intelligence", "Machine Learning", "AI Strategy"],
    socialLinks: [],
  },
  "Siti Rahma": {
    bio: "Penulis bisnis digital yang meliput pendanaan, ekspansi regional, dan strategi pertumbuhan perusahaan teknologi.",
    expertise: ["Bisnis Digital", "Venture Capital", "Digital Economy"],
    socialLinks: [],
  },
  "Andi Wijaya": {
    bio: "Editor perangkat dan konsumen teknologi yang membedah performa produk, efisiensi energi, dan nilai pakai jangka panjang.",
    expertise: ["Gadget", "Consumer Tech", "Hardware Review"],
    socialLinks: [],
  },
  "Rina Kartika": {
    bio: "Analis platform digital yang membahas internet, developer tools, dan panduan praktis untuk penggunaan teknologi sehari-hari.",
    expertise: ["Internet", "Tips & Trik", "Developer Experience"],
    socialLinks: [],
  },
  "Faisal Akbar": {
    bio: "Kontributor cybersecurity yang menulis tentang risiko digital, perlindungan data, dan adaptasi keamanan untuk organisasi modern.",
    expertise: ["Keamanan", "Digital Risk", "Privacy"],
    socialLinks: [],
  },
};

const STRAPI_ARTICLE_POPULATE: Record<string, QueryValue> = {
  "populate[featuredImage]": "*",
  "populate[ogImage]": "*",
  "populate[category]": "*",
  "populate[author][populate][0]": "avatar",
  "populate[author][populate][1]": "socialLinks",
  "populate[faq]": "*",
};

const STRAPI_AUTHOR_POPULATE: Record<string, QueryValue> = {
  "populate[avatar]": "*",
  "populate[socialLinks]": "*",
};

function normalizeOrigin(value: string): string {
  if (!value) {
    return "";
  }

  return value.endsWith("/") ? value.slice(0, -1) : value;
}

function buildQuery(params: Record<string, QueryValue>): string {
  const searchParams = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value === undefined) {
      return;
    }

    if (Array.isArray(value)) {
      value.forEach((item) => searchParams.append(key, String(item)));
      return;
    }

    searchParams.set(key, String(value));
  });

  return searchParams.toString();
}

function asString(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

function stripHtml(value: string): string {
  return value
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/\s+/g, " ")
    .trim();
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function slugify(value: string): string {
  return stripHtml(value)
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .replace(/-{2,}/g, "-");
}

function getAbsoluteUrl(path: string): string {
  if (path.startsWith("http://") || path.startsWith("https://")) {
    return path;
  }

  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

function toIsoDate(value: unknown, fallback: string): string {
  const candidate = typeof value === "string" ? value : fallback;
  const parsed = new Date(candidate);

  if (Number.isNaN(parsed.getTime())) {
    return new Date(fallback).toISOString();
  }

  return parsed.toISOString();
}

function estimateReadingTime(value: string): number {
  const words = stripHtml(value).split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 210));
}

function parseKeywords(value: unknown): string[] {
  if (Array.isArray(value)) {
    return value
      .map((item) => asString(item))
      .filter(Boolean);
  }

  const text = asString(value);

  if (!text) {
    return [];
  }

  return text
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

function parseExpertise(value: unknown): string[] {
  if (Array.isArray(value)) {
    return value.map((item) => asString(item)).filter(Boolean);
  }

  const text = asString(value);
  if (!text) {
    return [];
  }

  return text
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

function parseSocialLinks(value: unknown): SocialLink[] {
  const items = Array.isArray(value) ? value : [];

  return items
    .map((item) => {
      if (!item || typeof item !== "object") {
        return null;
      }

      const entry = unwrapEntity(item) || (item as Record<string, unknown>);
      const label =
        asString(entry.label) || asString(entry.platform) || "Profile";
      const url = asString(entry.url);

      if (!url) {
        return null;
      }

      return { label, url };
    })
    .filter((item): item is SocialLink => item !== null);
}

function parseFaq(value: unknown): SeoFaqItem[] {
  const items = Array.isArray(value) ? value : [];

  return items
    .map((item) => {
      if (!item || typeof item !== "object") {
        return null;
      }

      const entry = unwrapEntity(item) || (item as Record<string, unknown>);
      const question = asString(entry.question);
      const answer = asString(entry.answer);

      if (!question || !answer) {
        return null;
      }

      return { question, answer };
    })
    .filter((item): item is SeoFaqItem => item !== null);
}

function unwrapEntity(
  value: unknown
): Record<string, unknown> | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    return null;
  }

  const entity = value as Record<string, unknown>;

  if (
    entity.attributes &&
    typeof entity.attributes === "object" &&
    !Array.isArray(entity.attributes)
  ) {
    return {
      id: entity.id,
      ...(entity.attributes as Record<string, unknown>),
    };
  }

  return entity;
}

function unwrapSingleRelation(
  value: unknown
): Record<string, unknown> | null {
  if (typeof value === "string") {
    return { name: value };
  }

  if (!value || typeof value !== "object" || Array.isArray(value)) {
    return null;
  }

  const relation = value as Record<string, unknown>;

  if ("data" in relation) {
    return unwrapEntity(relation.data);
  }

  return unwrapEntity(relation);
}

function resolveAssetUrl(url: string): string {
  if (!url) {
    return DEFAULT_OG_IMAGE;
  }

  if (url.startsWith("http://") || url.startsWith("https://")) {
    return url;
  }

  if (STRAPI_URL) {
    return `${STRAPI_URL}${url.startsWith("/") ? url : `/${url}`}`;
  }

  return url;
}

function resolveImage(value: unknown, fallbackAlt: string): CmsImage | null {
  const entry = unwrapSingleRelation(value) || unwrapEntity(value);

  if (!entry) {
    return null;
  }

  const url = asString(entry.url);

  if (!url) {
    return null;
  }

  return {
    url: resolveAssetUrl(url),
    alt:
      asString(entry.alternativeText) ||
      asString(entry.caption) ||
      asString(entry.name) ||
      fallbackAlt,
    width:
      typeof entry.width === "number" ? entry.width : undefined,
    height:
      typeof entry.height === "number" ? entry.height : undefined,
  };
}

function buildFallbackCategory(name: string): CmsCategory {
  const category = getBrandCategoryByNameOrSlug(name);

  if (category) {
    return {
      name: category.name,
      slug: category.slug,
      description: category.description,
      href: `/category/${category.slug}`,
    };
  }

  return {
    name,
    slug: slugify(name),
    description: DEFAULT_CATEGORY_DESCRIPTION,
    href: `/category/${slugify(name)}`,
  };
}

function buildFallbackAuthor(name: string): CmsAuthor {
  const profile = LEGACY_AUTHOR_PROFILES[name];
  const slug = slugify(name);

  return {
    name,
    slug,
    bio: profile?.bio || DEFAULT_AUTHOR_BIO,
    avatar: null,
    expertise: profile?.expertise || ["Teknologi", "Analisis", "Editorial"],
    socialLinks: profile?.socialLinks || [],
    href: `/author/${slug}`,
  };
}

function normalizeCategory(value: unknown): CmsCategory | null {
  if (typeof value === "string") {
    return buildFallbackCategory(value);
  }

  const entry = unwrapSingleRelation(value) || unwrapEntity(value);

  if (!entry) {
    return null;
  }

  const name = asString(entry.name);

  if (!name) {
    return null;
  }

  const category = getBrandCategoryByNameOrSlug(asString(entry.slug) || name);

  if (category) {
    return {
      name: category.name,
      slug: category.slug,
      description: asString(entry.description) || category.description,
      href: `/category/${category.slug}`,
    };
  }

  const slug = asString(entry.slug) || slugify(name);

  return {
    name,
    slug,
    description: asString(entry.description) || DEFAULT_CATEGORY_DESCRIPTION,
    href: `/category/${slug}`,
  };
}

function normalizeAuthor(value: unknown): CmsAuthor | null {
  if (typeof value === "string") {
    return buildFallbackAuthor(value);
  }

  const entry = unwrapSingleRelation(value) || unwrapEntity(value);

  if (!entry) {
    return null;
  }

  const name = asString(entry.name);

  if (!name) {
    return null;
  }

  const slug = asString(entry.slug) || slugify(name);
  const legacyProfile = LEGACY_AUTHOR_PROFILES[name];

  return {
    name,
    slug,
    bio: asString(entry.bio) || legacyProfile?.bio || DEFAULT_AUTHOR_BIO,
    avatar: resolveImage(entry.avatar, name),
    expertise:
      parseExpertise(entry.expertise).length > 0
        ? parseExpertise(entry.expertise)
        : legacyProfile?.expertise || ["Teknologi", "Analisis", "Editorial"],
    socialLinks:
      parseSocialLinks(entry.socialLinks).length > 0
        ? parseSocialLinks(entry.socialLinks)
        : legacyProfile?.socialLinks || [],
    href: `/author/${slug}`,
  };
}

function normalizeRichText(content: string, aiSummary: string) {
  let html = content.trim();

  if (!html) {
    html = `<p>${escapeHtml(aiSummary || "Konten sedang dipersiapkan oleh tim editorial.")}</p>`;
  }

  if (!/^<p[\s>]/i.test(html)) {
    html = `<p>${escapeHtml(aiSummary || stripHtml(html).slice(0, 180))}</p>${html}`;
  }

  html = html
    .replace(/\/category\/cybersecurity/gi, "/category/keamanan")
    .replace(/\/category\/startup/gi, "/category/bisnis-digital")
    .replace(/\/category\/software/gi, "/category/tips-trik");

  const headingUsage = new Map<string, number>();
  const headings: ArticleHeading[] = [];

  html = html.replace(/<h([23])([^>]*)>([\s\S]*?)<\/h\1>/gi, (_match, level, attrs, inner) => {
    const text = stripHtml(inner);
    const baseId = slugify(text) || `section-${headings.length + 1}`;
    const seen = headingUsage.get(baseId) || 0;
    const id = seen === 0 ? baseId : `${baseId}-${seen + 1}`;
    headingUsage.set(baseId, seen + 1);

    headings.push({
      id,
      text,
      level: Number(level) === 3 ? 3 : 2,
    });

    const cleanAttrs = typeof attrs === "string" ? attrs : "";
    if (/id=/i.test(cleanAttrs)) {
      return `<h${level}${cleanAttrs}>${inner}</h${level}>`;
    }

    return `<h${level}${cleanAttrs} id="${id}">${inner}</h${level}>`;
  });

  const firstParagraphMatch = html.match(/<p[^>]*>([\s\S]*?)<\/p>/i);
  const leadText = stripHtml(firstParagraphMatch?.[1] || aiSummary);

  return {
    contentHtml: html,
    headings,
    leadText,
  };
}

function normalizeArticle(value: unknown): CmsArticle | null {
  const entry = unwrapEntity(value) || (typeof value === "object" && value ? (value as Record<string, unknown>) : null);

  if (!entry) {
    return null;
  }

  const title = asString(entry.title);
  const slug = asString(entry.slug);

  if (!title || !slug) {
    return null;
  }

  const category = normalizeCategory(entry.category);
  const author = normalizeAuthor(entry.author);

  if (!category || !author) {
    return null;
  }

  const rawContent = asString(entry.content);
  const rawExcerpt = asString(entry.excerpt);
  const aiSummary = asString(entry.aiSummary) || asString(entry.tldr) || rawExcerpt;
  const richText = normalizeRichText(rawContent, aiSummary || rawExcerpt);
  const excerpt =
    rawExcerpt ||
    aiSummary ||
    richText.leadText ||
    stripHtml(richText.contentHtml).slice(0, 180);
  const publishedAt = toIsoDate(
    entry.publishedAt || entry.date,
    new Date().toISOString()
  );
  const updatedAt = toIsoDate(
    entry.updatedAt || entry.lastUpdated || entry.publishedAt || entry.date,
    publishedAt
  );
  const featuredImage =
    resolveImage(entry.featuredImage || entry.image, title) || {
      url: DEFAULT_OG_IMAGE,
      alt: title,
      width: 1600,
      height: 900,
    };
  const ogImage = resolveImage(entry.ogImage, title) || featuredImage;
  const keywords = parseKeywords(entry.keywords || entry.tags);
  const faq = parseFaq(entry.faq || entry.faqs);

  return {
    title,
    slug,
    href: `/${slug}`,
    excerpt,
    contentHtml: richText.contentHtml,
    featuredImage,
    ogImage,
    category,
    author,
    publishedAt,
    updatedAt,
    metaTitle: asString(entry.metaTitle) || title,
    metaDescription: asString(entry.metaDescription) || excerpt,
    keywords,
    aiSummary: aiSummary || excerpt,
    faq,
    readingTimeMinutes: estimateReadingTime(richText.contentHtml),
    headings: richText.headings,
    leadText: richText.leadText || excerpt,
    searchText: [title, excerpt, category.name, author.name, keywords.join(" ")]
      .filter(Boolean)
      .join(" "),
  };
}

function dedupeArticles(items: CmsArticle[]): CmsArticle[] {
  const seen = new Set<string>();

  return items.filter((item) => {
    if (seen.has(item.slug)) {
      return false;
    }

    seen.add(item.slug);
    return true;
  });
}

function sortArticlesByDate(items: CmsArticle[], field: "publishedAt" | "updatedAt" = "publishedAt") {
  return [...items].sort(
    (left, right) =>
      new Date(right[field]).getTime() - new Date(left[field]).getTime()
  );
}

function paginateArticles(
  items: CmsArticle[],
  page: number,
  pageSize: number
): ArticleListResult {
  const safePage = Math.max(1, page);
  const safePageSize = Math.max(1, pageSize);
  const total = items.length;
  const totalPages = Math.max(1, Math.ceil(total / safePageSize));
  const start = (safePage - 1) * safePageSize;

  return {
    items: items.slice(start, start + safePageSize),
    total,
    page: safePage,
    pageSize: safePageSize,
    totalPages,
  };
}

function mapLegacyArticles(): CmsArticle[] {
  return dedupeArticles(
    legacyArticles
      .map((article: LegacyArticle) => normalizeArticle(article))
      .filter((article): article is CmsArticle => article !== null)
  );
}

const getLegacyContent = cache(() => {
  const items = sortArticlesByDate(mapLegacyArticles());
  const categories = BRAND_CATEGORIES.map((category) => ({
    name: category.name,
    slug: category.slug,
    description: category.description,
    href: `/category/${category.slug}`,
  }));
  const authors = dedupeAuthors(items.map((item) => item.author));

  return {
    items,
    categories,
    authors,
  };
});

function dedupeCategories(items: CmsCategory[]): CmsCategory[] {
  const map = new Map<string, CmsCategory>();
  items.forEach((item) => map.set(item.slug, item));
  return Array.from(map.values()).sort((left, right) =>
    left.name.localeCompare(right.name)
  );
}

function dedupeAuthors(items: CmsAuthor[]): CmsAuthor[] {
  const map = new Map<string, CmsAuthor>();
  items.forEach((item) => map.set(item.slug, item));
  return Array.from(map.values()).sort((left, right) =>
    left.name.localeCompare(right.name)
  );
}

async function fetchStrapiJson<T>(
  collection: string,
  params: Record<string, QueryValue>,
  tags: string[]
): Promise<T | null> {
  if (!STRAPI_URL) {
    return null;
  }

  const query = buildQuery(params);
  const url = `${STRAPI_URL}/api/${collection}${query ? `?${query}` : ""}`;

  try {
    const response = await fetch(url, {
      headers: {
        Accept: "application/json",
        ...(STRAPI_API_TOKEN
          ? { Authorization: `Bearer ${STRAPI_API_TOKEN}` }
          : {}),
      },
      next: {
        revalidate: CMS_REVALIDATE_SECONDS,
        tags,
      },
    });

    if (!response.ok) {
      console.warn(`[cms] Request failed for ${url} with status ${response.status}`);
      return null;
    }

    return (await response.json()) as T;
  } catch (error) {
    console.warn("[cms] Failed to fetch Strapi content", error);
    return null;
  }
}

function normalizeArticleListResponse(
  response: StrapiCollectionResponse<unknown> | null,
  fallbackPage: number,
  fallbackPageSize: number
): ArticleListResult | null {
  if (!response) {
    return null;
  }

  const items = dedupeArticles(
    (response.data || [])
      .map((item) => normalizeArticle(item))
      .filter((item): item is CmsArticle => item !== null)
  );

  const pagination = response.meta?.pagination;

  return {
    items,
    total: pagination?.total || items.length,
    page: pagination?.page || fallbackPage,
    pageSize: pagination?.pageSize || fallbackPageSize,
    totalPages:
      pagination?.pageCount || Math.max(1, Math.ceil(items.length / fallbackPageSize)),
  };
}

async function fetchStrapiArticleWindow(
  options: PageWindowOptions
): Promise<ArticleListResult | null> {
  const start = options.start || 0;
  const limit = options.limit || 10;
  const response = await fetchStrapiJson<StrapiCollectionResponse<unknown>>(
    "articles",
    {
      ...STRAPI_ARTICLE_POPULATE,
      "sort[0]": options.sort || "publishedAt:desc",
      "pagination[start]": start,
      "pagination[limit]": limit,
      ...(options.categorySlug
        ? { "filters[category][slug][$eq]": options.categorySlug }
        : {}),
      ...(options.authorSlug
        ? { "filters[author][slug][$eq]": options.authorSlug }
        : {}),
      ...(options.articleSlug
        ? { "filters[slug][$eq]": options.articleSlug }
        : {}),
    },
    ["articles"]
  );

  return normalizeArticleListResponse(
    response,
    Math.floor(start / limit) + 1,
    limit
  );
}

async function fetchStrapiArticlePage(
  options: PageNumberOptions
): Promise<ArticleListResult | null> {
  const page = options.page || 1;
  const pageSize = options.pageSize || 24;
  const response = await fetchStrapiJson<StrapiCollectionResponse<unknown>>(
    "articles",
    {
      ...STRAPI_ARTICLE_POPULATE,
      "sort[0]": options.sort || "publishedAt:desc",
      "pagination[page]": page,
      "pagination[pageSize]": pageSize,
      ...(options.categorySlug
        ? { "filters[category][slug][$eq]": options.categorySlug }
        : {}),
      ...(options.authorSlug
        ? { "filters[author][slug][$eq]": options.authorSlug }
        : {}),
    },
    ["articles"]
  );

  return normalizeArticleListResponse(response, page, pageSize);
}

async function fetchAllStrapiArticles(): Promise<CmsArticle[] | null> {
  const firstPage = await fetchStrapiArticlePage({
    page: 1,
    pageSize: 100,
    sort: "publishedAt:desc",
  });

  if (!firstPage) {
    return null;
  }

  let items = [...firstPage.items];

  for (let page = 2; page <= firstPage.totalPages; page += 1) {
    const nextPage = await fetchStrapiArticlePage({
      page,
      pageSize: 100,
      sort: "publishedAt:desc",
    });

    if (!nextPage) {
      break;
    }

    items = items.concat(nextPage.items);
  }

  return dedupeArticles(sortArticlesByDate(items));
}

async function fetchStrapiCategories(): Promise<CmsCategory[] | null> {
  const response = await fetchStrapiJson<StrapiCollectionResponse<unknown>>(
    "categories",
    {
      "sort[0]": "name:asc",
      "pagination[page]": 1,
      "pagination[pageSize]": 100,
    },
    ["categories"]
  );

  if (!response) {
    return null;
  }

  const items = dedupeCategories(
    (response.data || [])
      .map((item) => normalizeCategory(item))
      .filter((item): item is CmsCategory => item !== null)
  );

  return items.length > 0 ? items : null;
}

async function fetchStrapiAuthors(): Promise<CmsAuthor[] | null> {
  const response = await fetchStrapiJson<StrapiCollectionResponse<unknown>>(
    "authors",
    {
      ...STRAPI_AUTHOR_POPULATE,
      "sort[0]": "name:asc",
      "pagination[page]": 1,
      "pagination[pageSize]": 100,
    },
    ["authors"]
  );

  if (!response) {
    return null;
  }

  const items = dedupeAuthors(
    (response.data || [])
      .map((item) => normalizeAuthor(item))
      .filter((item): item is CmsAuthor => item !== null)
  );

  return items.length > 0 ? items : null;
}

export const getAllArticles = cache(async (): Promise<CmsArticle[]> => {
  const strapiArticles = await fetchAllStrapiArticles();
  if (strapiArticles !== null) {
    return strapiArticles;
  }

  return getLegacyContent().items;
});

export const getAllCategories = cache(async (): Promise<CmsCategory[]> => {
  const strapiCategories = await fetchStrapiCategories();
  if (strapiCategories !== null) {
    return strapiCategories;
  }

  return getLegacyContent().categories;
});

export const getAllAuthors = cache(async (): Promise<CmsAuthor[]> => {
  const strapiAuthors = await fetchStrapiAuthors();
  if (strapiAuthors !== null) {
    return strapiAuthors;
  }

  return getLegacyContent().authors;
});

export const getArticleBySlug = cache(async (slug: string): Promise<CmsArticle | null> => {
  const strapiResult = await fetchStrapiArticleWindow({
    articleSlug: slug,
    limit: 1,
  });
  if (strapiResult !== null) {
    return strapiResult.items[0] || null;
  }

  return getLegacyContent().items.find((item) => item.slug === slug) || null;
});

export const getRelatedArticles = cache(
  async (categorySlug: string, excludedSlug: string, limit = 3): Promise<CmsArticle[]> => {
    const strapiResult = await fetchStrapiArticleWindow({
      categorySlug,
      limit: limit + 1,
      sort: "publishedAt:desc",
    });

    if (strapiResult !== null) {
      return strapiResult.items
        .filter((item) => item.slug !== excludedSlug)
        .slice(0, limit);
    }

    return (await getAllArticles())
      .filter(
        (item) => item.category.slug === categorySlug && item.slug !== excludedSlug
      )
      .slice(0, limit);
  }
);

export const getTrendingArticles = cache(async (limit = 5): Promise<CmsArticle[]> => {
  const strapiResult = await fetchStrapiArticleWindow({
    limit,
    sort: "updatedAt:desc",
  });

  if (strapiResult !== null) {
    return strapiResult.items;
  }

  return sortArticlesByDate(getLegacyContent().items, "updatedAt").slice(0, limit);
});

export const getSearchIndex = cache(async (): Promise<SearchResultItem[]> => {
  const strapiResult = await fetchStrapiArticleWindow({
    limit: MAX_SEARCH_ITEMS,
    sort: "updatedAt:desc",
  });

  const items =
    strapiResult !== null
      ? strapiResult.items
      : (await getAllArticles()).slice(0, MAX_SEARCH_ITEMS);

  return items.map((item) => ({
    title: item.title,
    href: item.href,
    categoryName: item.category.name,
    categoryHref: item.category.href,
    excerpt: item.excerpt,
  }));
});

export const getCategoryBySlug = cache(async (slug: string): Promise<CmsCategory | null> => {
  const categories = await getAllCategories();
  return categories.find((item) => item.slug === slug) || null;
});

export const getAuthorBySlug = cache(async (slug: string): Promise<CmsAuthor | null> => {
  const authors = await getAllAuthors();
  return authors.find((item) => item.slug === slug) || null;
});

export async function getArticlesByCategorySlug(
  slug: string,
  page = 1,
  pageSize = 8,
  sort: "latest" | "updated" = "latest"
): Promise<ArticleListResult> {
  const strapiResult = await fetchStrapiArticlePage({
    categorySlug: slug,
    page,
    pageSize,
    sort: sort === "updated" ? "updatedAt:desc" : "publishedAt:desc",
  });

  if (strapiResult !== null) {
    return strapiResult;
  }

  const items = sortArticlesByDate(
    (await getAllArticles()).filter((item) => item.category.slug === slug),
    sort === "updated" ? "updatedAt" : "publishedAt"
  );

  return paginateArticles(items, page, pageSize);
}

export async function getArticlesByAuthorSlug(
  slug: string,
  page = 1,
  pageSize = 12
): Promise<ArticleListResult> {
  const strapiResult = await fetchStrapiArticlePage({
    authorSlug: slug,
    page,
    pageSize,
    sort: "publishedAt:desc",
  });

  if (strapiResult !== null) {
    return strapiResult;
  }

  const items = (await getAllArticles()).filter((item) => item.author.slug === slug);
  return paginateArticles(items, page, pageSize);
}

export async function getArticlesByTagSlug(
  slug: string,
  page = 1,
  pageSize = 8,
  sort: "latest" | "updated" = "latest"
): Promise<ArticleListResult> {
  const items = sortArticlesByDate(
    (await getAllArticles()).filter((item) =>
      item.keywords.some((keyword) => slugify(keyword) === slug)
    ),
    sort === "updated" ? "updatedAt" : "publishedAt"
  );

  return paginateArticles(items, page, pageSize);
}

function pickHomepageCategories(categories: CmsCategory[]): CmsCategory[] {
  const preferredOrder = ["ai", "gadget"];
  const selected: CmsCategory[] = [];

  preferredOrder.forEach((slug) => {
    const match = categories.find((category) => category.slug === slug);
    if (match) {
      selected.push(match);
    }
  });

  categories.forEach((category) => {
    if (selected.length >= 2) {
      return;
    }

    if (!selected.some((item) => item.slug === category.slug)) {
      selected.push(category);
    }
  });

  return selected.slice(0, 2);
}

export async function getHomePageData(
  page = 1,
  pageSize = 10
): Promise<HomePageData> {
  const safePage = Math.max(1, page);
  const heroCount = 4;
  const feedStart = heroCount + (safePage - 1) * pageSize;
  const [allArticles, categories] = await Promise.all([
    getAllArticles(),
    getAllCategories(),
  ]);

  const [heroWindow, feedWindow, trendingArticles] = await Promise.all([
    safePage === 1
      ? fetchStrapiArticleWindow({ start: 0, limit: heroCount, sort: "publishedAt:desc" })
      : Promise.resolve(null),
    fetchStrapiArticleWindow({
      start: feedStart,
      limit: pageSize,
      sort: "publishedAt:desc",
    }),
    getTrendingArticles(5),
  ]);

  const heroItems =
    heroWindow !== null ? heroWindow.items : allArticles.slice(0, heroCount);
  const feedItems =
    feedWindow !== null
      ? feedWindow.items
      : allArticles.slice(feedStart, feedStart + pageSize);
  const totalArticles = feedWindow !== null ? feedWindow.total : allArticles.length;
  const totalPages = Math.max(1, Math.ceil(Math.max(totalArticles - heroCount, 0) / pageSize));
  const homepageCategories = pickHomepageCategories(categories);
  const categorySections = (
    await Promise.all(
      homepageCategories.map(async (category) => {
        const result = await getArticlesByCategorySlug(category.slug, 1, 4, "latest");
        if (result.items.length === 0) {
          return null;
        }

        return {
          category,
          articles: result.items,
        };
      })
    )
  ).filter(
    (
      section
    ): section is {
      category: CmsCategory;
      articles: CmsArticle[];
    } => section !== null
  );

  return {
    breakingArticles: allArticles.slice(0, 5),
    featuredArticle: safePage === 1 ? heroItems[0] || null : null,
    sideArticles: safePage === 1 ? heroItems.slice(1, 4) : [],
    latestArticles: feedItems,
    trendingArticles,
    categorySections,
    totalPages,
  };
}

export async function getHomepageShellData() {
  const [categories, searchIndex] = await Promise.all([
    getAllCategories(),
    getSearchIndex(),
  ]);

  return {
    categories,
    searchIndex,
  };
}

export async function getTagSlugs(): Promise<string[]> {
  const articles = await getAllArticles();
  const tags = new Set<string>();

  articles.forEach((article) => {
    article.keywords.forEach((keyword) => tags.add(slugify(keyword)));
  });

  return Array.from(tags).sort();
}

export async function getSitemapPayload() {
  const [articles, categories, authors, tagSlugs] = await Promise.all([
    getAllArticles(),
    getAllCategories(),
    getAllAuthors(),
    getTagSlugs(),
  ]);

  return {
    articles,
    categories,
    authors,
    tagSlugs,
  };
}

export function formatPublishDate(value: string, options?: Intl.DateTimeFormatOptions) {
  return new Date(value).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
    ...options,
  });
}

export function sanitizeJsonLd(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function buildOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": BRAND_ENTITY.type,
    name: SITE_NAME,
    url: SITE_URL,
    description: BRAND_ENTITY.description,
    logo: `${SITE_URL}/logo.png`,
  };
}

export function buildAuthorJsonLd(author: CmsAuthor) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: author.name,
    description: author.bio,
    url: getAbsoluteUrl(author.href),
    sameAs: author.socialLinks.map((item) => item.url),
  };
}

export function buildArticleJsonLd(article: CmsArticle) {
  return {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: article.title,
    alternativeHeadline: article.aiSummary,
    description: article.metaDescription,
    image: [article.ogImage.url],
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    articleSection: article.category.name,
    keywords: article.keywords.join(", "),
    author: [
      {
        "@type": "Person",
        name: article.author.name,
        url: getAbsoluteUrl(article.author.href),
      },
    ],
    publisher: {
      "@type": BRAND_ENTITY.type,
      name: SITE_NAME,
      url: SITE_URL,
      description: BRAND_ENTITY.description,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/logo.png`,
      },
    },
    mainEntityOfPage: getAbsoluteUrl(article.href),
  };
}

export function buildFaqJsonLd(article: CmsArticle) {
  if (article.faq.length === 0) {
    return null;
  }

  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: article.faq.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function buildBreadcrumbJsonLd(article: CmsArticle) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Beranda",
        item: SITE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: article.category.name,
        item: getAbsoluteUrl(article.category.href),
      },
      {
        "@type": "ListItem",
        position: 3,
        name: article.title,
        item: getAbsoluteUrl(article.href),
      },
    ],
  };
}

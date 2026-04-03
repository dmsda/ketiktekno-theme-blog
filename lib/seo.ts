import type { Metadata } from "next";
import { BRAND_NAME } from "@/lib/brand";
import {
  type CmsArticle,
  type CmsAuthor,
  type CmsCategory,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_TITLE,
  SITE_URL,
} from "@/lib/content";

const DEFAULT_OG_IMAGE = "https://picsum.photos/seed/ketiktekno-og/1600/900";

function absoluteUrl(path: string) {
  if (path.startsWith("http://") || path.startsWith("https://")) {
    return path;
  }

  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

function sharedMetadata() {
  return {
    metadataBase: new URL(SITE_URL),
    applicationName: SITE_NAME,
    generator: "Next.js",
    publisher: SITE_NAME,
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large" as const,
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    twitter: {
      card: "summary_large_image" as const,
      title: SITE_TITLE,
      description: SITE_DESCRIPTION,
      images: [DEFAULT_OG_IMAGE],
    },
  };
}

export function buildRootMetadata(): Metadata {
  return {
    ...sharedMetadata(),
    title: {
      template: `%s | ${BRAND_NAME}`,
      default: SITE_TITLE,
    },
    description: SITE_DESCRIPTION,
    alternates: {
      canonical: "/",
    },
    openGraph: {
      title: SITE_TITLE,
      description: SITE_DESCRIPTION,
      url: SITE_URL,
      siteName: SITE_NAME,
      locale: "id_ID",
      type: "website",
      images: [
        {
          url: DEFAULT_OG_IMAGE,
          width: 1600,
          height: 900,
          alt: SITE_NAME,
        },
      ],
    },
  };
}

export function buildArticleMetadata(article: CmsArticle): Metadata {
  return {
    ...sharedMetadata(),
    title: article.metaTitle,
    description: article.metaDescription,
    keywords: article.keywords,
    alternates: {
      canonical: article.href,
    },
    openGraph: {
      title: article.metaTitle,
      description: article.metaDescription,
      url: absoluteUrl(article.href),
      siteName: SITE_NAME,
      locale: "id_ID",
      type: "article",
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt,
      authors: [article.author.name],
      section: article.category.name,
      images: [
        {
          url: article.ogImage.url,
          width: article.ogImage.width || 1600,
          height: article.ogImage.height || 900,
          alt: article.ogImage.alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: article.metaTitle,
      description: article.metaDescription,
      images: [article.ogImage.url],
    },
  };
}

export function buildCategoryMetadata(category: CmsCategory): Metadata {
  return {
    ...sharedMetadata(),
    title: `Berita ${category.name} Terbaru`,
    description: category.description,
    alternates: {
      canonical: category.href,
    },
    openGraph: {
      title: `Berita ${category.name} Terbaru | ${BRAND_NAME}`,
      description: category.description,
      url: absoluteUrl(category.href),
      siteName: SITE_NAME,
      locale: "id_ID",
      type: "website",
      images: [
        {
          url: DEFAULT_OG_IMAGE,
          width: 1600,
          height: 900,
          alt: category.name,
        },
      ],
    },
  };
}

export function buildAuthorMetadata(author: CmsAuthor): Metadata {
  return {
    ...sharedMetadata(),
    title: `Profil Jurnalis: ${author.name}`,
    description: author.bio,
    alternates: {
      canonical: author.href,
    },
    openGraph: {
      title: `Profil Jurnalis: ${author.name} | ${BRAND_NAME}`,
      description: author.bio,
      url: absoluteUrl(author.href),
      siteName: SITE_NAME,
      locale: "id_ID",
      type: "profile",
      images: [
        {
          url: author.avatar?.url || DEFAULT_OG_IMAGE,
          width: author.avatar?.width || 1600,
          height: author.avatar?.height || 900,
          alt: author.avatar?.alt || author.name,
        },
      ],
    },
  };
}

export function buildTagMetadata(tagName: string, slug: string): Metadata {
  return {
    ...sharedMetadata(),
    title: `Arsip Tag: ${tagName}`,
    description: `Kumpulan artikel dan analisis ${BRAND_NAME} dengan fokus topik ${tagName}.`,
    alternates: {
      canonical: `/tag/${slug}`,
    },
    openGraph: {
      title: `Arsip Tag: ${tagName} | ${BRAND_NAME}`,
      description: `Kumpulan artikel dan analisis ${BRAND_NAME} dengan fokus topik ${tagName}.`,
      url: absoluteUrl(`/tag/${slug}`),
      siteName: SITE_NAME,
      locale: "id_ID",
      type: "website",
      images: [
        {
          url: DEFAULT_OG_IMAGE,
          width: 1600,
          height: 900,
          alt: tagName,
        },
      ],
    },
  };
}

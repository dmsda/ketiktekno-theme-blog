import type { MetadataRoute } from "next";
import { SITE_URL, getSitemapPayload } from "@/lib/content";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { articles, categories, authors, tagSlugs } = await getSitemapPayload();

  const articleUrls = articles.map((article) => ({
    url: `${SITE_URL}${article.href}`,
    lastModified: new Date(article.updatedAt),
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  const categoryUrls = categories.map((category) => ({
    url: `${SITE_URL}${category.href}`,
    lastModified: new Date(),
    changeFrequency: "daily" as const,
    priority: 0.9,
  }));

  const tagUrls = tagSlugs.map((slug) => ({
    url: `${SITE_URL}/tag/${slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.6,
  }));

  const authorUrls = authors.map((author) => ({
    url: `${SITE_URL}${author.href}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  const staticPages = ["/about", "/careers", "/contact", "/manifesto", "/privacy", "/terms"].map(
    (route) => ({
      url: `${SITE_URL}${route}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })
  );

  return [
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: "hourly",
      priority: 1,
    },
    ...articleUrls,
    ...categoryUrls,
    ...tagUrls,
    ...authorUrls,
    ...staticPages,
  ];
}

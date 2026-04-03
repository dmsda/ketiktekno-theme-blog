import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { EditorialArticleCard } from "@/components/ui/EditorialArticleCard";
import { NewsListItem } from "@/components/ui/NewsListItem";
import { Pagination } from "@/components/ui/Pagination";
import { TrendingList } from "@/components/ui/TrendingList";
import { BRAND_NAME } from "@/lib/brand";
import { getArticlesByTagSlug, getTrendingArticles } from "@/lib/content";
import { buildTagMetadata } from "@/lib/seo";

export const revalidate = 300;

export function generateStaticParams() {
  return [];
}

function parsePage(page: string | string[] | undefined) {
  if (typeof page !== "string") {
    return 1;
  }

  const parsed = Number(page);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 1;
}

function parseSort(sort: string | string[] | undefined): "latest" | "updated" {
  return sort === "updated" ? "updated" : "latest";
}

function formatTagName(slug: string) {
  return slug
    .split("-")
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  return buildTagMetadata(formatTagName(slug), slug);
}

export default async function TagPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ sort?: string | string[]; page?: string | string[] }>;
}) {
  const { slug } = await params;
  const { sort, page } = await searchParams;
  const tagName = formatTagName(slug);
  const currentPage = parsePage(page);
  const sortMode = parseSort(sort);

  const [articleList, trendingArticles] = await Promise.all([
    getArticlesByTagSlug(slug, currentPage, 8, sortMode),
    getTrendingArticles(5),
  ]);

  if (articleList.total === 0) {
    return notFound();
  }

  const featuredArticle = currentPage === 1 ? articleList.items[0] || null : null;
  const listArticles =
    currentPage === 1 ? articleList.items.slice(1) : articleList.items;

  return (
    <div className="container mx-auto px-4 md:px-8 py-8 lg:py-16 max-w-[1280px]">
      <header className="mb-12 border-b border-border pb-10">
        <h1 className="text-4xl md:text-6xl lg:text-[70px] font-black font-heading tracking-tighter mb-4 uppercase flex items-center gap-4">
          <span className="text-muted-foreground text-3xl md:text-5xl">#</span>
          {tagName}
        </h1>
        <p className="text-xl md:text-2xl text-muted-foreground font-heading italic max-w-2xl">
          Menampilkan seluruh publikasi editorial {BRAND_NAME} dengan fokus topik {tagName}.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        <div className="lg:col-span-8 border-r-0 lg:border-r border-border lg:pr-12">
          <div className="flex justify-between items-center mb-10 pb-4 border-b-2 border-foreground">
            <span className="text-[10px] font-bold uppercase tracking-widest text-foreground">
              Urutkan Arsip
            </span>
            <div className="flex gap-6 text-xs font-bold uppercase tracking-wider">
              <Link
                href="?sort=latest"
                className={`${
                  sortMode === "latest"
                    ? "text-foreground border-b border-foreground"
                    : "text-muted-foreground hover:text-foreground transition-colors"
                } pb-1`}
              >
                Terbaru
              </Link>
              <Link
                href="?sort=updated"
                className={`${
                  sortMode === "updated"
                    ? "text-foreground border-b border-foreground"
                    : "text-muted-foreground hover:text-foreground transition-colors"
                } pb-1`}
              >
                Diperbarui
              </Link>
            </div>
          </div>

          <div className="flex flex-col">
            {featuredArticle && (
              <div className="mb-12 pb-12 border-b border-border">
                <EditorialArticleCard article={featuredArticle} featured />
              </div>
            )}

            <div className="flex flex-col border-t border-border mt-[-2px]">
              {listArticles.map((article) => (
                <NewsListItem key={article.slug} article={article} showThumbnail />
              ))}
            </div>

            <Pagination totalPages={articleList.totalPages} />
          </div>
        </div>

        <aside className="lg:col-span-4">
          <div className="sticky top-32">
            <TrendingList articles={trendingArticles} />
          </div>
        </aside>
      </div>
    </div>
  );
}

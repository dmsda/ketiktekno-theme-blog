import Image from "next/image";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EditorialArticleCard } from "@/components/ui/EditorialArticleCard";
import { NewsListItem } from "@/components/ui/NewsListItem";
import { Pagination } from "@/components/ui/Pagination";
import { TrendingList } from "@/components/ui/TrendingList";
import {
  getArticlesByAuthorSlug,
  getAuthorBySlug,
  getTrendingArticles,
} from "@/lib/content";
import { buildAuthorMetadata } from "@/lib/seo";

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

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const author = await getAuthorBySlug(slug);

  if (!author) {
    return {};
  }

  return buildAuthorMetadata(author);
}

export default async function AuthorPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ page?: string | string[] }>;
}) {
  const { slug } = await params;
  const { page } = await searchParams;
  const author = await getAuthorBySlug(slug);

  if (!author) {
    return notFound();
  }

  const currentPage = parsePage(page);
  const [articleList, trendingArticles] = await Promise.all([
    getArticlesByAuthorSlug(slug, currentPage, 8),
    getTrendingArticles(5),
  ]);

  const featuredArticle = currentPage === 1 ? articleList.items[0] || null : null;
  const listArticles =
    currentPage === 1 ? articleList.items.slice(1) : articleList.items;

  return (
    <div className="container mx-auto px-4 md:px-8 py-8 lg:py-16 max-w-[1280px]">
      <header className="mb-12 border-b border-border pb-10">
        <div className="flex flex-col items-center text-center md:flex-row md:items-start md:text-left gap-8">
          {author.avatar ? (
            <div className="relative w-28 h-28 shrink-0 overflow-hidden border border-border">
              <Image
                src={author.avatar.url}
                alt={author.avatar.alt}
                fill
                sizes="112px"
                className="object-cover"
              />
            </div>
          ) : (
            <div className="w-28 h-28 shrink-0 border border-border flex items-center justify-center text-xs font-bold uppercase tracking-widest text-muted-foreground">
              Author
            </div>
          )}

          <div className="flex-1">
            <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-4 inline-block">
              Profil Jurnalis
            </span>
            <h1 className="text-4xl md:text-6xl font-black font-heading tracking-tighter mb-4 text-foreground">
              {author.name}
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed">
              {author.bio}
            </p>
            {author.expertise.length > 0 && (
              <div className="flex flex-wrap justify-center md:justify-start gap-2 mt-6">
                {author.expertise.map((item) => (
                  <span key={item} className="px-3 py-1 border border-border text-[10px] font-bold uppercase tracking-widest text-foreground">
                    {item}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        <div className="lg:col-span-8 border-r-0 lg:border-r border-border lg:pr-12">
          <div className="flex items-center mb-10 pb-4 border-b-2 border-foreground">
            <span className="text-[10px] font-bold uppercase tracking-widest text-foreground">
              Topik Terbitan Publik
            </span>
          </div>

          {articleList.items.length > 0 ? (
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
          ) : (
            <div className="py-20 text-center border border-border bg-muted/30">
              <p className="text-sm font-bold uppercase tracking-widest text-muted-foreground">
                Belum ada artikel dari penulis ini.
              </p>
            </div>
          )}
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

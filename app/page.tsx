import { EditorialArticleCard } from "@/components/ui/EditorialArticleCard";
import { BreakingTicker } from "@/components/ui/BreakingTicker";
import { HeadlineBlock } from "@/components/ui/HeadlineBlock";
import { NewsListItem } from "@/components/ui/NewsListItem";
import { TrendingList } from "@/components/ui/TrendingList";
import { NewsletterForm } from "@/components/ui/NewsletterForm";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Pagination } from "@/components/ui/Pagination";
import { getHomePageData } from "@/lib/content";

function parsePage(page: string | string[] | undefined) {
  if (typeof page !== "string") {
    return 1;
  }

  const parsed = Number(page);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 1;
}

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ page?: string | string[] }>;
}) {
  const params = await searchParams;
  const currentPage = parsePage(params.page);
  const {
    breakingArticles,
    featuredArticle,
    sideArticles,
    latestArticles,
    trendingArticles,
    categorySections,
    totalPages,
  } =
    await getHomePageData(currentPage, 10);

  return (
    <div className="container mx-auto px-4 md:px-8 py-8 lg:py-12 max-w-[1280px]">
      <BreakingTicker articles={breakingArticles} />

      {currentPage === 1 && featuredArticle && (
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 mb-16 border-b border-border pb-16">
          <div className="lg:col-span-8 border-r-0 lg:border-r border-border lg:pr-12">
            <HeadlineBlock article={featuredArticle} />
          </div>
          <div className="lg:col-span-4 flex flex-col">
            <SectionHeader title="Top Stories" />
            <div className="flex flex-col flex-grow mt-[-10px]">
              {sideArticles.map((article) => (
                <NewsListItem key={article.slug} article={article} showThumbnail={false} />
              ))}
            </div>
          </div>
        </section>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 mb-24">
        <div className="lg:col-span-8">
          <SectionHeader
            title={
              currentPage === 1
                ? "Latest News"
                : `Arsip Berita (Halaman ${currentPage})`
            }
          />
          {latestArticles.length > 0 ? (
            <div className="flex flex-col border-t border-border mt-[-26px]">
              {latestArticles.map((article) => (
                <NewsListItem key={article.slug} article={article} showThumbnail />
              ))}
            </div>
          ) : (
            <div className="border border-border px-6 py-16 text-center text-sm uppercase tracking-widest text-muted-foreground">
              Belum ada artikel yang dipublikasikan.
            </div>
          )}

          <Pagination totalPages={totalPages} />

          {currentPage === 1 &&
            categorySections.map((section, index) => (
              <div key={section.category.slug} className={index === 0 ? "my-16" : "mb-0"}>
                <SectionHeader title={section.category.name} href={section.category.href} />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-12">
                  {section.articles.map((article, articleIndex) => (
                    <EditorialArticleCard
                      key={article.slug}
                      article={article}
                      featured={articleIndex === 0}
                    />
                  ))}
                </div>
              </div>
            ))}
        </div>

        <aside className="lg:col-span-4 border-l-0 lg:border-l border-border lg:pl-12">
          <div className="sticky top-24">
            <TrendingList articles={trendingArticles} />
            <div className="mt-16">
              <NewsletterForm />
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

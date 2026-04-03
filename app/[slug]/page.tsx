import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EditorialArticleCard } from "@/components/ui/EditorialArticleCard";
import { ReadingProgressBar } from "@/components/ui/ReadingProgressBar";
import { ShareButtons } from "@/components/ui/ShareButtons";
import { StructuredData } from "@/components/seo/StructuredData";
import { BRAND_NAME } from "@/lib/brand";
import {
  buildArticleJsonLd,
  buildAuthorJsonLd,
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildOrganizationJsonLd,
  formatPublishDate,
  getArticleBySlug,
  getRelatedArticles,
} from "@/lib/content";
import { buildArticleMetadata } from "@/lib/seo";

export const revalidate = 300;

export function generateStaticParams() {
  return [];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);

  if (!article) {
    return {};
  }

  return buildArticleMetadata(article);
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);

  if (!article) {
    return notFound();
  }

  const relatedArticles = await getRelatedArticles(article.category.slug, article.slug, 3);

  return (
    <>
      <StructuredData
        data={[
          buildOrganizationJsonLd(),
          buildAuthorJsonLd(article.author),
          buildArticleJsonLd(article),
          buildBreadcrumbJsonLd(article),
          buildFaqJsonLd(article),
        ]}
      />
      <ReadingProgressBar />
      <article className="container mx-auto px-4 md:px-8 py-10 lg:py-16 max-w-[1280px]">
        <div className="max-w-[800px] mx-auto text-center mb-12">
          <Link
            href={article.category.href}
            className="text-xs font-bold uppercase tracking-widest text-accent hover:underline mb-6 inline-block"
          >
            {article.category.name}
          </Link>
          <h1 className="text-4xl md:text-5xl lg:text-[56px] font-black font-heading leading-[1.1] mb-8">
            {article.title}
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed mb-10 font-heading italic">
            {article.excerpt}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 text-[10px] font-bold uppercase tracking-widest text-muted-foreground border-y border-border py-4">
            <span className="text-foreground">
              <Link href={article.author.href} className="hover:text-accent transition-colors hover:underline">
                Oleh {article.author.name}
              </Link>
            </span>
            <span className="hidden sm:inline text-border">&bull;</span>
            <time>{formatPublishDate(article.publishedAt)}</time>
            <span className="hidden sm:inline text-border">&bull;</span>
            <span className="text-accent italic">
              Diperbarui pada {formatPublishDate(article.updatedAt)}
            </span>
            <span className="hidden sm:inline text-border">&bull;</span>
            <span>{article.readingTimeMinutes} Menit Baca</span>
          </div>
        </div>

        <div className="relative w-full max-w-[1000px] mx-auto aspect-[16/9] md:aspect-[21/9] overflow-hidden mb-16 border border-border">
          <Image
            src={article.featuredImage.url}
            alt={article.featuredImage.alt}
            fill
            sizes="(max-width: 1200px) 100vw, 1000px"
            className="object-cover"
            priority
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="hidden lg:block lg:col-span-2 text-right lg:pr-8">
            <div className="sticky top-32">
              <ShareButtons title={article.title} orientation="vertical" />
            </div>
          </div>

          <div className="lg:col-span-8 lg:pr-8">
            <div className="lg:hidden mb-12 border-b border-border pb-6 overflow-hidden">
              <ShareButtons title={article.title} orientation="horizontal" />
            </div>

            <div className="mb-10 p-6 bg-muted/30 border border-border max-w-[700px] mx-auto">
              <h2 className="text-lg font-bold font-heading mb-3 uppercase tracking-widest text-accent">
                AI Summary
              </h2>
              <p className="text-base text-muted-foreground leading-relaxed font-sans">
                {article.aiSummary}
              </p>
            </div>

            {article.headings.length > 0 && (
              <div className="mb-12 border-y border-border py-8 max-w-[700px] mx-auto">
                <h2 className="font-bold text-lg font-heading mb-4 text-foreground">
                  Daftar Isi Artikel
                </h2>
                <ul className="space-y-3">
                  {article.headings.map((item) => (
                    <li key={item.id} className="relative pl-5">
                      <span className="absolute left-0 top-2.5 w-1.5 h-1.5 bg-accent rounded-full" />
                      <a
                        href={`#${item.id}`}
                        className="text-muted-foreground hover:text-foreground hover:underline transition-colors text-base font-medium font-sans block leading-snug"
                      >
                        {item.text}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div
              dangerouslySetInnerHTML={{ __html: article.contentHtml }}
              className="max-w-[700px] mx-auto prose prose-neutral prose-lg dark:prose-invert max-w-none prose-headings:font-heading prose-headings:font-black prose-p:font-sans prose-p:text-[19px] prose-p:leading-[1.8] prose-h2:border-b prose-h2:border-border prose-h2:pb-4 prose-h2:mt-12 prose-h2:mb-6 prose-h3:mt-8 prose-h3:mb-4 prose-a:text-accent hover:prose-a:underline prose-li:marker:text-accent prose-blockquote:border-l-[6px] prose-blockquote:border-foreground prose-blockquote:pl-6 prose-blockquote:italic prose-blockquote:font-heading prose-blockquote:text-2xl prose-blockquote:my-10"
            />

            {article.faq.length > 0 && (
              <div className="max-w-[700px] mx-auto mt-16 pt-12 border-t-[8px] border-foreground">
                <h2 className="text-3xl font-black font-heading mb-8">
                  FAQ &amp; Pertanyaan Populer
                </h2>
                <div className="space-y-6">
                  {article.faq.map((faq) => (
                    <div key={faq.question} className="border border-border p-6 hover:border-accent transition-colors bg-muted/30">
                      <h3 className="text-xl font-bold font-heading mb-3">{faq.question}</h3>
                      <p className="text-muted-foreground text-base leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="max-w-[700px] mx-auto mt-16 border-t border-border pt-8">
              <div className="flex flex-col items-center text-center sm:flex-row sm:items-start sm:text-left gap-6">
                {article.author.avatar ? (
                  <div className="relative w-20 h-20 shrink-0 overflow-hidden border border-border">
                    <Image
                      src={article.author.avatar.url}
                      alt={article.author.avatar.alt}
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  </div>
                ) : (
                  <div className="w-20 h-20 shrink-0 border border-border flex items-center justify-center text-xs font-bold uppercase tracking-widest text-muted-foreground">
                    EEAT
                  </div>
                )}
                <div className="flex-1">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-3">
                    Tentang Penulis
                  </p>
                  <h2 className="text-2xl font-black font-heading mb-3">
                    <Link href={article.author.href} className="hover:text-accent transition-colors">
                      {article.author.name}
                    </Link>
                  </h2>
                  <p className="text-base text-muted-foreground leading-relaxed mb-4">
                    {article.author.bio}
                  </p>
                  {article.author.expertise.length > 0 && (
                    <div className="flex flex-wrap justify-center sm:justify-start gap-2 mb-4">
                      {article.author.expertise.map((item) => (
                        <span key={item} className="px-3 py-1 border border-border text-[10px] font-bold uppercase tracking-widest text-foreground">
                          {item}
                        </span>
                      ))}
                    </div>
                  )}
                  {article.author.socialLinks.length > 0 && (
                    <div className="flex flex-wrap justify-center sm:justify-start gap-4 text-[10px] font-bold uppercase tracking-widest">
                      {article.author.socialLinks.map((item) => (
                        <a
                          key={`${article.author.slug}-${item.label}`}
                          href={item.url}
                          target="_blank"
                          rel="noreferrer"
                          className="text-accent hover:text-foreground transition-colors"
                        >
                          {item.label}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {article.keywords.length > 0 && (
              <div className="mt-16 pt-8 border-t border-border flex flex-wrap gap-4 items-center justify-between text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                <div className="flex gap-2 flex-wrap text-foreground">
                  {article.keywords.map((keyword) => (
                    <Link
                      key={keyword}
                      href={`/tag/${keyword.toLowerCase().replace(/\s+/g, "-")}`}
                      className="px-3 py-1 border border-border hover:bg-accent hover:text-white hover:border-accent transition-colors"
                    >
                      #{keyword}
                    </Link>
                  ))}
                </div>
                <div>&copy; {new Date().getFullYear()} {BRAND_NAME}</div>
              </div>
            )}
          </div>
        </div>

        {relatedArticles.length > 0 && (
          <div className="max-w-[1280px] mx-auto mt-24 border-t-2 border-foreground pt-12">
            <h2 className="text-2xl font-black font-heading tracking-tighter mb-8 uppercase">
              Pilihan Editor
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {relatedArticles.map((item) => (
                <EditorialArticleCard key={item.slug} article={item} />
              ))}
            </div>
          </div>
        )}
      </article>
    </>
  );
}

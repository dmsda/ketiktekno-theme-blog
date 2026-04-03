import Image from "next/image";
import Link from "next/link";
import type { CmsArticle } from "@/lib/content";
import { CategoryBadge } from "./CategoryBadge";

interface ArticleCardProps {
  article: CmsArticle;
  variant?: "large" | "medium" | "small";
}

export function ArticleCard({ article, variant = "medium" }: ArticleCardProps) {
  if (variant === "large") {
    return (
      <article className="group relative flex flex-col justify-end overflow-hidden rounded-2xl bg-muted aspect-[4/3] md:aspect-[16/9] lg:aspect-[2/1]">
        <Image src={article.featuredImage.url} alt={article.featuredImage.alt} fill sizes="(max-width: 1200px) 100vw, 1200px" className="object-cover transition-transform duration-500 group-hover:scale-105" priority />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
        <div className="relative p-6 md:p-8 z-10 w-full lg:w-3/4">
          <CategoryBadge category={article.category} />
          <Link href={article.href}>
            <h2 className="text-white text-2xl md:text-4xl font-bold mt-4 mb-2 font-heading leading-tight group-hover:text-blue-200 transition-colors">
              {article.title}
            </h2>
          </Link>
          <div className="flex items-center text-gray-300 text-sm gap-4 mt-4">
            <span>{article.author.name}</span>
            <span>&bull;</span>
            <span>{new Date(article.publishedAt).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" })}</span>
          </div>
        </div>
      </article>
    );
  }

  if (variant === "small") {
    return (
      <article className="group flex gap-4 items-center">
        <Link href={article.href} className="shrink-0 relative w-24 h-24 sm:w-32 sm:h-32 rounded-xl overflow-hidden bg-muted">
          <Image src={article.featuredImage.url} alt={article.featuredImage.alt} fill sizes="(max-width: 768px) 30vw, 150px" className="object-cover transition-transform duration-500 group-hover:scale-105" />
        </Link>
        <div className="flex flex-col justify-center">
          <Link href={article.category.href} className="text-accent text-xs font-bold uppercase tracking-wider mb-1 hover:underline">
            {article.category.name}
          </Link>
          <Link href={article.href}>
            <h3 className="text-base sm:text-lg font-bold font-heading leading-snug group-hover:text-accent transition-colors line-clamp-2">
              {article.title}
            </h3>
          </Link>
          <div className="text-muted-foreground text-xs mt-2">
            {new Date(article.publishedAt).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" })}
          </div>
        </div>
      </article>
    );
  }

  // Medium
  return (
    <article className="group flex flex-col h-full">
      <Link href={article.href} className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden mb-4 bg-muted">
        <Image src={article.featuredImage.url} alt={article.featuredImage.alt} fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
      </Link>
      <div className="flex flex-col flex-grow">
        <div className="flex items-center gap-2">
           <CategoryBadge category={article.category} />
        </div>
        <Link href={article.href} className="mt-3 inline-block">
          <h3 className="text-xl font-bold font-heading leading-snug group-hover:text-accent transition-colors line-clamp-2">
            {article.title}
          </h3>
        </Link>
        <p className="text-muted-foreground mt-2 line-clamp-2 text-sm flex-grow">
          {article.excerpt}
        </p>
        <div className="flex items-center text-muted-foreground text-xs gap-3 mt-4 pt-4 border-t border-border">
          <span className="font-medium text-foreground">{article.author.name}</span>
          <span>&bull;</span>
          <span>{new Date(article.publishedAt).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" })}</span>
        </div>
      </div>
    </article>
  );
}

import Link from "next/link";
import type { CmsArticle } from "@/lib/content";
import Image from "next/image";

interface NewsListItemProps {
  article: CmsArticle;
  showThumbnail?: boolean;
}

export function NewsListItem({ article, showThumbnail = false }: NewsListItemProps) {
  return (
    <article className="group py-5 border-b border-border last:border-0 flex gap-4 items-center">
      <div className="flex-grow flex flex-col justify-center">
        <div className="flex items-baseline gap-3 mb-2">
          <Link href={article.category.href} className="text-[10px] font-bold uppercase tracking-widest text-accent hover:underline">
            {article.category.name}
          </Link>
          <time className="text-[10px] uppercase font-bold text-muted-foreground tracking-wider">
             <Link href={article.author.href} className="hover:text-foreground transition-colors hover:underline">Oleh {article.author.name}</Link> &bull; {new Date(article.publishedAt).toLocaleDateString("id-ID", { day: "2-digit", month: "short" })}
          </time>
        </div>
        <Link href={article.href}>
          <h3 className="text-base md:text-xl font-bold font-heading leading-tight group-hover:text-muted-foreground transition-colors">
            {article.title}
          </h3>
        </Link>
      </div>
      {showThumbnail && (
        <Link href={article.href} className="shrink-0 relative w-20 h-20 sm:w-28 sm:h-28 overflow-hidden border border-border mt-1">
          <Image src={article.featuredImage.url} alt={article.featuredImage.alt} fill sizes="150px" className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
        </Link>
      )}
    </article>
  );
}

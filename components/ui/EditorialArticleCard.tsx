import Image from "next/image";
import Link from "next/link";
import type { CmsArticle } from "@/lib/content";

interface EditorialArticleCardProps {
  article: CmsArticle;
  featured?: boolean;
}

export function EditorialArticleCard({ article, featured = false }: EditorialArticleCardProps) {
  return (
    <article className="group flex flex-col h-full border-t border-border pt-4">
      <div className="flex flex-col flex-grow">
        <Link href={article.category.href} className="text-[10px] font-bold uppercase tracking-widest text-accent hover:underline mb-2 md:mb-3 inline-block w-fit">
          {article.category.name}
        </Link>
        <Link href={article.href} className="group block mb-3 md:mb-4">
          <h3 className={`font-black font-heading tracking-tighter text-foreground group-hover:underline ${featured ? 'text-2xl md:text-3xl' : 'text-xl'}`}>
            {article.title}
          </h3>
        </Link>
        <span className="mt-auto mb-5 text-[10px] font-bold text-muted-foreground uppercase tracking-widest block border-t border-border pt-4">
          <Link href={article.author.href} className="hover:text-foreground transition-colors hover:underline">Oleh {article.author.name}</Link> &bull; {new Date(article.publishedAt).toLocaleDateString('id-ID', {day: 'numeric', month: 'short', year: 'numeric'})}
        </span>
      </div>
      <Link href={article.href} className="relative w-full aspect-[3/2] overflow-hidden mb-4 border border-border">
        <Image src={article.featuredImage.url} alt={article.featuredImage.alt} fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
      </Link>
      <p className="text-muted-foreground leading-relaxed text-sm flex-grow font-sans line-clamp-3">
        {article.excerpt}
      </p>
    </article>
  );
}

import Image from "next/image";
import Link from "next/link";
import type { CmsArticle } from "@/lib/content";

interface HeadlineBlockProps {
  article: CmsArticle;
}

export function HeadlineBlock({ article }: HeadlineBlockProps) {
  return (
    <article className="group flex flex-col pt-2">
      <Link href={article.category.href} className="mb-4 text-xs font-bold uppercase tracking-widest text-accent hover:underline">
        {article.category.name}
      </Link>
      <Link href={article.href}>
        <h2 className="text-4xl md:text-5xl lg:text-[54px] font-black font-heading leading-[1.1] mb-6 group-hover:text-muted-foreground transition-colors">
          {article.title}
        </h2>
      </Link>
      <p className="text-base md:text-lg text-muted-foreground leading-relaxed mb-6 font-sans max-w-3xl">
        {article.excerpt}
      </p>
      <div className="relative w-full aspect-[16/9] mb-4 overflow-hidden border border-border">
        <Image
          src={article.featuredImage.url}
          alt={article.featuredImage.alt}
          fill
          sizes="(max-width: 1200px) 100vw, 800px"
          className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          loading="eager"
        />
      </div>
      <div className="flex items-center text-[10px] font-bold tracking-widest uppercase text-muted-foreground mt-2">
        <span>By {article.author.name}</span>
        <span className="mx-2 text-border">&bull;</span>
        <time>{new Date(article.publishedAt).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" })}</time>
      </div>
    </article>
  );
}

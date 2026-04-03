import Link from "next/link";
import type { CmsArticle } from "@/lib/content";

interface TrendingListProps {
  articles: CmsArticle[];
  title?: string;
}

export function TrendingList({ articles, title = "Sorotan Terkini" }: TrendingListProps) {
  return (
    <div className="flex flex-col">
      <h3 className="font-bold text-xs tracking-widest uppercase mb-4 text-foreground border-b border-foreground pb-3 flex items-center gap-2">
        <span className="w-2 h-2 bg-accent inline-block"></span>
        {title}
      </h3>
      {articles.map((article, index) => (
        <div key={article.slug} className="group flex gap-4 items-start py-4 border-b border-border last:border-0">
          <span className="text-2xl font-bold text-border group-hover:text-accent transition-colors font-sans shrink-0 tabular-nums w-6 leading-none mt-1">
            {index + 1}
          </span>
          <div>
            <Link href={article.href}>
              <h4 className="text-base font-bold font-heading leading-snug group-hover:text-muted-foreground transition-colors">
                {article.title}
              </h4>
            </Link>
          </div>
        </div>
      ))}
    </div>
  );
}

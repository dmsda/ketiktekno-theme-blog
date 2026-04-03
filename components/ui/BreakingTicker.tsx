import Link from "next/link";
import type { CmsArticle } from "@/lib/content";

type BreakingTickerProps = {
  articles: CmsArticle[];
};

export function BreakingTicker({ articles }: BreakingTickerProps) {
  if (articles.length === 0) {
    return (
      <div className="flex items-center gap-4 py-3 border-y border-border mb-8 overflow-hidden whitespace-nowrap relative">
        <span className="bg-accent text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 flex-shrink-0 z-10 relative">
          Breaking
        </span>
        <p className="text-[11px] uppercase font-bold tracking-widest text-foreground">
          Belum ada breaking headline yang dipublikasikan.
        </p>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-4 py-3 border-y border-border mb-8 overflow-hidden whitespace-nowrap relative">
      <span className="bg-accent text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 flex-shrink-0 z-10 relative">
        Breaking
      </span>
      <div className="flex-grow overflow-hidden relative h-5 group">
        <div className="inline-flex items-center gap-4 text-[11px] uppercase font-bold tracking-widest text-foreground animate-marquee group-hover:[animation-play-state:paused] absolute whitespace-nowrap top-0 w-max pr-[30vw]">
          {articles.map((article, index) => (
            <span key={article.slug} className="inline-flex items-center gap-4">
              <Link
                href={article.href}
                className="hover:text-accent transition-colors"
              >
                {article.title}
              </Link>
              {index < articles.length - 1 && (
                <span className="text-border" aria-hidden="true">
                  /
                </span>
              )}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

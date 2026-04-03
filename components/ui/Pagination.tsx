"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";

interface PaginationProps {
  totalPages: number;
}

export function Pagination({ totalPages }: PaginationProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const currentPage = Number(searchParams.get("page")) || 1;

  if (totalPages <= 1) return null;

  const createPageURL = (pageNumber: number | string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("page", pageNumber.toString());
    return `${pathname}?${params.toString()}`;
  };

  return (
    <div className="flex justify-center flex-wrap gap-2 mt-16 pt-8 border-t border-border">
      <Link href={createPageURL(currentPage - 1)} className={`px-4 py-2 border border-border text-xs font-bold uppercase tracking-widest ${currentPage <= 1 ? "pointer-events-none opacity-50" : "hover:bg-foreground hover:text-background transition-colors"}`}>
        Prev
      </Link>
      
      {Array.from({ length: totalPages }).map((_, i) => {
        const page = i + 1;
        const isActive = page === currentPage;
        
        // Show first, last, current, and adjacent pages
        if (page === 1 || page === totalPages || (page >= currentPage - 1 && page <= currentPage + 1)) {
          return (
            <Link key={page} href={createPageURL(page)} className={`px-4 py-2 border border-border text-xs font-bold uppercase tracking-widest transition-colors ${isActive ? "bg-foreground text-background" : "hover:bg-foreground hover:text-background"}`}>
              {page}
            </Link>
          );
        }
        
        // Render ellipses
        if (page === currentPage - 2 || page === currentPage + 2) {
          return <span key={page} className="px-4 py-2 text-xs font-bold text-muted-foreground pointer-events-none">...</span>;
        }
        
        return null;
      })}

      <Link href={createPageURL(currentPage + 1)} className={`px-4 py-2 border border-border text-xs font-bold uppercase tracking-widest ${currentPage >= totalPages ? "pointer-events-none opacity-50" : "hover:bg-foreground hover:text-background transition-colors"}`}>
        Next
      </Link>
    </div>
  );
}

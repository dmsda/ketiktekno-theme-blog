import Link from "next/link";
import type { CmsCategory } from "@/lib/content";

interface CategoryBadgeProps {
  category: CmsCategory;
}

export function CategoryBadge({ category }: CategoryBadgeProps) {
  return (
    <Link href={category.href}>
      <span className="inline-block px-3 py-1 text-xs font-semibold bg-foreground text-background rounded-full hover:bg-accent hover:text-white transition-all duration-300">
        {category.name}
      </span>
    </Link>
  );
}

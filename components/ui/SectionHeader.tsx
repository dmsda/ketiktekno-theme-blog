import Link from "next/link";
import React from "react";

interface SectionHeaderProps {
  title: string;
  href?: string;
  className?: string;
  accent?: boolean;
}

export function SectionHeader({ title, href, className = "", accent = false }: SectionHeaderProps) {
  const content = (
    <h3 className={`font-bold text-xs tracking-widest uppercase mb-6 flex items-center justify-between pb-2 border-b-2 ${accent ? 'border-accent text-accent' : 'border-foreground text-foreground'} ${className}`}>
      <span>{title}</span>
      {href && <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors group-hover:text-foreground">Lihat &rarr;</span>}
    </h3>
  );

  if (href) {
    return (
      <Link href={href} className="group block outline-none">
        {content}
      </Link>
    );
  }

  return content;
}

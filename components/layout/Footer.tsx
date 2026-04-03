import Link from "next/link";
import { BRAND_META_DESCRIPTION, BRAND_NAME } from "@/lib/brand";
import type { CmsCategory } from "@/lib/content";

type FooterProps = {
  categories: CmsCategory[];
};

export function Footer({ categories }: FooterProps) {
  return (
    <footer className="border-t border-border bg-background pt-16 pb-8 mt-24">
      <div className="container mx-auto max-w-[1280px] px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-x-12 gap-y-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="text-3xl font-black font-heading tracking-tighter uppercase mb-6 inline-block">
              {BRAND_NAME.toUpperCase()}<span className="text-accent">.</span>
            </Link>
            <p className="text-muted-foreground text-sm max-w-sm leading-relaxed font-sans mt-2">
              {BRAND_META_DESCRIPTION}
            </p>
          </div>
          <div>
            <h4 className="font-bold text-xs tracking-widest uppercase mb-6 text-foreground border-b border-border pb-2 inline-block">Sektor</h4>
            <ul className="space-y-3 text-sm font-bold">
              {categories.map((category) => (
                <li key={category.slug}>
                  <Link href={category.href} className="text-muted-foreground hover:text-foreground transition-colors">
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-xs tracking-widest uppercase mb-6 text-foreground border-b border-border pb-2 inline-block">Korporasi</h4>
            <ul className="space-y-3 text-sm font-bold">
              <li><Link href="/about" className="text-muted-foreground hover:text-foreground transition-colors">Tentang Kami</Link></li>
              <li><Link href="/manifesto" className="text-muted-foreground hover:text-foreground transition-colors">Manifesto Editorial</Link></li>
              <li><Link href="/contact" className="text-muted-foreground hover:text-foreground transition-colors">Kontak Redaksi</Link></li>
              <li><Link href="/careers" className="text-muted-foreground hover:text-foreground transition-colors">Karir</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-muted-foreground font-bold uppercase tracking-widest gap-4 md:gap-0">
          <p>&copy; {new Date().getFullYear()} {BRAND_NAME} Media. Hak Cipta Dilindungi.</p>
          <div className="flex gap-8">
            <Link href="/privacy" className="hover:text-foreground transition-colors">Kebijakan Privasi</Link>
            <Link href="/terms" className="hover:text-foreground transition-colors">Syarat & Ketentuan</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

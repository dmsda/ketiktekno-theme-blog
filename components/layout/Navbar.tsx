"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Search, Menu, X } from "lucide-react";
import { DarkModeToggle } from "@/components/ui/DarkModeToggle";
import { BRAND_NAME } from "@/lib/brand";
import type { CmsCategory, SearchResultItem } from "@/lib/content";

type NavbarProps = {
  categories: CmsCategory[];
  searchIndex: SearchResultItem[];
};

export function Navbar({ categories, searchIndex }: NavbarProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const searchResults =
    normalizedQuery.length < 3
      ? []
      : searchIndex
          .filter((item) =>
            [item.title, item.categoryName, item.excerpt]
              .join(" ")
              .toLowerCase()
              .includes(normalizedQuery)
          )
          .slice(0, 4);

  // Prevent background scroll when menu or search is open
  useEffect(() => {
    if (isMobileMenuOpen || isSearchOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => { document.body.style.overflow = "unset"; };
  }, [isMobileMenuOpen, isSearchOpen]);

  // Handle escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsSearchOpen(false);
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <>
      <header className={`fixed top-0 z-50 w-full bg-background border-b border-border transition-transform ${isSearchOpen ? '-translate-y-full' : 'translate-y-0'}`}>
        <div className="container mx-auto max-w-[1280px] px-4 md:px-8 h-16 flex items-center justify-between relative z-50 bg-background">
          <div className="flex items-center gap-12">
            {/* Logo */}
            <Link href="/" className="text-2xl font-black font-heading tracking-tighter uppercase relative group" onClick={() => setIsMobileMenuOpen(false)}>
              {BRAND_NAME.toUpperCase()}<span className="text-accent ml-0.5 relative top-[-4px]">.</span>
            </Link>
            
            {/* Desktop Menu */}
            <nav className="hidden md:flex gap-8 items-center font-bold text-xs tracking-widest">
              {categories.map((category) => (
                <Link key={category.slug} href={category.href} className="text-muted-foreground hover:text-foreground transition-colors uppercase border-b-[3px] border-transparent hover:border-foreground py-[22px] group relative">
                  {category.name}
                </Link>
              ))}
            </nav>
          </div>
          
          <div className="flex items-center gap-4">
            <button 
              aria-label="Cari Berita" 
              className="text-foreground hover:text-accent transition-colors"
              onClick={() => setIsSearchOpen(true)}
            >
              <Search size={20} className="w-5 h-5 md:w-[22px] md:h-[22px]" strokeWidth={2.5} />
            </button>
            
            <div className="h-4 w-px bg-border mx-1 md:mx-2" />
            <DarkModeToggle />
            
            {/* Mobile Menu Toggle */}
            <button 
              className="md:hidden text-foreground hover:text-accent ml-2 relative z-[70] transition-transform active:scale-95" 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label={isMobileMenuOpen ? "Tutup menu" : "Buka menu"}
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? <X size={28} strokeWidth={2} /> : <Menu size={28} strokeWidth={2} />}
            </button>
          </div>
        </div>

        {/* Slide-in Drawer Mobile Navigation */}
        <>
          {/* Overlay */}
          <div 
            className={`fixed inset-0 bg-black/60 z-[40] transition-opacity duration-300 md:hidden backdrop-blur-sm ${isMobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
            onClick={() => setIsMobileMenuOpen(false)}
            aria-hidden="true"
          />

          {/* Drawer */}
          <div 
            className={`fixed top-0 left-0 w-[85%] max-w-[320px] h-screen bg-background z-[60] shadow-2xl transition-transform duration-300 ease-in-out md:hidden flex flex-col pt-24 px-8 border-r border-border overflow-y-auto ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}
            role="dialog"
            aria-modal="true"
          >
            <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-6 inline-block border-b border-border pb-2">Kategori Editorial</span>
            <nav className="flex flex-col gap-2">
              {categories.map((category) => (
                <Link 
                  key={category.slug} 
                  href={category.href} 
                  className="text-foreground font-heading text-3xl font-black uppercase tracking-tighter py-3 border-b border-border/50 hover:text-accent hover:pl-2 transition-all"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {category.name}
                </Link>
              ))}
            </nav>
            
            <div className="mt-auto mb-10 pt-8 border-t border-border flex flex-col gap-5">
               <Link href="/about" className="text-muted-foreground hover:text-foreground font-bold text-xs uppercase tracking-widest transition-colors flex items-center gap-2"><span>Tentang Kami</span></Link>
               <Link href="/manifesto" className="text-muted-foreground hover:text-foreground font-bold text-xs uppercase tracking-widest transition-colors flex items-center gap-2"><span>Manifesto Editorial</span></Link>
               <Link href="#newsletter" onClick={() => setIsMobileMenuOpen(false)} className="text-accent hover:text-foreground font-bold text-xs uppercase tracking-widest transition-colors mt-2 p-3 border border-border bg-muted/30 text-center">Berlangganan &rarr;</Link>
            </div>
          </div>
        </>
      </header>

      {/* Full Screen Search Overlay */}
      {isSearchOpen && (
        <div 
          className="fixed inset-0 bg-background/95 backdrop-blur-md z-[100] p-4 md:p-8 flex flex-col transition-opacity duration-300 overflow-y-auto"
          role="dialog"
          aria-modal="true"
        >
          <div className="container mx-auto max-w-[1280px] w-full flex items-center justify-between border-b-2 border-foreground pb-4 mb-12 mt-4 md:mt-8">
            <input 
              type="text" 
              placeholder="Cari artikel..." 
              autoFocus
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-transparent text-3xl md:text-5xl lg:text-7xl font-black font-heading tracking-tighter outline-none focus:outline-none placeholder:text-muted-foreground/30 text-foreground"
            />
            <button 
              className="text-foreground hover:text-accent ml-4 shrink-0 transition-transform active:scale-95"
              onClick={() => setIsSearchOpen(false)}
              aria-label="Tutup Pencarian"
            >
              <X className="w-8 h-8 md:w-10 md:h-10" strokeWidth={2} />
            </button>
          </div>
          
          <div className="container mx-auto max-w-[1280px] w-full grid grid-cols-1 md:grid-cols-4 gap-12">
             <div className="md:col-span-1">
                <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-4 inline-block border-b border-border pb-2 w-full">Pencarian Populer</span>
                <ul className="flex flex-col gap-4 font-bold text-sm uppercase tracking-wider">
                   {categories.map((category) => (
                      <li key={`search-${category.slug}`}>
                        <Link href={category.href} onClick={() => setIsSearchOpen(false)} className="text-muted-foreground hover:text-accent transition-colors">{category.name}</Link>
                      </li>
                   ))}
                </ul>
             </div>
             <div className="md:col-span-3">
                <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-4 inline-block border-b border-border pb-2 w-full">Hasil Pencarian</span>
                
                {searchQuery.trim().length < 3 ? (
                  <div className="py-20 text-muted-foreground/50 text-center border border-border border-dashed font-sans">
                    Masukkan setidaknya 3 karakter untuk memuat hasil dari arsip...
                  </div>
                ) : searchResults.length > 0 ? (
                  <ul className="flex flex-col gap-6">
                    {searchResults.map((res) => (
                      <li key={`res-${res.href}`}>
                        <Link href={res.href} onClick={() => setIsSearchOpen(false)} className="group block">
                           <h4 className="font-heading font-black text-xl group-hover:underline text-foreground tracking-tight">{res.title}</h4>
                           <p className="text-sm text-accent font-bold uppercase tracking-widest mt-2">{res.categoryName}</p>
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="py-20 text-muted-foreground/50 text-center border border-border border-dashed font-sans">
                    Tidak ada hasil ditemukan untuk &ldquo;{searchQuery}&rdquo;. Coba kata kunci lain.
                  </div>
                )}
             </div>
          </div>
        </div>
      )}
    </>
  );
}

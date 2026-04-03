import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container mx-auto px-4 py-24 flex flex-col items-center justify-center min-h-[70vh] text-center max-w-[1280px]">
      <div className="border border-border p-12 md:p-20 bg-background max-w-2xl w-full">
        <h1 className="text-3xl md:text-5xl font-black font-heading tracking-tighter text-foreground mb-4 uppercase">
          Halaman Tidak Ditemukan
        </h1>
        <div className="w-16 h-[3px] bg-accent mx-auto mb-8" />
        <p className="text-muted-foreground font-sans leading-relaxed mb-10 max-w-md mx-auto text-lg">
          Arsip editorial yang Anda tuju mungkin telah diturunkan, dipindahkan, atau Anda menggunakan tautan lama. Kami menyarankan Anda kembali ke halaman utama untuk mendapatkan laporan terkini.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="/" className="px-8 py-4 bg-foreground text-background font-bold text-xs uppercase tracking-widest hover:bg-accent hover:text-white transition-colors w-full sm:w-auto text-center border border-foreground border-l-0">
            Kembali ke Homepage
          </Link>
          <Link href="/category/ai" className="px-8 py-4 bg-transparent border border-border text-foreground font-bold text-xs uppercase tracking-widest hover:border-foreground hover:bg-muted/10 transition-colors w-full sm:w-auto text-center">
            Lihat Berita Terbaru
          </Link>
        </div>
      </div>
    </div>
  );
}

import { BRAND_CONTACT, BRAND_NAME } from "@/lib/brand";

export default function CareersPage() {
  return (
    <div className="container mx-auto px-4 py-16 max-w-[1280px]">
      <article className="prose prose-neutral prose-lg dark:prose-invert max-w-[700px] mx-auto prose-headings:font-heading prose-headings:font-black prose-p:font-sans prose-p:text-[19px] prose-p:leading-[1.8]">
        <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground border-b border-border pb-2 inline-block mb-8">Rekrutmen {BRAND_NAME}</span>
        <h1 className="text-4xl md:text-5xl lg:text-[56px] leading-[1.1]">Berkarir Bersama Kami</h1>
        <p className="lead text-xl md:text-2xl text-muted-foreground font-heading italic mb-12">
          Kami mencari individu dengan obsesi terhadap jurnalisme presisi, arsitektur data, dan estetika desain murni.
        </p>

        <p>Saat ini tidak ada lowongan (*openings*) yang aktif. Kami merekrut secara spesifik, berbasis undangan untuk biro intelijen data dan reporter teknologi.</p>
        <p>Meskipun demikian, kami selalu menyimpan portofolio talenta luar biasa. Kirimkan resume Anda ke <strong>{BRAND_CONTACT.careersEmail}</strong>.</p>
      </article>
    </div>
  );
}

import { BRAND_NAME } from "@/lib/brand";

export default function ManifestoPage() {
  return (
    <div className="container mx-auto px-4 md:px-8 py-16 max-w-[1280px]">
      <article className="prose prose-neutral prose-lg dark:prose-invert max-w-[700px] mx-auto prose-headings:font-heading prose-headings:font-black prose-p:font-sans prose-p:text-[19px] prose-p:leading-[1.8] prose-blockquote:border-foreground prose-blockquote:font-heading prose-blockquote:text-2xl prose-blockquote:italic">
        <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground border-b border-border pb-2 inline-block mb-8">Dokumen Korporasi</span>
        <h1 className="text-4xl md:text-5xl lg:text-[56px] leading-[1.1]">Manifesto Editorial</h1>
        <p className="lead text-xl md:text-2xl text-muted-foreground font-heading italic mb-12">
          Integritas intelektual di atas algoritma. Kami percaya bahwa teknologi harus dipahami, bukan sekadar dipuja.
        </p>

        <h2>1. Independensi Nirkompromi</h2>
        <p>
          {BRAND_NAME} didirikan atas dasar satu janji fundamental: objektivitas. Di tengah lautan media yang dikepung oleh modal ventura dan pabrikan raksasa, kami menolak untuk menjadi mesin humas industri teknologi. Laporan kami ditopang oleh metrik keras, bukan rilis pers.
        </p>

        <h2>2. Data adalah Raja</h2>
        <p>
          Kami mendemokratisasi akses ke wawasan teknologi presisi. Opini dapat diperdebatkan, tetapi data menuntut ketaatan. Setiap ulasan perangkat, tren startup, dan pergerakan investasi yang kami sampaikan harus melewati verifikasi empiris atau tidak akan pernah diterbitkan.
        </p>

        <h2>3. Signal, Bukan Noise</h2>
        <blockquote>
          &ldquo;Tugas jurnalisme modern bukan mencari informasi, namun menyaring informasi.&rdquo;
        </blockquote>
        <p>
          Siklus berita bergantian setiap menit. Target kami bukan menjadi yang paling cepat menghidangkan setiap serpihan rumor, melainkan menjadi penafsir otoritatif yang menerjemahkan apa signifikansi berita tersebut bagi Anda—dalam spektrum investasi, arsitektur karir, atau geopolitik siber.
        </p>

        <h2>4. Estetika yang Memuliakan Pembaca</h2>
        <p>
          Ruang digital telah dicemari oleh navigasi labirin dan polusi visual berlebihan demi mengelabui waktu layang (bounce rate). Kami membenci friksi. Pengalaman pembaca di {BRAND_NAME} diperlakukan dengan penghormatan setara terhadap institusi cetak kelas atas. Minimalis, tajam, dan dikalibrasi hanya untuk menyoroti esensi konten.
        </p>
      </article>
    </div>
  );
}

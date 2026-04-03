import { BRAND_CONTACT, BRAND_NAME } from "@/lib/brand";

export default function ContactPage() {
  return (
    <div className="container mx-auto px-4 py-16 max-w-[1280px]">
      <article className="prose prose-neutral prose-lg dark:prose-invert max-w-[700px] mx-auto prose-headings:font-heading prose-headings:font-black prose-p:font-sans prose-p:text-[19px] prose-p:leading-[1.8]">
        <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground border-b border-border pb-2 inline-block mb-8">Informasi Kontak</span>
        <h1 className="text-4xl md:text-5xl lg:text-[56px] leading-[1.1]">Kontak Redaksi</h1>
        <p className="lead text-xl md:text-2xl text-muted-foreground font-heading italic mb-12">
          Kami menyambut komunikasi terbuka. Silakan hubungi departemen yang relevan untuk memastikan pesan Anda diterima dengan tepat.
        </p>

        <h2>Meja Redaksi (Editorial Desk)</h2>
        <p>
          Untuk *tip-off* investigatif, liputan mendalam, *press release*, atau kiriman opini (op-ed). Kerahasiaan narasumber dijamin mutlak.
        </p>
        <p><strong>Email:</strong> {BRAND_CONTACT.editorialEmail}</p>

        <h2>Kemitraan Komersial</h2>
        <p>
          Untuk permintaan *Media Kit*, sponsor publikasi buletin, integrasi kampanye korporasi, dan advertorial.
        </p>
        <p><strong>Email:</strong> {BRAND_CONTACT.businessEmail}</p>

        <h2>Alamat Surat-Menyurat</h2>
        <p>
          <strong>{BRAND_NAME} Editorial Desk</strong><br />
          Gedung Teknologi Nusantara Lt. 14<br />
          Jl. Jend. Sudirman Kav. 52-53, Jakarta Selatan<br />
          DKI Jakarta, 12190
        </p>
      </article>
    </div>
  );
}

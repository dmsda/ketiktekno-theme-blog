import {
  BRAND_ABOUT_PARAGRAPHS,
  BRAND_NAME,
  BRAND_POSITIONING_STATEMENT,
} from "@/lib/brand";

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 md:px-8 py-16 max-w-[1280px]">
      <article className="prose prose-neutral prose-lg dark:prose-invert max-w-[700px] mx-auto prose-headings:font-heading prose-headings:font-black prose-p:font-sans prose-p:text-[19px] prose-p:leading-[1.8]">
        <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground border-b border-border pb-2 inline-block mb-8">
          Identitas Perusahaan
        </span>
        <h1 className="text-4xl md:text-5xl lg:text-[56px] leading-[1.1]">
          Tentang {BRAND_NAME}
        </h1>
        <p className="lead text-xl md:text-2xl text-muted-foreground font-heading italic mb-12">
          {BRAND_POSITIONING_STATEMENT}
        </p>

        {BRAND_ABOUT_PARAGRAPHS.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </article>
    </div>
  );
}

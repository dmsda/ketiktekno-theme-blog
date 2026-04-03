import { sanitizeJsonLd } from "@/lib/content";

type StructuredDataProps = {
  data: Record<string, unknown> | Array<Record<string, unknown> | null>;
};

export function StructuredData({ data }: StructuredDataProps) {
  const payload = Array.isArray(data)
    ? data.filter((item): item is Record<string, unknown> => item !== null)
    : [data];

  return (
    <>
      {payload.map((item, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: sanitizeJsonLd(item),
          }}
        />
      ))}
    </>
  );
}

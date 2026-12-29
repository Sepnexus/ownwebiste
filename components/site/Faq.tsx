import JsonLd from "./JsonLd";

export type FaqItem = { q: string; a: string };

/** The design's FAQ list, plus the same questions as FAQPage data for answer engines. */
export default function Faq({ items }: { items: FaqItem[] }) {
  return (
    <>
      <div className="faq rv">
        {items.map((f, i) => (
          <details key={f.q} open={i === 0}>
            <summary>
              {f.q}
              <svg className="ic ic-s" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 5v14M5 12h14" />
              </svg>
            </summary>
            <p>
              {f.a}
            </p>
          </details>
        ))}
      </div>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: items.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }}
      />
    </>
  );
}

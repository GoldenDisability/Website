import type { ReactNode } from "react";
import { Icon } from "../Icon";
import { JsonLd } from "../JsonLd";
import { site } from "@/content/site";

export type FaqItem = {
  q: string;
  /** Plain-text answer, used for FAQPage schema. Omit when the answer contains placeholders. */
  a?: string;
  /** Rich answer for the page. Falls back to `a`. */
  node?: ReactNode;
};

/** FAQ disclosure with FAQPage schema (section 11.3 #9). */
export function FaqSection({
  items,
  title = "Questions people often ask us",
  intro,
  tone = "lavender",
  id = "faq",
  eyebrow = "Common questions",
  schema = true,
}: {
  items: FaqItem[];
  title?: string;
  intro?: ReactNode;
  tone?: "lavender" | "subtle" | "page" | "cream";
  id?: string;
  eyebrow?: string;
  /** Set false when the page emits one combined FAQPage schema itself. */
  schema?: boolean;
}) {
  const schemaItems = schema ? items.filter((i) => i.a) : [];
  return (
    <section className={`gd-section${tone === "page" ? "" : ` gd-section--${tone}`}`} id={id} aria-labelledby={`${id}-title`}>
      <div className="gd-container">
        <div className="l-faq-grid">
          <div>
            <p className="gd-eyebrow">{eyebrow}</p>
            <h2 id={`${id}-title`}>{title}</h2>
            <p className="gd-muted">
              {intro ?? (
                <>
                  Can&apos;t see your question? Call us on <a href={site.phone.href}>{site.phone.display}</a>. We are
                  happy to talk it through.
                </>
              )}
            </p>
          </div>
          <div className="gd-faq">
            {items.map((item) => (
              <details key={item.q}>
                <summary>
                  {item.q}
                  <span className="gd-faq__chev">
                    <Icon name="chevron-down" />
                  </span>
                </summary>
                <div className="gd-faq__answer">{item.node ?? <p>{item.a}</p>}</div>
              </details>
            ))}
          </div>
        </div>
      </div>
      {schemaItems.length > 0 && (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: schemaItems.map((i) => ({
              "@type": "Question",
              name: i.q,
              acceptedAnswer: { "@type": "Answer", text: i.a },
            })),
          }}
        />
      )}
    </section>
  );
}

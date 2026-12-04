import { Placeholder, PhotoPlaceholder } from "../Placeholder";

/**
 * Testimonials (section 11.3 #6). Never invented: these are marked slots for
 * consented quotes. TODO(content): real, consented testimonials.
 */
export function Testimonials({
  contexts = ["Participant, community participation", "Parent of a participant"],
  tone = "lavender",
  title = "In their words",
}: {
  contexts?: string[];
  tone?: "lavender" | "cream" | "page";
  title?: string;
}) {
  return (
    <section className={`gd-section${tone === "page" ? "" : ` gd-section--${tone}`}`} aria-labelledby="quotes-title">
      <div className="gd-container">
        <div className="gd-section-head">
          <p className="gd-eyebrow">Stories</p>
          <h2 id="quotes-title">{title}</h2>
        </div>
        <div className="l-quotes">
          {contexts.map((ctx, i) => (
            <figure key={i} className={`gd-testimonial gd-scroll-reveal${i % 2 ? " gd-testimonial--light" : ""}`} style={{ margin: 0 }}>
              <span className="gd-testimonial__mark" aria-hidden="true">
                &ldquo;
              </span>
              <blockquote>
                <p>
                  <Placeholder label={`Consented quote, under 40 words, in the person's own voice (${ctx})`} />
                </p>
              </blockquote>
              <figcaption>
                {i % 2 === 0 && (
                  <span className="gd-testimonial__avatar">
                    <PhotoPlaceholder shot="" style={{ minHeight: 52, padding: 0 }} />
                  </span>
                )}
                <span>
                  <strong>
                    <Placeholder label="First name" />
                  </strong>
                  {ctx}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

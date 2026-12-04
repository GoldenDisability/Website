import { Six } from "../Motifs";

/** Six-dot steps (section 11.3 #4, shared with service pages). Carried over from the current site's 3-step process. */
export function HowItWorks({ id = "how-it-works", tone = "cream" }: { id?: string; tone?: "cream" | "lavender" | "page" }) {
  const steps = [
    {
      title: "Have a free chat",
      text: (
        <>
          Call, text or send a message. We listen to what you want help with and answer your questions about the NDIS.
          There is no cost and no obligation.
        </>
      ),
    },
    {
      title: "Plan it and meet your team",
      text: (
        <>
          We look at your NDIS plan with you, agree times and costs in a plain-English service agreement, and introduce
          your support workers before the first visit.
        </>
      ),
    },
    {
      title: "Your support starts",
      text: (
        <>
          Support starts on a day that suits you. We check in after the first few weeks and change
          anything that isn&apos;t right.
        </>
      ),
    },
  ];
  return (
    <section className={`gd-section${tone === "page" ? "" : ` gd-section--${tone}`}`} id={id} aria-labelledby={`${id}-title`}>
      <div className="gd-container">
        <div className="gd-section-head">
          <p className="gd-eyebrow">How it works</p>
          <h2 id={`${id}-title`}>Getting started takes three simple steps</h2>
          <p className="gd-muted">No forms to wade through and no pressure. You can stop at any step.</p>
        </div>
        <ol className="l-steps">
          {steps.map((s, i) => (
            <li key={s.title} className="l-step gd-scroll-reveal">
              <div className="l-step__head">
                <span className="l-step__num" aria-hidden="true">0{i + 1}</span>
                <Six />
              </div>
              <h3>
                <span className="gd-sr-only">Step {i + 1}: </span>
                {s.title}
              </h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

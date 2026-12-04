import Link from "next/link";
import { NdisBadge } from "../NdisBadge";
import { Icon } from "../Icon";
import { Six } from "../Motifs";
import { PhotoPlaceholder } from "../Placeholder";
import { homePhotos } from "@/content/photos";
import { site } from "@/content/site";

const lead = ["NDIS", "support", "in", "Melbourne", "that", "fits"];
/** Phrases a visitor might see themselves in, ending on the brand promise. */
const rotating = ["your mornings", "your weekends", "your independence", "the life you want"];

/** Golden Hour hero (section 11.3 #1, Hero component). */
export function HomeHero() {
  return (
    <section className="gd-twilight gd-on-brand l-hero" aria-labelledby="hero-title">
      <div className="gd-container gd-container--xl">
        <div className="l-hero__grid">
          <div className="l-hero__copy">
            <p className="gd-eyebrow gd-enter">Registered NDIS provider · Melbourne</p>
            <h1 id="hero-title" className="gd-display gd-reveal-words">
              {lead.map((w, i) => (
                <span key={w + i}>
                  <span className="gd-word" style={{ "--i": i } as React.CSSProperties}>{w}</span>{" "}
                </span>
              ))}
              {/* Kinetic phrase: plays once (under 5s), lands on the promise. Screen readers hear only the final phrase. */}
              <span className="gd-highlight gd-underline-draw l-rotator">
                <span className="gd-sr-only">the life you want</span>
                <span className="l-rotator__window" aria-hidden="true">
                  <span className="l-rotator__track">
                    {rotating.map((w) => (
                      <span key={w}>{w}</span>
                    ))}
                  </span>
                </span>
                <svg viewBox="0 0 300 20" preserveAspectRatio="none" aria-hidden="true" focusable="false">
                  <path d="M2 14 C 60 4, 140 4, 298 12" />
                </svg>
              </span>
            </h1>
            <p className="gd-lead gd-enter" style={{ "--i": 6 } as React.CSSProperties}>
              Personal care, community access, life skills and more, from a small Melbourne team who take the time to
              know you.
            </p>
            <div className="gd-row gd-enter l-hero__actions" style={{ "--i": 7 } as React.CSSProperties}>
              <Link className="gd-btn gd-btn--accent gd-btn--lg" href="/contact#book-a-call">
                Book a free chat <Icon name="arrow-right" />
              </Link>
              <a className="gd-btn gd-btn--secondary gd-btn--lg" href={site.phone.href}>
                <Icon name="phone" /> {site.phone.display}
              </a>
            </div>
            <div className="gd-row gd-enter l-hero__trust" style={{ "--i": 8 } as React.CSSProperties}>
              <Six />
              <span>
                Registered NDIS provider <span aria-hidden="true">·</span> The same small team every visit{" "}
                <span aria-hidden="true">·</span> Support available 24/7
              </span>
            </div>
            <div className="gd-enter" style={{ "--i": 9 } as React.CSSProperties}>
              <NdisBadge size="sm" />
            </div>
          </div>
          <div className="l-hero__media l-hero__media--signature">
            <div className="gd-arch-wrap">
              <div className="gd-arch gd-arch--reveal">
                {/* TODO(content): hero photo, 4:5, shot list 9.6 #1. Brand art shows until supplied. */}
                <PhotoPlaceholder shot="Young participant in a wheelchair laughing at golden hour (2:3)" photo={homePhotos.hero} priority />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

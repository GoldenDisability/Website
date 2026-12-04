import Link from "next/link";
import type { ReactNode } from "react";
import { Icon } from "../Icon";
import { Orbit, Sun } from "../Motifs";
import { site } from "@/content/site";

/** One warm invitation before the footer (section 11.3 #10). */
export function CtaBanner({
  eyebrow = "Free first conversation",
  title = "Let's talk about",
  golden = "the life you want",
  text = "Tell us what matters to you. We will explain your options in plain language, with no obligation.",
  primary = { href: "/contact#book-a-call", label: "Book a free chat" },
}: {
  eyebrow?: string;
  title?: string;
  golden?: string;
  text?: ReactNode;
  primary?: { href: string; label: string } | null;
}) {
  return (
    <section className="gd-section" aria-labelledby="cta-title">
      <div className="gd-container">
        <div className="gd-cta gd-twilight gd-on-brand">
          <Sun deep style={{ width: 240, height: 240, left: "60%", bottom: -150 }} />
          <Orbit drift style={{ width: 560, height: 560, right: -300, top: -300 }} />
          <div>
            <p className="gd-eyebrow">{eyebrow}</p>
            <h2 id="cta-title" style={{ fontSize: "clamp(34px, 2vw + 24px, 52px)" }}>
              {title} <span className="gd-highlight">{golden}</span>
            </h2>
            <p>{text}</p>
          </div>
          <div className="gd-cta__actions">
            {primary && (
              <Link className="gd-btn gd-btn--accent gd-btn--lg" href={primary.href}>
                {primary.label} <Icon name="arrow-right" />
              </Link>
            )}
            <a className="gd-btn gd-btn--secondary gd-btn--lg" href={site.phone.href}>
              <Icon name="phone" /> {site.phone.display}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

import Link from "next/link";
import { Icon, type IconName } from "../Icon";
import { site } from "@/content/site";

type Way = { icon: IconName; who: string; go: string; href: string; external?: boolean };

/**
 * "I'm…" router straight under the hero: one clear way in for every kind of visitor.
 * Participant and family links preselect the contact form (?for=).
 */
const ways: Way[] = [
  { icon: "user", who: "I need support for myself", go: "Tell us what would help", href: "/contact?for=myself#enquire" },
  { icon: "hand-heart", who: "I’m a family member or carer", go: "Find support for someone you love", href: "/contact?for=family#enquire" },
  { icon: "file-text", who: "I’m a support coordinator", go: "Make a referral in two minutes", href: "/refer" },
  { icon: "stethoscope", who: "I’m a health or allied health professional", go: "Refer a patient or client", href: "/refer" },
  { icon: "compass", who: "I’m new to the NDIS", go: "Plain-language answers, no plan needed", href: "/faq#getting-started" },
  { icon: "calendar", who: "I’d like you to call me", go: "Pick a day and time", href: "/schedule-a-callback" },
  { icon: "heart", who: "I want to volunteer", go: "Share a few hours with us", href: "/become-a-volunteer" },
  { icon: "briefcase", who: "I’m looking for work", go: "Email us about careers", href: `mailto:${site.email}?subject=Careers`, external: true },
];

export function WhoRouter() {
  return (
    <section className="gd-section l-who" aria-labelledby="who-router-title">
      <div className="gd-container">
        <div className="l-who__head">
          <div>
            <p className="gd-eyebrow">Start here</p>
            <h2 id="who-router-title">Which best describes you?</h2>
          </div>
          <p className="gd-muted">
            Not sure? Call <a href={site.phone.href}>{site.phone.display}</a>, answered 9am to 9pm, every day.
          </p>
        </div>
        <ul className="l-who__grid">
          {ways.map((w) => {
            const inner = (
              <>
                <span className="l-who__icon"><Icon name={w.icon} /></span>
                <span className="l-who__text">
                  <strong>{w.who}</strong>
                  <span>{w.go}</span>
                </span>
                <Icon name="arrow-right" className="l-who__arrow" />
              </>
            );
            return (
              <li key={w.who}>
                {w.external ? <a href={w.href}>{inner}</a> : <Link href={w.href}>{inner}</Link>}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

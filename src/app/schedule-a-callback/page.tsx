import type { Metadata } from "next";
import { Icon } from "@/components/Icon";
import { Island } from "@/components/Island";
import { CallbackForm } from "@/components/forms/CallbackForm";
import { PageHero } from "@/components/sections/PageHero";
import { Pathways } from "@/components/sections/Pathways";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Schedule a callback",
  description:
    "Pick a day and time and Golden Disability Services will call you. Phones answered 9am to 9pm, every day. Support available 24/7.",
  alternates: { canonical: "/schedule-a-callback" },
};

export default function CallbackPage() {
  const facts = [
    { icon: "calendar" as const, title: "You choose when", text: "Today, tomorrow or another day: morning, afternoon or evening." },
    { icon: "users" as const, title: "A real person calls", text: "Someone from our small team, not a call centre." },
    { icon: "clock" as const, title: "About 15 minutes", text: "We listen, answer your questions and explain your options." },
    { icon: "hand-heart" as const, title: "Free, no obligation", text: "You decide if and when to go ahead." },
  ];
  return (
    <>
      <PageHero
        crumbs={[{ href: "/", label: "Home" }, { href: "/contact", label: "Contact" }, { label: "Schedule a callback" }]}
        eyebrow="Schedule a callback"
        title="We’ll call you"
        golden="when it suits you"
        lead="Pick a day and a time. We call between 9am and 9pm, every day."
      >
        <div className="gd-row">
          <a className="gd-btn gd-btn--accent" href="#callback">
            Choose a time <Icon name="arrow-down" />
          </a>
          <a className="gd-btn gd-btn--secondary" href={site.phone.href}>
            <Icon name="phone" /> Or call now {site.phone.display}
          </a>
        </div>
      </PageHero>

      <section className="gd-section gd-section--cream" id="callback" aria-label="Book a callback">
        <div className="gd-container l-contact">
          <div>
            <h2 style={{ fontSize: 32 }}>What happens on the call</h2>
            <ul className="l-refer-facts">
              {facts.map((f) => (
                <li key={f.title}>
                  <span className="l-reach__icon"><Icon name={f.icon} /></span>
                  <span>
                    <strong>{f.title}</strong>
                    <span>{f.text}</span>
                  </span>
                </li>
              ))}
            </ul>
            <p className="l-note" style={{ marginTop: 24 }}>
              <Icon name="languages" size="sm" /> Need an interpreter? Tell us in the form, or call TIS National on{" "}
              <a href="tel:131450">131 450</a> and ask them to call us.
            </p>
          </div>
          <Island name="CallbackForm">
            <CallbackForm />
          </Island>
        </div>
      </section>

      <Pathways skip="/schedule-a-callback" />
    </>
  );
}

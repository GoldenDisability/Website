import type { Metadata } from "next";
import Link from "next/link";
import { Pathways } from "@/components/sections/Pathways";
import { Island } from "@/components/Island";
import { Icon } from "@/components/Icon";
import { ContactForm } from "@/components/forms/ContactForm";
import { FaqSection } from "@/components/sections/FaqSection";
import { contactFaq } from "@/content/faq";
import { PageHero } from "@/components/sections/PageHero";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact us",
  description:
    "Contact Golden Disability Services, NDIS provider in Melbourne. Call 1800 781 087, text 0467 270 463, email us or book a free chat. Interpreter and relay options available.",
  alternates: { canonical: "/contact" },
};


export default function ContactPage() {
  const ways = [
    { icon: "phone" as const, label: "Call us", value: site.phone.display, href: site.phone.href, note: "Free call. Any time, 24/7." },
    { icon: "message" as const, label: "Send a text", value: site.mobile.display, href: site.mobile.sms, note: "We'll text or call you back." },
    { icon: "mail" as const, label: "Email us", value: site.email, href: `mailto:${site.email}`, note: "If you'd rather write it down." },
  ];
  return (
    <>
      <PageHero
        crumbs={[{ href: "/", label: "Home" }, { label: "Contact" }]}
        eyebrow="Contact us"
        title="Talk to a real person"
        golden="about what you need"
        lead="Choose whatever's easiest for you. Your first chat is free, and there's no obligation."
      />

      <section className="gd-section gd-section--cream" id="enquire" aria-labelledby="ways-title">
        {/* Old "schedule a callback" links land here too. */}
        <span id="book-a-call" />
        <div className="gd-container">
          <div className="l-contact">
            <div>
              <h2 id="ways-title" className="gd-sr-only">Ways to reach us</h2>
              <ul className="l-reach">
                {ways.map((w) => (
                  <li key={w.label} className={w.icon === "mail" ? "l-reach--small" : undefined}>
                    <a href={w.href}>
                      <span className="l-reach__icon"><Icon name={w.icon} /></span>
                      <span>
                        <span className="l-reach__label">{w.label}</span>
                        <strong>{w.value.includes("@") ? <>{w.value.split("@")[0]}@<wbr />{w.value.split("@")[1]}</> : w.value}</strong>
                        <span className="l-reach__note">{w.note}</span>
                      </span>
                      <Icon name="arrow-right" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="l-contact__form"><Island name="ContactForm"><ContactForm /></Island></div>
            <div className="l-contact-info l-contact__info">
              <div>
                <Icon name="clock" />
                <span>
                  <strong>{site.support247}</strong>
                  Including evenings, overnight and weekends.
                </span>
              </div>
              <div>
                <Icon name="map-pin" />
                <span>
                  <strong>We come to you</strong>
                  Support at home and in the community across {site.region}.
                </span>
              </div>
              <div>
                <Icon name="building" />
                <span>
                  <strong>Our office</strong>
                  <address className="l-address">
                    {site.address.line1}, {site.address.line2}, {site.address.suburb} {site.address.state} {site.address.postcode}
                  </address>
                  {site.officeHours}. <a href={site.google.url} rel="noopener noreferrer" target="_blank">Get directions<span className="gd-sr-only"> (opens in a new tab)</span></a>
                </span>
              </div>
              <div>
                <Icon name="calendar" />
                <span>
                  <strong>Prefer we call you?</strong>
                  <Link href="/schedule-a-callback">Pick a day and time for a callback</Link>
                </span>
              </div>
              <div>
                <Icon name="languages" />
                <span>
                  <strong>Need an interpreter?</strong>
                  Call TIS National on <a href="tel:131450">131 450</a> and ask them to call us.
                </span>
              </div>
              <div>
                <Icon name="ear" />
                <span>
                  <strong>Deaf, hard of hearing or speech impaired?</strong>
                  Use the <a href="https://www.accesshub.gov.au/about-the-nrs" rel="noopener">National Relay Service</a> and ask for {site.phone.display}.
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Pathways skip="/contact#enquire" title="More ways to connect" tone="page" />

      <FaqSection items={contactFaq} title="Before you get in touch" tone="lavender" />
    </>
  );
}

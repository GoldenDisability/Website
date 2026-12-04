import type { Metadata } from "next";
import { Icon } from "@/components/Icon";
import { Island } from "@/components/Island";
import { VolunteerForm } from "@/components/forms/VolunteerForm";
import { PageHero } from "@/components/sections/PageHero";
import { Pathways } from "@/components/sections/Pathways";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Become a volunteer",
  description:
    "Volunteer with Golden Disability Services in Melbourne. Be a social buddy, help at events or mentor someone. No experience needed.",
  alternates: { canonical: "/become-a-volunteer" },
};

export default function VolunteerPage() {
  const facts = [
    { icon: "heart" as const, title: "Make a real difference", text: "A few hours of company can open up someone’s whole week." },
    { icon: "clock" as const, title: "Fits around you", text: "Weekdays, weekends or evenings. You tell us what works." },
    { icon: "graduation-cap" as const, title: "We support you", text: "An induction, a friendly contact person and help whenever you need it." },
    { icon: "shield-check" as const, title: "Safe for everyone", text: "We help you through the NDIS Worker Screening Check before you start." },
  ];
  return (
    <>
      <PageHero
        crumbs={[{ href: "/", label: "Home" }, { label: "Become a volunteer" }]}
        eyebrow="Volunteer with us"
        title="Share a few hours,"
        golden="change someone’s week"
        lead="Join a friendly team helping people with disability get out, connect and try new things. No experience needed."
      >
        <div className="gd-row">
          <a className="gd-btn gd-btn--accent" href="#volunteer">
            Register your interest <Icon name="arrow-down" />
          </a>
          <a className="gd-btn gd-btn--secondary" href={site.phone.href}>
            <Icon name="phone" /> Questions? {site.phone.display}
          </a>
        </div>
      </PageHero>

      <section className="gd-section gd-section--cream" id="volunteer" aria-label="Volunteer sign-up">
        <div className="gd-container l-contact">
          <div>
            <h2 style={{ fontSize: 32 }}>Why volunteer with us</h2>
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
              Looking for paid work instead? Email{" "}
              <a href={`mailto:${site.email}?subject=Careers`}>{site.email}</a> with “Careers” in the subject line.
            </p>
          </div>
          <Island name="VolunteerForm">
            <VolunteerForm />
          </Island>
        </div>
      </section>

      <Pathways skip="/become-a-volunteer" />
    </>
  );
}

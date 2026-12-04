import type { Metadata } from "next";
import { Icon } from "@/components/Icon";
import { Island } from "@/components/Island";
import { WorkForm } from "@/components/forms/WorkForm";
import { PageHero } from "@/components/sections/PageHero";
import { Pathways } from "@/components/sections/Pathways";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Work with us: support worker jobs in Melbourne",
  description:
    "Apply for a paid support worker role with Golden Disability Services in Melbourne. Flexible shifts, a small friendly team and real training. Apply online and add your CV.",
  alternates: { canonical: "/work-with-us" },
};

export default function WorkWithUsPage() {
  const facts = [
    { icon: "heart" as const, title: "Work that matters", text: "Help people live the life they want, at home and out in the community." },
    { icon: "clock" as const, title: "Shifts that fit your life", text: "Weekdays, weekends, evenings or overnight. Tell us what works for you." },
    { icon: "graduation-cap" as const, title: "Training and support", text: "An induction, a friendly team to ask, and help to build your skills." },
    { icon: "shield-check" as const, title: "Safe for everyone", text: "We help you through the NDIS Worker Screening Check before you start." },
  ];
  return (
    <>
      <PageHero
        crumbs={[{ href: "/", label: "Home" }, { label: "Work with us" }]}
        eyebrow="Work with us"
        title="Join our team,"
        golden="make a difference every shift"
        lead="We are always happy to hear from caring people. Experience helps, but kindness and reliability matter most."
      >
        <div className="gd-row">
          <a className="gd-btn gd-btn--accent" href="#apply">
            Apply now <Icon name="arrow-down" />
          </a>
          <a className="gd-btn gd-btn--secondary" href={site.phone.href}>
            <Icon name="phone" /> Questions? {site.phone.display}
          </a>
        </div>
      </PageHero>

      <section className="gd-section gd-section--cream" id="apply" aria-label="Job application">
        <div className="gd-container l-contact">
          <div>
            <h2 style={{ fontSize: 32 }}>Why work with us</h2>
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
            <h3 style={{ fontSize: 22, marginTop: 32 }}>What you&apos;ll need</h3>
            <ul className="l-checklist">
              <li>
                <Icon name="check" />
                <span>
                  An <a href="https://www.vic.gov.au/ndis-worker-screening-check" rel="noopener noreferrer" target="_blank">NDIS Worker Screening Check<span className="gd-sr-only"> (opens in a new tab)</span></a>.
                  Everyone working with NDIS participants in Victoria needs a clearance before they start. We&apos;ll guide you.
                </span>
              </li>
              <li>
                <Icon name="check" />
                <span>A Working With Children Check if you&apos;ll support children, plus a recent National Police Check.</span>
              </li>
              <li>
                <Icon name="check" />
                <span>
                  The free{" "}
                  <a href="https://www.ndiscommission.gov.au/workers/ndis-worker-orientation-module" rel="noopener noreferrer" target="_blank">NDIS Worker Orientation Module<span className="gd-sr-only"> (opens in a new tab)</span></a>{" "}
                  (about 90 minutes), and a current First Aid and CPR certificate.
                </span>
              </li>
              <li>
                <Icon name="check" />
                <span>
                  Proof of identity, the right to work in Australia, two referees and a driver&apos;s licence. A car is a bonus.
                </span>
              </li>
            </ul>
            <p className="gd-muted">
              <strong>You don&apos;t need any of these to apply.</strong> Every item is optional to have right now, and
              we&apos;ll support you to get the ones you&apos;re missing, from the screening check to your first aid certificate.
            </p>
            <p className="l-note" style={{ marginTop: 24 }}>
              Prefer to email? Send your details to <a href={`mailto:${site.email}?subject=Careers`}>{site.email}</a> with
              “Careers” in the subject line.
            </p>
          </div>
          <Island name="WorkForm">
            <WorkForm />
          </Island>
        </div>
      </section>

      <Pathways skip="/work-with-us" />
    </>
  );
}

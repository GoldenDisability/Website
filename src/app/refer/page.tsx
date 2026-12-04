import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { Island } from "@/components/Island";
import { ReferralForm } from "@/components/forms/ReferralForm";
import { PageHero } from "@/components/sections/PageHero";
import { Pathways } from "@/components/sections/Pathways";
import { site } from "@/content/site";
import { services, servicePath } from "@/content/services";

export const metadata: Metadata = {
  title: "Make a referral",
  description:
    "Support coordinators and allied health professionals: refer a participant to Golden Disability Services, a registered NDIS provider in Melbourne. Two-minute form, or call 1800 781 087.",
  alternates: { canonical: "/refer" },
};

/** Referral page for support coordinators (ICP: busy professionals who want speed and certainty). */
export default function ReferPage() {
  const facts = [
    { icon: "shield-check" as const, title: "Registered NDIS provider", text: "We work with NDIA-managed, plan-managed and self-managed participants." },
    { icon: "clock" as const, title: "We call you back", text: "A real person rings to confirm capacity and talk through goals." },
    { icon: "users" as const, title: "A consistent team", text: "The same small group of workers, matched to the participant." },
    { icon: "file-text" as const, title: "Clear reporting", text: "Progress notes and plan-review reports when you need them." },
  ];
  return (
    <>
      <PageHero
        crumbs={[{ href: "/", label: "Home" }, { label: "Make a referral" }]}
        eyebrow="For support coordinators and professionals"
        title="Refer a participant"
        golden="in two minutes"
        lead="Tell us the suburb and the supports needed. We’ll call you to confirm capacity and next steps."
      >
        <div className="gd-row">
          <a className="gd-btn gd-btn--accent" href="#referral">
            Start the referral <Icon name="arrow-down" />
          </a>
          <a className="gd-btn gd-btn--secondary" href={site.phone.href}>
            <Icon name="phone" /> Urgent? Call {site.phone.display}
          </a>
        </div>
      </PageHero>

      <section className="gd-section gd-section--cream" id="referral" aria-label="Referral">
        <div className="gd-container l-contact">
          <div>
            <h2 style={{ fontSize: 32 }}>What you can expect</h2>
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
            <h3 style={{ marginTop: 32 }}>Supports we provide</h3>
            <ul className="l-refer-services">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={servicePath(s.slug)}>{s.name}</Link>
                </li>
              ))}
            </ul>
            <p className="l-note" style={{ marginTop: 24 }}>
              Prefer email? Send referrals to{" "}
              <a href={`mailto:${site.email}?subject=Referral`}>{site.email}</a> with “Referral” in the subject line.
            </p>
          </div>
          <Island name="ReferralForm">
            <ReferralForm />
          </Island>
        </div>
      </section>

      <Pathways skip="/refer" title="More ways to connect" />
    </>
  );
}

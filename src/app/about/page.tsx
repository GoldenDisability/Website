import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { PhotoPlaceholder } from "@/components/Placeholder";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { PageHero } from "@/components/sections/PageHero";
import { Pathways } from "@/components/sections/Pathways";
import { servicePhotos } from "@/content/photos";
import { site, values } from "@/content/site";

export const metadata: Metadata = {
  title: "About us",
  description:
    "Golden Disability Services is a registered NDIS provider in Melbourne. Meet a small, inclusive team with support available 24/7, built on respect, connectedness, accountability and innovation.",
  alternates: { canonical: "/about" },
};

const highlights = [
  { icon: "users" as const, title: "Inclusive care", text: "Every person, every culture, every kind of disability. You lead, and we fit around your life." },
  { icon: "sparkles" as const, title: "Quality and innovation", text: "Well-trained workers, careful planning, and fresh ideas to help you reach your goals." },
  { icon: "clock" as const, title: "24/7 support", text: "Support can be arranged around the clock, including evenings, overnight and weekends." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumbs={[{ href: "/", label: "Home" }, { label: "About us" }]}
        eyebrow="Who we are"
        title="A trusted NDIS provider"
        golden="who knows your name"
        lead="Golden Disability Services is a small Melbourne team helping people with disability live the life they choose, with personal, high-quality support."
      >
        <div className="gd-row">
          <Link className="gd-btn gd-btn--accent" href="/contact#book-a-call">
            Book a free chat <Icon name="arrow-right" />
          </Link>
          <a className="gd-btn gd-btn--secondary" href={site.phone.href}>
            <Icon name="phone" /> {site.phone.display}
          </a>
        </div>
      </PageHero>

      <section className="gd-section" aria-labelledby="who-title">
        <div className="gd-container">
          <div className="l-split">
            <div className="gd-arch-wrap l-arch-sm">
              <div className="gd-arch">
                <PhotoPlaceholder shot="Team with participants (4:5)" tone="day" photo={servicePhotos["community-participation"].hero} />
              </div>
            </div>
            <div>
              <p className="gd-eyebrow">Our story</p>
              <h2 id="who-title">Support that feels personal</h2>
              <p className="gd-lead">
                We started Golden Disability Services because people deserve support from someone who knows them, not a
                different stranger every week.
              </p>
              <p>
                We&apos;re a registered NDIS provider supporting adults and young people across Melbourne with personal
                care, life at home, getting out into the community, building skills and getting where they need to go.
                Our aim is simple: more independence, more connection and a better quality of life, on your terms.
              </p>
              <ul className="l-refer-facts">
                {highlights.map((h) => (
                  <li key={h.title}>
                    <span className="l-reach__icon"><Icon name={h.icon} /></span>
                    <span>
                      <strong>{h.title}</strong>
                      <span>{h.text}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="gd-section gd-section--lavender" aria-labelledby="values-title">
        <div className="gd-container">
          <div className="gd-section-head">
            <p className="gd-eyebrow">Our values</p>
            <h2 id="values-title">What guides every visit</h2>
          </div>
          <ul className="l-values">
            {values.map((v, i) => (
              <li key={v.name}>
                <span className="l-values__num">0{i + 1}</span>
                <strong>{v.name}</strong>
                <span>{v.line}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="gd-section gd-twilight gd-on-brand" aria-label="Vision and mission">
        <div className="gd-container l-vm">
          <div>
            <p className="gd-eyebrow">Our vision</p>
            <p className="l-vm__text">{site.vision}</p>
          </div>
          <div>
            <p className="gd-eyebrow">Our mission</p>
            <p className="l-vm__text">{site.mission}</p>
          </div>
        </div>
      </section>

      <HowItWorks id="how-it-works" tone="cream" />

      <Pathways eyebrow="Get involved" title="Get support, refer someone, or join us" />

      <CtaBanner />
    </>
  );
}

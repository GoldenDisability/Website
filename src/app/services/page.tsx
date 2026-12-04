import type { Metadata } from "next";
import { Island } from "@/components/Island";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { Breadcrumbs } from "@/components/sections/PageHero";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { ServiceOrbit } from "@/components/sections/ServiceOrbit";
import { SupportFinder } from "@/components/sections/SupportFinder";
import { servicePath, services } from "@/content/services";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "NDIS services in Melbourne",
  description:
    "Ten NDIS supports from one small Melbourne team: supported independent living, shared living, personal care, household tasks, community participation, life skills, transport, life transitions and group activities.",
  alternates: { canonical: "/services" },
};

const tones = ["purple", "gold", "lavender"] as const;

export default function ServicesPage() {
  return (
    <>
      <section className="gd-twilight gd-on-brand l-hero l-services-hero" aria-labelledby="page-title">
        <div className="gd-container gd-container--xl">
          <Breadcrumbs crumbs={[{ href: "/", label: "Home" }, { label: "Services" }]} />
          <div className="l-hero__grid">
            <div className="l-hero__copy">
              <p className="gd-eyebrow gd-enter">Our services</p>
              <h1 id="page-title" className="gd-enter" style={{ "--i": 1, fontSize: "clamp(44px, 3.4vw + 26px, 80px)" } as React.CSSProperties}>
                Ten ways to help, <span className="gd-highlight">one team you know</span>
              </h1>
              <p className="gd-lead gd-enter" style={{ "--i": 2 } as React.CSSProperties}>
                Use one service or mix a few. Whatever you choose, it&apos;s shaped around your plan, your goals and your
                week, and delivered by the same small team.
              </p>
              <div className="gd-row gd-enter l-hero__actions" style={{ "--i": 3 } as React.CSSProperties}>
                <a className="gd-btn gd-btn--accent gd-btn--lg" href="#all-services">
                  See all ten <Icon name="arrow-right" />
                </a>
                <a className="gd-btn gd-btn--secondary gd-btn--lg" href={site.phone.href}>
                  <Icon name="phone" /> {site.phone.display}
                </a>
              </div>
            </div>
            <div className="l-hero__media l-services-hero__media">
              <ServiceOrbit />
            </div>
          </div>
        </div>
      </section>

      <section className="gd-section" id="all-services" aria-labelledby="all-title">
        <div className="gd-container gd-container--xl">
          <div className="gd-section-head">
            <p className="gd-eyebrow">All services</p>
            <h2 id="all-title">Find the support that fits</h2>
            <p className="gd-muted">Each one is funded through your NDIS plan. Choose one to see what it looks like day to day.</p>
          </div>
          <ul className="l-svc-grid">
            {services.map((s, i) => (
              <li key={s.slug} className="gd-scroll-reveal">
                <article className="l-svc">
                <div className={`l-svc__arch l-svc__arch--${tones[i % 3]}`} aria-hidden="true">
                  <span className="l-svc__sun" />
                  <span className="l-svc__icon"><Icon name={s.icon} size="lg" /></span>
                </div>
                <div className="l-svc__body">
                  <span className="l-svc__num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                  <h3>
                    <Link href={servicePath(s.slug)}>{s.name}</Link>
                  </h3>
                  <p>{s.tagline}</p>
                  <div className="l-svc__more">
                    <ul>
                      {s.dayExamples.slice(0, 2).map((x) => (
                        <li key={x}>
                          <Icon name="check" size="sm" />
                          {x}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <span className="l-svc__cta" aria-hidden="true">
                    See what it looks like <Icon name="arrow-right" />
                  </span>
                </div>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Island name="SupportFinder"><SupportFinder /></Island>

      <CtaBanner />
    </>
  );
}

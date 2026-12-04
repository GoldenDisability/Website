import type { Metadata } from "next";
import { Island } from "@/components/Island";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { Orbit } from "@/components/Motifs";
import { servicePhotos } from "@/content/photos";
import { PhotoPlaceholder, Placeholder, showPlaceholders } from "@/components/Placeholder";
import { TrustRow } from "@/components/sections/TrustRow";
import { PhoneCallModule } from "@/components/PhoneCallModule";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { FaqSection } from "@/components/sections/FaqSection";
import { Breadcrumbs } from "@/components/sections/PageHero";
import { getService, servicePath, services } from "@/content/services";
import { site } from "@/content/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return {
    title: `${s.name} in Melbourne`,
    description: s.metaDescription,
    alternates: { canonical: servicePath(s.slug) },
    openGraph: { title: `${s.name} in Melbourne | ${site.name}`, description: s.metaDescription },
  };
}

/** Service page (section 11.4 blueprint). */
export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();
  const url = `${site.url}${servicePath(s.slug)}`;
  const idx = services.findIndex((x) => x.slug === s.slug);
  const related = s.related.map((r) => getService(r)!).filter(Boolean);

  return (
    <>
      {/* 1. Service hero */}
      <section className="gd-twilight gd-on-brand l-hero" aria-labelledby="page-title">
        <Orbit style={{ width: 820, height: 820, right: -280, top: -300 }} />
        <div className="gd-container gd-container--xl">
          <Breadcrumbs crumbs={[{ href: "/", label: "Home" }, { href: "/services", label: "Services" }, { label: s.name }]} />
          <div className="l-hero__grid">
            <div className="l-hero__copy">
              <div className="l-service-meta gd-enter">
                <span className="l-service-chip"><Icon name={s.icon} /></span>
                <span className="gd-badge">NDIS: {s.officialName}</span>
              </div>
              <h1 id="page-title" className="gd-enter" style={{ "--i": 1, fontSize: "clamp(44px, 3.4vw + 26px, 80px)" } as React.CSSProperties}>
                {s.name} in Melbourne, <span className="gd-highlight">{s.heroPhrase}</span>
              </h1>
              <p className="gd-lead gd-enter" style={{ "--i": 2 } as React.CSSProperties}>{s.heroLead}</p>
              <div className="gd-row gd-enter l-hero__actions" style={{ "--i": 3 } as React.CSSProperties}>
                <a className="gd-btn gd-btn--accent gd-btn--lg" href="#enquire">
                  Book a free chat <Icon name="arrow-right" />
                </a>
                <a className="gd-btn gd-btn--secondary gd-btn--lg" href={site.phone.href}>
                  <Icon name="phone" /> {site.phone.display}
                </a>
              </div>
              <p className="l-funded gd-enter" style={{ "--i": 4 } as React.CSSProperties}>
                Covered by your NDIS plan: <strong>{s.budget}, {s.category}</strong>
              </p>
              <TrustRow />
            </div>
            <div className="l-hero__media">
              <div className="gd-arch-wrap">
                <div className="gd-arch gd-arch--reveal">
                  {/* TODO(content): service hero photo, 4:5 */}
                  <PhotoPlaceholder shot={`${s.heroPhoto} (4:5)`} seed={idx} photo={servicePhotos[s.slug]?.hero} priority />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. What it looks like day to day */}
      <section className="gd-section" aria-labelledby="day-title">
        <div className="gd-container">
          <div className="l-split">
            <div className="gd-arch-wrap l-arch-sm">
              <div className="gd-arch gd-scroll-arch">
                {/* TODO(content): day-to-day photo, 4:5 */}
                <PhotoPlaceholder shot={s.dayPhoto} tone="day" seed={idx + 1} photo={servicePhotos[s.slug]?.day} />
              </div>
            </div>
            <div>
              <p className="gd-eyebrow">Day to day</p>
              <h2 id="day-title">What {s.name.toLowerCase()} looks like</h2>
              <p className="gd-lead" style={{ marginBottom: 32 }}>{s.dayIntro}</p>
              <ul className="l-checklist">
                {s.dayExamples.map((x) => (
                  <li key={x}>
                    <Icon name="check" />
                    <span>{x}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Who it's for */}
      <section className="gd-section gd-section--cream" aria-labelledby="who-title">
        <div className="gd-container">
          <div className="l-split l-split--even l-split--top">
            <div>
              <p className="gd-eyebrow">Who it&apos;s for</p>
              <h2 id="who-title">Is this support right for you?</h2>
              <p>{s.whoIntro}</p>
              {showPlaceholders && (
                <p className="gd-muted" style={{ fontSize: 16 }}>
                  Easy Read version: <Placeholder label="Easy Read page link" />
                </p>
              )}
            </div>
            <div className="gd-card gd-card--flat">
              <div className="gd-card__body">
                <h3 className="h5" style={{ fontFamily: "var(--font-sans)", fontSize: 20, margin: 0 }}>
                  This could suit you if:
                </h3>
                <ul className="l-checklist">
                  {s.whoList.map((x) => (
                    <li key={x}>
                      <Icon name="check" />
                      <span>{x}</span>
                    </li>
                  ))}
                </ul>
                <p className="l-note" style={{ marginTop: 8 }}>
                  Not sure? <a href={site.phone.href}>Call {site.phone.display}</a> and we will check with you.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Using your NDIS plan */}
      <section className="gd-section gd-section--lavender" aria-labelledby="funding-title">
        <div className="gd-container">
          <div className="l-funding">
            <div>
              <p className="gd-eyebrow">Using your NDIS plan</p>
              <h2 id="funding-title">Your NDIS plan covers our support</h2>
              <p className="gd-lead" style={{ marginTop: 12 }}>You use the funding in your plan. You don&apos;t pay us out of your own pocket.</p>
              <ul className="l-checklist" style={{ marginTop: 24 }}>
                {s.fundingNotes.map((x) => (
                  <li key={x}>
                    <Icon name="check" />
                    <span>{x}</span>
                  </li>
                ))}
              </ul>
              <p style={{ marginTop: 24 }}>
                <strong>We&apos;ll help you check your plan.</strong> Bring it to your free chat, or tell us what you
                know, and we will explain what it covers.
              </p>
            </div>
            <div>
              <h3 className="h5" style={{ fontFamily: "var(--font-sans)", fontSize: 20 }}>It works with every way of managing a plan</h3>
              <ul className="l-manage">
                <li>
                  <strong>Self-managed</strong>
                  <span>You manage your own funds and stay fully in control. We send invoices that you pay from your NDIS funding.</span>
                </li>
                <li>
                  <strong>Plan-managed</strong>
                  <span>Your plan manager pays our invoices from your plan. Less paperwork for you.</span>
                </li>
                <li>
                  <strong>NDIA-managed (agency-managed)</strong>
                  <span>As a registered provider, we claim directly from your NDIS budget.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 7. FAQ */}
      <FaqSection items={s.faqs} title={`${s.name}: your questions`} tone="page" id="service-faq" />

      {/* 8. Enquire */}
      <section className="gd-section gd-section--lavender" id="enquire" aria-labelledby="enquire-title">
        <div className="gd-container">
          <div className="gd-section-head">
            <p className="gd-eyebrow">Get started</p>
            <h2 id="enquire-title">Ask about {s.name.toLowerCase()}</h2>
            <p className="gd-muted">
              Three short steps, and someone from our team will be in contact with you. Support coordinators can{" "}
              <Link href="/refer">use our referral form</Link>.
            </p>
          </div>
          <div className="l-enquire">
            <PhoneCallModule />
            <Island name="EnquiryForm" props={{ preselect: s.slug }}><EnquiryForm preselect={s.slug} /></Island>
          </div>
        </div>
      </section>

      {/* 9. Related services and locations */}
      <section className="gd-section" aria-labelledby="related-title">
        <div className="gd-container">
          <div className="gd-section-head">
            <p className="gd-eyebrow">Often combined with</p>
            <h2 id="related-title">Related services</h2>
          </div>
          <div className="gd-grid" style={{ "--cols-md": 3, "--cols-lg": 3 } as React.CSSProperties}>
            {related.map((r) => (
              <article className="gd-service" key={r.slug}>
                <span className="gd-service__icon"><Icon name={r.icon} /></span>
                <h3><Link href={servicePath(r.slug)}>{r.name}</Link></h3>
                <p>{r.tagline}</p>
                <span className="gd-card__more" aria-hidden="true">
                  See {r.name.toLowerCase()} <Icon name="arrow-right" />
                </span>
              </article>
            ))}
          </div>

        </div>
      </section>

      <CtaBanner />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Service",
              "@id": `${url}#service`,
              name: `${s.name} in Melbourne`,
              alternateName: s.officialName,
              serviceType: `NDIS ${s.officialName}`,
              description: s.metaDescription,
              url,
              areaServed: { "@type": "City", name: "Melbourne" },
              provider: { "@id": `${site.url}/#business` },
            },
            {
              "@type": "LocalBusiness",
              "@id": `${site.url}/#business`,
              name: site.name,
              url: site.url,
              telephone: site.phone.e164,
              email: site.email,
              address: { "@type": "PostalAddress", addressLocality: "Melbourne", addressRegion: "VIC", addressCountry: "AU" },
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: site.url },
                { "@type": "ListItem", position: 2, name: "Services", item: `${site.url}/services` },
                { "@type": "ListItem", position: 3, name: s.name, item: url },
              ],
            },
          ],
        }}
      />
    </>
  );
}

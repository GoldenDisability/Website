import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { PageHero } from "@/components/sections/PageHero";
import { services, servicePath } from "@/content/services";
import { site } from "@/content/site";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <>
      <PageHero
        crumbs={[{ href: "/", label: "Home" }, { label: "Page not found" }]}
        eyebrow="Sorry about that"
        title="We can’t find that page,"
        golden="but we can help"
        lead="The link may be old or mistyped. Try one of these, or call us and someone from our team will help."
      >
        <div className="gd-row">
          <Link className="gd-btn gd-btn--accent" href="/">
            Go to the home page <Icon name="arrow-right" />
          </Link>
          <a className="gd-btn gd-btn--secondary" href={site.phone.href}>
            <Icon name="phone" /> {site.phone.display}
          </a>
        </div>
      </PageHero>
      <section className="gd-section">
        <div className="gd-container">
          <h2 style={{ fontSize: 28 }}>Popular pages</h2>
          <ul className="l-refer-services">
            <li><Link href="/contact">Contact us</Link></li>
            <li><Link href="/schedule-a-callback">Schedule a callback</Link></li>
            <li><Link href="/refer">Make a referral</Link></li>
            <li><Link href="/faq">Questions and answers</Link></li>
            <li><Link href="/about">About us</Link></li>
            {services.map((s) => (
              <li key={s.slug}><Link href={servicePath(s.slug)}>{s.name}</Link></li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

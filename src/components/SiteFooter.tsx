import Link from "next/link";
import { Icon } from "./Icon";
import { Island } from "./Island";
import { Logo } from "./Logo";
import { SocialLinks } from "./SocialLinks";
import { NewsletterForm } from "./forms/NewsletterForm";
import { FactText, showPlaceholders } from "./Placeholder";
import { serviceNav } from "@/content/nav";
import { isPlaceholder, site } from "@/content/site";

export function SiteFooter() {
  // Generated automatically; the root layout revalidates daily so it rolls over each January.
  const year = new Date().getFullYear();
  return (
    <footer className="gd-footer gd-on-brand">
      <div className="gd-container">
        <div className="gd-footer__top">
          <div className="l-footer-brand">
            <Logo />
            <p>Person-centred NDIS support across Melbourne, built around the life you want to live.</p>
            <span className="gd-badge">
              <Icon name="shield-check" size="sm" /> Registered NDIS provider
            </span>
            {(!isPlaceholder(site.ndisRegistration) || showPlaceholders) && (
              <p style={{ fontSize: 15, marginTop: 12 }}>
                NDIS registration no. <FactText value={site.ndisRegistration} />
              </p>
            )}
            <SocialLinks />
          </div>
          <div>
            <h2>Services</h2>
            <ul>
              {serviceNav.map((s) => (
                <li key={s.href}>
                  <Link href={s.href}>{s.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2>Get started</h2>
            <ul>
              <li><Link href="/contact#enquire">Get support</Link></li>
              <li><Link href="/schedule-a-callback">Schedule a callback</Link></li>
              <li><Link href="/refer">Make a referral</Link></li>
              <li><Link href="/become-a-volunteer">Become a volunteer</Link></li>
              <li><Link href="/about">About us</Link></li>
              <li><Link href="/faq">FAQ</Link></li>
              <li><Link href="/feedback">Feedback and complaints</Link></li>
              {/* Jobseekers (ICP 4) get their own route so they don't use the enquiry forms. TODO(content): replace with /careers once built. */}
              <li><a href={`mailto:${site.email}?subject=Careers`}>Work with us</a></li>
              <li>
                <a href="https://www.ndiscommission.gov.au/" rel="noopener">
                  NDIS Quality and Safeguards Commission
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h2>Contact</h2>
            <ul>
              <li><a href={site.phone.href}>{site.phone.display}</a></li>
              <li><a href={site.mobile.href}>{site.mobile.display}</a> (call or text)</li>
              <li><a href={`mailto:${site.email}`}>{site.email}</a></li>
              <li>
                <address className="l-address">
                  {site.address.line1}<br />
                  {site.address.line2}<br />
                  {site.address.suburb} {site.address.state} {site.address.postcode}
                </address>
              </li>
              <li>{site.officeHours}</li>
              <li><strong>{site.support247}</strong></li>
            </ul>
          </div>
        </div>
        <div className="l-footer-news">
          <Island name="NewsletterForm">
            <NewsletterForm />
          </Island>
        </div>
        <div className="gd-footer__ack">
          <span>
            Golden Disability Services acknowledges the Traditional Custodians of the lands on which we work, and pays
            respect to Elders past and present.
          </span>
        </div>
        <div className="gd-footer__bottom">
          <div>
            <p style={{ margin: "0 0 8px" }}>
              © {year} {site.name} · ABN {site.abn}
            </p>
            <ul className="l-footer-legal" aria-label="Legal">
              <li><Link href="/privacy">Privacy policy</Link></li>
              <li><Link href="/terms">Terms of use</Link></li>
              <li><Link href="/accessibility">Accessibility</Link></li>
              <li><Link href="/feedback">Complaints</Link></li>
            </ul>
          </div>
          <button type="button" className="gd-btn gd-btn--secondary gd-btn--sm l-footer-a11y" data-a11y-open>
            <Icon name="accessibility" /> Accessibility tools
          </button>
        </div>
      </div>
    </footer>
  );
}

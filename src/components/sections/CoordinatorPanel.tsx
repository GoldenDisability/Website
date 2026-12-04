import Link from "next/link";
import { Icon } from "../Icon";
import { FactText, Placeholder } from "../Placeholder";
import { site } from "@/content/site";

/**
 * Referral facts for support coordinators (ICP 2, Priya): everything she needs
 * to forward or file, on one card, with a two-minute referral route.
 */
export function CoordinatorPanel({
  category,
  serviceName,
  tone = "page",
}: {
  category?: string;
  serviceName?: string;
  tone?: "page" | "cream" | "lavender";
}) {
  return (
    <section
      className={`gd-section${tone === "page" ? "" : ` gd-section--${tone}`}`}
      id="for-coordinators"
      aria-labelledby="coord-title"
    >
      <div className="gd-container">
        <div className="l-coord">
          <div>
            <p className="gd-eyebrow">For support coordinators</p>
            <h2 id="coord-title">Referring a participant{serviceName ? ` for ${serviceName.toLowerCase()}` : ""}?</h2>
            <p>
              The details you need for your file, and a referral that takes about two minutes. We confirm receipt and
              keep you updated once support starts.
            </p>
            <div className="gd-row" style={{ marginTop: 24 }}>
              <Link className="gd-btn gd-btn--primary" href="/refer">
                Send a referral <Icon name="arrow-right" />
              </Link>
              <a className="gd-btn gd-btn--secondary" href={`mailto:${site.email}?subject=Referral`}>
                <Icon name="mail" /> Email a referral
              </a>
            </div>
          </div>
          <dl className="l-facts">
            <div>
              <dt>NDIS registration</dt>
              <dd><FactText value={site.ndisRegistration} /></dd>
            </div>
            {category && (
              <div>
                <dt>Support category</dt>
                <dd>{category}</dd>
              </div>
            )}
            {serviceName && (
              <div>
                <dt>Line items</dt>
                {/* TODO(content): NDIS line item numbers for this service. */}
                <dd><Placeholder label="NDIS line item numbers" /></dd>
              </div>
            )}
            <div>
              <dt>Current capacity</dt>
              <dd><FactText value={site.capacity} /></dd>
            </div>
            <div>
              <dt>Areas</dt>
              <dd><FactText value={site.suburbs} /></dd>
            </div>
            <div>
              <dt>Referral response</dt>
              <dd><FactText value={site.responseTime} /></dd>
            </div>
            <div>
              <dt>Plan types</dt>
              <dd>Self-managed, plan-managed and NDIA-managed</dd>
            </div>
            <div>
              <dt>Capability statement</dt>
              <dd><FactText value={site.capabilityStatement} /></dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}

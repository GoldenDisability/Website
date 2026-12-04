import Link from "next/link";
import { Icon } from "./Icon";
import { FactText } from "./Placeholder";
import { site } from "@/content/site";

/** PhoneCallModule: real person, one tap away. */
export function PhoneCallModule({ callbackHref = "/contact#book-a-call" }: { callbackHref?: string }) {
  return (
    <div className="l-aside-stack">
      <div className="gd-call gd-on-brand">
        <span className="gd-call__icon gd-pulse">
          <Icon name="phone" />
        </span>
        <div className="gd-call__text">
          <p>Talk to a real person</p>
          <a className="gd-call__number" href={site.phone.href}>
            {site.phone.display}
          </a>
          <span className="gd-call__hours">
            <span className="gd-call__dot" aria-hidden="true" />
            <FactText value={site.hours} />
          </span>
        </div>
        <Link className="gd-btn gd-btn--accent" href={callbackHref}>
          Request a callback
        </Link>
      </div>
      <p className="l-note">
        Prefer to text? Send a message to <a href={site.mobile.sms}>{site.mobile.display}</a>. Deaf, hard of hearing or
        speech impaired? Use the <a href="https://www.accesshub.gov.au/about-the-nrs" rel="noopener">National Relay Service</a>{" "}
        and ask for {site.phone.display}. Need an interpreter? Call TIS National on <a href="tel:131450">131 450</a>.
      </p>
    </div>
  );
}

import Link from "next/link";
import { Icon } from "./Icon";
import { site } from "@/content/site";

/** Sticky mobile call bar, under 1024px on every page (section 13.5). */
export function CallBar({ enquireHref = "/contact#enquire" }: { enquireHref?: string }) {
  return (
    <div className="gd-callbar" role="region" aria-label="Quick contact">
      <a className="gd-btn gd-btn--primary" href={site.phone.href}>
        <Icon name="phone" /> Call
      </a>
      <Link className="gd-btn gd-btn--secondary" href={enquireHref}>
        Enquire
      </Link>
    </div>
  );
}

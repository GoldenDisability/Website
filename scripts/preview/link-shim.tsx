/* next/link stand-in for the design preview: maps site paths to preview hash routes. */
import type { AnchorHTMLAttributes, ReactNode } from "react";
import { services } from "@/content/services";

const ids = new Map<string, string>([["/", "home"], ["/services", "services"], ["/about", "about"], ["/faq", "faq"], ["/contact", "contact"], ["/schedule-a-callback", "schedule-a-callback"], ["/become-a-volunteer", "become-a-volunteer"], ["/refer", "refer"], ["/privacy", "privacy"], ["/terms", "terms"], ["/accessibility", "accessibility"], ["/feedback", "feedback"]]);
services.forEach((s) => ids.set(`/services/${s.slug}`, s.slug));

export function toPreviewHref(href: string) {
  if (!href.startsWith("/") || href.startsWith("//")) return href;
  const u = new URL(href, "https://x");
  const id = ids.get(u.pathname.replace(/\/$/, "") || "/") ?? "home";
  const anchor = u.hash.slice(1);
  return `#${id}${anchor ? `--${anchor}` : ""}`;
}

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & { href: string; children?: ReactNode; prefetch?: boolean };

export default function Link({ href, prefetch: _p, ...rest }: Props) {
  void _p;
  return <a href={toPreviewHref(href)} {...rest} />;
}

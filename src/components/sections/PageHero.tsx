import Link from "next/link";
import type { ReactNode } from "react";
import { Orbit, Sun } from "../Motifs";

export type Crumb = { href?: string; label: string };

/** Page hero variant: twilight band, h1 size, orbit at 60% scale, breadcrumb, no photo. */
export function PageHero({
  eyebrow,
  title,
  golden,
  lead,
  crumbs,
  children,
}: {
  eyebrow?: string;
  title: string;
  golden?: string;
  lead?: ReactNode;
  crumbs: Crumb[];
  children?: ReactNode;
}) {
  return (
    <section className="gd-twilight gd-on-brand l-page-hero" aria-labelledby="page-title">
      <Sun rise style={{ width: 320, height: 320, right: "8%", bottom: -220 }} />
      <Orbit style={{ width: 600, height: 600, right: -200, top: -260 }} />
      <div className="gd-container">
        <Breadcrumbs crumbs={crumbs} />
        {eyebrow && <p className="gd-eyebrow gd-enter">{eyebrow}</p>}
        <h1 id="page-title" className="gd-enter" style={{ "--i": 1 } as React.CSSProperties}>
          {title} {golden && <span className="gd-highlight">{golden}</span>}
        </h1>
        {lead && (
          <p className="gd-lead gd-enter" style={{ "--i": 2 } as React.CSSProperties}>
            {lead}
          </p>
        )}
        {children && (
          <div className="gd-enter" style={{ "--i": 3, marginTop: 32 } as React.CSSProperties}>
            {children}
          </div>
        )}
      </div>
    </section>
  );
}

export function Breadcrumbs({ crumbs }: { crumbs: Crumb[] }) {
  return (
    <nav className="l-crumbs" aria-label="Breadcrumb">
      <ol>
        {crumbs.map((c, i) => (
          <li key={c.label}>
            {c.href && i < crumbs.length - 1 ? (
              <Link href={c.href}>{c.label}</Link>
            ) : (
              <span aria-current="page">{c.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

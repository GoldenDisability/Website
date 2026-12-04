import type { ReactNode } from "react";
import { PageHero } from "./PageHero";

export type LegalSection = { id: string; title: string; body: ReactNode };

/**
 * Shared layout for the policy pages: plain-language summary first,
 * a short "on this page" list, then numbered sections.
 */
export function LegalPage({
  title,
  golden,
  lead,
  updated,
  summary,
  sections,
}: {
  title: string;
  golden?: string;
  lead: string;
  updated: string;
  summary?: ReactNode;
  sections: LegalSection[];
}) {
  return (
    <>
      <PageHero crumbs={[{ href: "/", label: "Home" }, { label: title }]} title={title} golden={golden} lead={lead} />
      <section className="gd-section">
        <div className="gd-container l-legal">
          <aside className="l-legal__toc" aria-labelledby="toc-title">
            <h2 id="toc-title">On this page</h2>
            <ol>
              {sections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`}>{s.title}</a>
                </li>
              ))}
            </ol>
            <p className="l-legal__updated">Last updated {updated}</p>
          </aside>
          <div className="l-prose">
            {summary && <div className="l-legal__summary">{summary}</div>}
            {sections.map((s, i) => (
              <section key={s.id} id={s.id} aria-labelledby={`${s.id}-h`}>
                <h2 id={`${s.id}-h`}>
                  <span className="l-legal__num">{i + 1}.</span> {s.title}
                </h2>
                {s.body}
              </section>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

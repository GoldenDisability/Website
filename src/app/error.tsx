"use client";

import { useEffect } from "react";
import { Icon } from "@/components/Icon";
import { site } from "@/content/site";

/** Last-resort fallback if a page fails while rendering. Offers a retry and the phone number. */
export default function Error({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);
  return (
    <section className="gd-section" style={{ minHeight: "50svh" }}>
      <div className="gd-container">
        <p className="gd-eyebrow">Something went wrong</p>
        <h1 style={{ fontSize: "clamp(32px, 5vw, 48px)" }}>Sorry, this page didn’t load properly</h1>
        <p className="gd-lead">Please try again. If it keeps happening, call us and we’ll help straight away.</p>
        <div className="gd-row">
          <button type="button" className="gd-btn gd-btn--primary" onClick={() => retry()}>
            Try again
          </button>
          <a className="gd-btn gd-btn--secondary" href={site.phone.href}>
            <Icon name="phone" /> {site.phone.display}
          </a>
        </div>
      </div>
    </section>
  );
}

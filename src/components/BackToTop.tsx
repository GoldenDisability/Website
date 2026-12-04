"use client";

import { useEffect, useState } from "react";
import { Icon } from "./Icon";

/** A round "back to top" button that appears once you have scrolled down the page. */
export function BackToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 700);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toTop = () => {
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: calm ? "auto" : "smooth" });
    // Put keyboard and screen reader focus back at the top of the page too.
    document.getElementById("main")?.focus({ preventScroll: true });
  };

  return (
    <button type="button" className="l-totop" data-show={show} onClick={toTop} aria-label="Back to top" tabIndex={show ? 0 : -1} aria-hidden={!show}>
      <Icon name="arrow-up" />
    </button>
  );
}

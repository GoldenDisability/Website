"use client";

import { useEffect, useState } from "react";
import { A11Y_EVENT, applyA11y, readA11y } from "./A11yTools";

/**
 * Light / dark mode button for the header: a drawn sun that sets into a moon.
 * Saved as "gd-theme"; the head script applies it before first paint.
 * Choosing a theme turns off High Contrast so the two don't fight.
 */
export function ThemeToggle({ className = "" }: { className?: string }) {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const sync = () => setDark(document.documentElement.getAttribute("data-theme") === "dark");
    sync();
    window.addEventListener(A11Y_EVENT, sync);
    return () => window.removeEventListener(A11Y_EVENT, sync);
  }, []);

  const toggle = () => {
    const next = !dark;
    try {
      localStorage.setItem("gd-theme", next ? "dark" : "light");
    } catch {}
    const s = readA11y();
    applyA11y(s.contrast === "high" ? { ...s, contrast: undefined } : s);
    setDark(next);
  };

  return (
    <button
      type="button"
      className={`l-theme ${className}`}
      aria-pressed={dark}
      aria-label="Dark mode"
      title={dark ? "Switch to light mode" : "Switch to dark mode"}
      onClick={toggle}
    >
      <svg viewBox="0 0 32 32" aria-hidden="true" focusable="false">
        <mask id="l-theme-moon">
          <rect width="32" height="32" fill="#fff" />
          <circle className="l-theme__bite" cx="24" cy="9" r="7" fill="#000" />
        </mask>
        <circle className="l-theme__body" cx="16" cy="16" r="6.5" fill="currentColor" mask="url(#l-theme-moon)" />
        <g className="l-theme__rays" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
          <path d="M16 2.5v3M16 26.5v3M2.5 16h3M26.5 16h3M6.5 6.5l2.1 2.1M23.4 23.4l2.1 2.1M6.5 25.5l2.1-2.1M23.4 8.6l2.1-2.1" />
        </g>
      </svg>
    </button>
  );
}

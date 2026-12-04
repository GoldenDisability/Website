"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { LucideIcon } from "lucide-react";
import { Barcode, Contrast, Eye, Lightbulb, Link2, RotateCcw, Type, ZoomIn, ZoomOut } from "lucide-react";

/**
 * Accessibility Tools, laid out like the original site's toolbar: a square tab on the
 * left edge opens a list of nine tools in the same order and with the same names.
 * Settings persist in localStorage ("gd-a11y") and are applied before first paint by
 * `a11yScript` (in <head>), which also defines window.__gdApplyA11y so the panel, the
 * theme button and the head script share one implementation. Light/dark theme is kept
 * separately ("gd-theme") and set by the sun button in the header (ThemeToggle).
 *
 * Any element with [data-a11y-open] opens the panel (header link, drawer, footer).
 */
export type A11yState = {
  text?: number; // -1..3
  gray?: boolean;
  contrast?: "high" | "negative" | "light";
  underline?: boolean;
  readable?: boolean;
};

const KEY = "gd-a11y";
const TEXT_MIN = -1;
const TEXT_MAX = 3;
const TEXT_LABEL: Record<number, string> = { [-1]: "90%", 0: "100%", 1: "112%", 2: "125%", 3: "140%" };
export const A11Y_EVENT = "gd-a11y-change";

export const a11yScript = `(function(){var d=document.documentElement;function th(c){if(c==="high")return"high-contrast";var t=null;try{t=localStorage.getItem("gd-theme")}catch(e){}if(t==="dark"||t==="light")return t;return matchMedia("(prefers-contrast: more)").matches?"high-contrast":matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}function f(n,v){v?d.setAttribute(n,v===true?"":String(v)):d.removeAttribute(n)}window.__gdApplyA11y=function(s){s=s||{};d.setAttribute("data-theme",th(s.contrast));f("data-a11y-gray",!!s.gray);f("data-a11y-underline",!!s.underline);f("data-a11y-readable",!!s.readable);f("data-a11y-contrast",s.contrast==="negative"||s.contrast==="light"?s.contrast:"");f("data-a11y-text",s.text?s.text:"")};var s={};try{s=JSON.parse(localStorage.getItem("${KEY}")||"{}")||{};localStorage.removeItem("gd-motion")}catch(e){}window.__gdApplyA11y(s)})()`;

export function readA11y(): A11yState {
  try {
    return JSON.parse(localStorage.getItem(KEY) || "{}") || {};
  } catch {
    return {};
  }
}

/** Apply, save and tell the other controls (panel, theme button) what changed. */
export function applyA11y(s: A11yState) {
  (window as unknown as { __gdApplyA11y?: (s: A11yState) => void }).__gdApplyA11y?.(s);
  try {
    localStorage.setItem(KEY, JSON.stringify(s));
  } catch {}
  window.dispatchEvent(new CustomEvent(A11Y_EVENT));
}

/** The universal access symbol, drawn for the tab (a person in a circle, like the original). */
function AccessIcon() {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" focusable="false">
      <circle cx="16" cy="16" r="14" fill="none" stroke="currentColor" strokeWidth="2.2" />
      <circle cx="16" cy="9.2" r="2.3" fill="currentColor" />
      <path d="M8.5 12.6c5 1.3 10 1.3 15 0" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M16 13.6v5.2M16 18.8l-3 6M16 18.8l3 6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

type Tool =
  | { id: "plus" | "minus" | "reset"; label: string; Icon: LucideIcon }
  | { id: "gray" | "underline" | "readable"; label: string; Icon: LucideIcon }
  | { id: "high" | "negative" | "light"; label: string; Icon: LucideIcon };

/** Same nine tools, same order and names as the original site. */
const tools: Tool[] = [
  { id: "plus", label: "Increase Text", Icon: ZoomIn },
  { id: "minus", label: "Decrease Text", Icon: ZoomOut },
  { id: "gray", label: "Grayscale", Icon: Barcode },
  { id: "high", label: "High Contrast", Icon: Contrast },
  { id: "negative", label: "Negative Contrast", Icon: Eye },
  { id: "light", label: "Light Background", Icon: Lightbulb },
  { id: "underline", label: "Links Underline", Icon: Link2 },
  { id: "readable", label: "Readable Font", Icon: Type },
  { id: "reset", label: "Reset", Icon: RotateCcw },
];

export function A11yTools() {
  const [open, setOpen] = useState(false);
  const [s, setS] = useState<A11yState>({});
  const panel = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const opener = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const sync = () => setS(readA11y());
    sync();
    window.addEventListener(A11Y_EVENT, sync);
    return () => window.removeEventListener(A11Y_EVENT, sync);
  }, []);

  const update = (next: A11yState) => {
    setS(next);
    applyA11y(next);
  };

  const close = useCallback(() => {
    setOpen(false);
    (opener.current ?? trigger.current)?.focus();
  }, []);

  // Open from anywhere on the page (header link, drawer, footer), including static preview HTML.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement).closest<HTMLElement>("[data-a11y-open]");
      if (!el) return;
      e.preventDefault();
      opener.current = el;
      setOpen(true);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  useEffect(() => {
    if (!open) return;
    panel.current?.querySelector<HTMLElement>("button:not(:disabled)")?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    const onDown = (e: PointerEvent) => {
      const t = e.target as Node;
      if (!panel.current?.contains(t) && !trigger.current?.contains(t) && !(t as HTMLElement).closest?.("[data-a11y-open]")) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open, close]);

  const text = s.text ?? 0;
  const changed = Object.values(s).some(Boolean);

  const run = (id: Tool["id"]) => {
    if (id === "plus") return update({ ...s, text: Math.min(TEXT_MAX, text + 1) });
    if (id === "minus") return update({ ...s, text: Math.max(TEXT_MIN, text - 1) });
    if (id === "reset") return update({});
    if (id === "high" || id === "negative" || id === "light") return update({ ...s, contrast: s.contrast === id ? undefined : id });
    update({ ...s, [id]: !s[id] });
  };
  const pressed = (id: Tool["id"]) =>
    id === "high" || id === "negative" || id === "light" ? s.contrast === id : id === "gray" || id === "underline" || id === "readable" ? !!s[id] : undefined;
  const disabled = (id: Tool["id"]) => (id === "plus" && text >= TEXT_MAX) || (id === "minus" && text <= TEXT_MIN) || (id === "reset" && !changed);

  return (
    <div className={`l-a11y${open ? " l-a11y--open" : ""}`}>
      <button
        ref={trigger}
        type="button"
        className="l-a11y__trigger"
        aria-expanded={open}
        aria-controls="a11y-panel"
        aria-label={open ? "Close accessibility tools" : "Open accessibility tools"}
        title="Accessibility Tools"
        onClick={() => {
          opener.current = null;
          setOpen((o) => !o);
        }}
      >
        <AccessIcon />
        {changed && <span className="l-a11y__dot" aria-hidden="true" />}
      </button>

      <div ref={panel} id="a11y-panel" className="l-a11y__panel" role="dialog" aria-modal="false" aria-labelledby="a11y-title" hidden={!open}>
        <p className="l-a11y__title" id="a11y-title">Accessibility Tools</p>
        <ul className="l-a11y__list">
          {tools.map(({ id, label, Icon }) => (
            <li key={id}>
              <button type="button" aria-pressed={pressed(id)} disabled={disabled(id)} onClick={() => run(id)} data-tool={id}>
                <Icon aria-hidden="true" />
                <span>{label}</span>
                {id === "plus" && text !== 0 && <span className="l-a11y__size">{TEXT_LABEL[text]}</span>}
              </button>
            </li>
          ))}
        </ul>
        <p className="gd-sr-only" aria-live="polite">{text !== 0 ? `Text size ${TEXT_LABEL[text]}` : ""}</p>
      </div>
    </div>
  );
}

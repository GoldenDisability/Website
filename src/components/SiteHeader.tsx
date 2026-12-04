"use client";

import Link from "next/link";
import { Island } from "./Island";
import { ThemeToggle } from "./ThemeToggle";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Icon } from "./Icon";
import { Logo } from "./Logo";
import { FactText } from "./Placeholder";
import { primaryNav, serviceNav } from "@/content/nav";
import { site } from "@/content/site";

export function SiteHeader() {
  const pathname = usePathname();
  const [megaOpen, setMegaOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const megaId = useId();
  const megaBtn = useRef<HTMLButtonElement>(null);
  const megaWrap = useRef<HTMLDivElement>(null);
  const menuBtn = useRef<HTMLButtonElement>(null);

  // Close menus on navigation (adjust state during render, no effect needed).
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setMegaOpen(false);
    setDrawerOpen(false);
  }

  // Mega menu: Esc closes and returns focus; click outside or focus leaving closes.
  useEffect(() => {
    if (!megaOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMegaOpen(false);
        megaBtn.current?.focus();
      }
    };
    const onPointer = (e: PointerEvent) => {
      const t = e.target as Node;
      if (!megaWrap.current?.contains(t) && !megaBtn.current?.contains(t)) setMegaOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [megaOpen]);

  const onMegaBlur = (e: React.FocusEvent) => {
    const next = e.relatedTarget as Node | null;
    if (next && !megaWrap.current?.contains(next) && !megaBtn.current?.contains(next)) setMegaOpen(false);
  };

  // Hover intent for pointer users: a short delay so the menu doesn't flicker.
  const hoverTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const openSoon = () => {
    if (hoverTimer.current) clearTimeout(hoverTimer.current);
    hoverTimer.current = setTimeout(() => setMegaOpen(true), 120);
  };
  const closeSoon = () => {
    if (hoverTimer.current) clearTimeout(hoverTimer.current);
    hoverTimer.current = setTimeout(() => setMegaOpen(false), 220);
  };

  const isCurrent = (href: string) => href === pathname;
  const servicesCurrent = pathname.startsWith("/services");

  return (
    <header className="gd-header">
      <div className="gd-header__utility">
        <div className="gd-container">
          <span>
            {site.support247} across Melbourne <span aria-hidden="true">·</span> <FactText value={site.hours} />
          </span>
          <span>
            <button type="button" className="l-utility-a11y" data-a11y-open>
              Accessibility tools
            </button>
            <span aria-hidden="true"> · </span>
            <Link href="/refer">Support coordinators: make a referral</Link>
            <span aria-hidden="true"> · </span>
            <a href={site.phone.href}>Call {site.phone.display}</a>
          </span>
        </div>
      </div>
      <div className="l-header-inner">
        <div className="gd-container gd-header__bar">
          <Logo />
          <nav className="gd-nav" aria-label="Main">
            <ul className="gd-nav__list">
              {/* "Services" goes to the page with every service. Hover shows the quick menu;
                  the arrow button opens it for keyboard and touch users. */}
              <li className="l-nav-services" onMouseEnter={openSoon} onMouseLeave={closeSoon}>
                <Link
                  className="gd-nav__link"
                  href="/services"
                  aria-current={servicesCurrent ? "page" : undefined}
                >
                  Services
                </Link>
                <button
                  ref={megaBtn}
                  type="button"
                  className="l-nav-toggle"
                  aria-label="Show the services menu"
                  aria-expanded={megaOpen}
                  aria-controls={megaId}
                  onClick={() => setMegaOpen((o) => !o)}
                  onBlur={onMegaBlur}
                >
                  <Icon name="chevron-down" />
                </button>
              </li>
              {primaryNav.map((item) => (
                <li key={item.href}>
                  <Link
                    className="gd-nav__link"
                    href={item.href}
                    aria-current={isCurrent(item.href) ? "page" : undefined}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="gd-header__actions">
            <Island name="ThemeToggle">
              <ThemeToggle />
            </Island>
            <a className="gd-btn gd-btn--secondary gd-btn--sm gd-header__phone" href={site.phone.href}>
              <Icon name="phone" /> {site.phone.display}
            </a>
            <Link className="gd-btn gd-btn--primary gd-btn--sm l-header-cta" href="/contact">
              Get support
            </Link>
            <button
              ref={menuBtn}
              type="button"
              className="gd-icon-btn gd-icon-btn--outline gd-header__menu-btn"
              aria-label="Open menu"
              aria-expanded={drawerOpen}
              aria-haspopup="dialog"
              onClick={() => setDrawerOpen(true)}
            >
              <Icon name="menu" />
            </button>
          </div>
        </div>

        <div
          className="l-mega-wrap"
          ref={megaWrap}
          id={megaId}
          hidden={!megaOpen}
          onBlur={onMegaBlur}
          onMouseEnter={openSoon}
          onMouseLeave={closeSoon}
        >
          <div className="gd-mega">
            <div className="gd-mega__inner">
              <ul className="gd-mega__list">
                {serviceNav.map((s) => (
                  <li key={s.href}>
                    <Link className="gd-mega__item" href={s.href} aria-current={isCurrent(s.href) ? "page" : undefined}>
                      <span className="gd-mega__icon">
                        <Icon name={s.icon} />
                      </span>
                      <span>
                        <strong>{s.label}</strong>
                        <span>{s.description}</span>
                      </span>
                    </Link>
                  </li>
                ))}
                <li>
                  <Link className="gd-mega__item" href="/services">
                    <span className="gd-mega__icon">
                      <Icon name="arrow-right" />
                    </span>
                    <span>
                      <strong>All services</strong>
                      <span>See everything we do on one page.</span>
                    </span>
                  </Link>
                </li>
              </ul>
              <div className="gd-mega__feature gd-on-brand">
                <span className="gd-eyebrow">Free, no obligation</span>
                <h2 className="h4" style={{ fontSize: 24, margin: 0 }}>Not sure what you need?</h2>
                <p>Talk it through with us. We will help you understand your NDIS plan and your options.</p>
                <Link className="gd-btn gd-btn--accent" href="/contact#book-a-call">
                  Book a free chat <Icon name="arrow-right" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
      {drawerOpen && (
        <MobileDrawer
          onClose={() => {
            setDrawerOpen(false);
            menuBtn.current?.focus();
          }}
          pathname={pathname}
        />
      )}
    </header>
  );
}

function MobileDrawer({ onClose, pathname }: { onClose: () => void; pathname: string }) {
  const dialog = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const [mounted, setMounted] = useState(false);

  // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time read of browser-only state after hydration
  useEffect(() => setMounted(true), []);

  const trap = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key !== "Tab" || !dialog.current) return;
      const f = dialog.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (!f.length) return;
      const first = f[0];
      const last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    },
    [onClose],
  );

  useEffect(() => {
    if (!mounted) return;
    const page = document.getElementById("page");
    page?.setAttribute("inert", "");
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtn.current?.focus();
    document.addEventListener("keydown", trap);
    return () => {
      page?.removeAttribute("inert");
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", trap);
    };
  }, [mounted, trap]);

  if (!mounted) return null;

  return createPortal(
    <div
      className="l-drawer-overlay"
      onPointerDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="gd-drawer" role="dialog" aria-modal="true" aria-label="Menu" ref={dialog}>
        <div className="gd-drawer__head">
          <Logo />
          <button ref={closeBtn} type="button" className="gd-icon-btn" aria-label="Close menu" onClick={onClose}>
            <Icon name="x" />
          </button>
        </div>
        <nav className="gd-drawer__nav" aria-label="Main">
          <ul className="gd-drawer__list">
            <li>
              <Link
                className="gd-drawer__link"
                href="/services"
                aria-current={pathname === "/services" ? "page" : undefined}
                onClick={onClose}
              >
                Services
              </Link>
              {/* Always visible: people shouldn't have to open anything to see what we do. */}
              <ul className="gd-drawer__sub">
                {serviceNav.map((s) => (
                  <li key={s.href}>
                    <Link href={s.href} aria-current={pathname === s.href ? "page" : undefined} onClick={onClose}>
                      {s.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
            {primaryNav.map((item) => (
              <li key={item.href}>
                <Link
                  className="gd-drawer__link"
                  href={item.href}
                  aria-current={pathname === item.href ? "page" : undefined}
                  onClick={onClose}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="gd-drawer__foot">
          <a className="gd-btn gd-btn--primary gd-btn--block" href={site.phone.href}>
            <Icon name="phone" /> Call {site.phone.display}
          </a>
          <Link className="gd-btn gd-btn--secondary gd-btn--block" href="/contact" onClick={onClose}>
            Make an enquiry
          </Link>
          <Link className="gd-btn gd-btn--ghost gd-btn--block" href="/refer" onClick={onClose}>
            Support coordinator? Make a referral
          </Link>
          <button type="button" className="gd-btn gd-btn--ghost gd-btn--block" data-a11y-open onClick={onClose}>
            <Icon name="accessibility" /> Accessibility tools
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
}

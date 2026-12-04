/* Mounts the site's real interactive components inside the design preview. */
import { createRoot, type Root } from "react-dom/client";
import type { ComponentType } from "react";
import { A11yTools } from "@/components/A11yTools";
import { BackToTop } from "@/components/BackToTop";
import { ContactForm } from "@/components/forms/ContactForm";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { CallbackForm } from "@/components/forms/CallbackForm";
import { NewsletterForm } from "@/components/forms/NewsletterForm";
import { ReferralForm } from "@/components/forms/ReferralForm";
import { VolunteerForm } from "@/components/forms/VolunteerForm";
import { WorkForm } from "@/components/forms/WorkForm";
import { Journey } from "@/components/sections/Journey";
import { SupportFinder } from "@/components/sections/SupportFinder";

(window as unknown as { __GD_PREVIEW__: boolean }).__GD_PREVIEW__ = true;

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const registry: Record<string, ComponentType<any>> = { A11yTools, BackToTop, CallbackForm, ContactForm, EnquiryForm, Journey, NewsletterForm, ReferralForm, SupportFinder, VolunteerForm, WorkForm };
const roots: Root[] = [];

(window as unknown as { __gdMountIslands: (root: ParentNode) => void }).__gdMountIslands = (root) => {
  roots.splice(0).forEach((r) => r.unmount());
  root.querySelectorAll<HTMLElement>("[data-island]").forEach((el) => {
    const Cmp = registry[el.dataset.island!];
    if (!Cmp) return;
    const props = el.dataset.props ? JSON.parse(el.dataset.props) : {};
    el.innerHTML = "";
    const r = createRoot(el);
    r.render(<Cmp {...props} />);
    roots.push(r);
  });
};

// Islands outside <main> (the accessibility toolbar) mount once and stay across page changes.
const mountPersistent = () =>
  document.querySelectorAll<HTMLElement>("[data-island]").forEach((el) => {
    if (el.closest("main")) return;
    const Cmp = registry[el.dataset.island!];
    if (!Cmp) return;
    el.innerHTML = "";
    createRoot(el).render(<Cmp />);
  });
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mountPersistent);
else mountPersistent();

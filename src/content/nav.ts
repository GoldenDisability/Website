import { services, servicePath } from "./services";

/**
 * Primary navigation. Only pages that exist are linked; the full IA in
 * section 11.2 (Who we help, Locations, About, Guides, Careers) is added as
 * each page is built.
 */
export const serviceNav = services.map((s) => ({
  href: servicePath(s.slug),
  label: s.name,
  description: s.tagline,
  icon: s.icon,
}));

export const primaryNav = [
  { href: "/about", label: "About us" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
] as const;

import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { services, servicePath } from "@/content/services";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["/", "/services", "/about", "/faq", "/contact", "/schedule-a-callback", "/refer", "/become-a-volunteer", "/work-with-us", "/privacy", "/terms", "/accessibility", "/feedback"];
  return [
    ...pages.map((p) => ({ url: `${site.url}${p === "/" ? "" : p}`, priority: p === "/" ? 1 : 0.6 })),
    ...services.map((s) => ({ url: `${site.url}${servicePath(s.slug)}`, priority: 0.8 })),
  ];
}

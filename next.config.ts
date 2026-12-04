import type { NextConfig } from "next";

/**
 * Static marketing site: every page is prerendered at build time.
 * Redirects map the old WordPress URLs to their new homes so search rankings
 * and bookmarks carry over.
 */
const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    const security = [
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "X-Frame-Options", value: "SAMEORIGIN" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
      { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
    ];
    // Vercel preview deployments must never be indexed; only the production deployment is.
    const notProduction = process.env.VERCEL_ENV && process.env.VERCEL_ENV !== "production";
    if (notProduction) security.push({ key: "X-Robots-Tag", value: "noindex, nofollow" });
    return [
      { source: "/:path*", headers: security },
      // Fonts, photos and the design system keep their file names when replaced, so cache for a day rather than a year.
      { source: "/(design-system|photos|brand)/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }] },
    ];
  },
  async redirects() {
    const service = (from: string, to: string) => ({
      source: `/service/${from}`,
      destination: `/services/${to}`,
      permanent: true,
    });
    const home = (source: string, permanent = true) => ({ source, destination: "/", permanent });
    return [
      service("personal-care", "personal-care-and-daily-living"),
      service("daily-life-assistance", "personal-care-and-daily-living"),
      service("daily-living-support", "personal-care-and-daily-living"),
      service("meal-prep", "personal-care-and-daily-living"),
      service("meal-preparation", "personal-care-and-daily-living"),
      service("medication-reminders", "personal-care-and-daily-living"),
      service("in-home-care", "personal-care-and-daily-living"),
      service("household", "household-tasks-and-gardening"),
      service("community-participation", "community-participation"),
      service("innovative-community-participation", "innovative-community-participation"),
      service("life-skills", "daily-living-and-life-skills"),
      service("assistance-with-travel-and-transport", "travel-and-transport"),
      service("travel-transport-aid", "travel-and-transport"),
      service("group-centre-activities", "group-centre-activities"),
      // Theme demo services the business doesn't offer.
      { source: "/service/:slug", destination: "/services", permanent: true },
      { source: "/about-us", destination: "/about", permanent: true },
      { source: "/contact-us", destination: "/contact", permanent: true },
      { source: "/referral", destination: "/refer", permanent: true },
      home("/home"),
      // Pages planned in section 11.2 but not built yet: temporary until they exist.
      home("/team", false),
      home("/team-details", false),
      home("/career", false),
      home("/career/:slug", false),
      home("/blog", false),
      // Theme demo content and empty posts.
      home("/sample-page"),
      home("/sample-page-2"),
      home("/senior-care"),
      home("/elderly-care"),
      home("/portfolio"),
      home("/portfolio/:slug"),
      home("/hello-world"),
      home("/hello-world-2"),
      home("/hello-world-2-2"),
      home("/category/:slug"),
      home("/championing-disability-rights-advocacy-and-legislation-updates", false),
      home("/supporting-caregivers-resources-and-tips-for-family-members", false),
      home("/the-benefits-of-in-home-senior-care-why-it-might-be-right-for-you"),
      home("/health-and-wellness-essential-tips-for-people-with-disabilities", false),
      home("/understanding-ndis-funding-and-how-to-get-the-most-out-of-your-plan", false),
      home("/choosing-the-right-ndis-provider-and-what-you-need-to-know", false),
      home("/empowering-independence-and-the-role-of-the-ndis-in-daily-life", false),
    ];
  },
};

export default nextConfig;

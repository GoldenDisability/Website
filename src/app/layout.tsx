import type { Metadata, Viewport } from "next";
import { CallBar } from "@/components/CallBar";
import { A11yTools, a11yScript } from "@/components/A11yTools";
import { Island } from "@/components/Island";
import { SiteFooter } from "@/components/SiteFooter";
import { BackToTop } from "@/components/BackToTop";
import { SiteHeader } from "@/components/SiteHeader";
import { site } from "@/content/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  // Google Search Console verification code, set as GOOGLE_SITE_VERIFICATION in Vercel (optional).
  verification: process.env.GOOGLE_SITE_VERIFICATION ? { google: process.env.GOOGLE_SITE_VERIFICATION } : undefined,
  title: {
    default: "Golden Disability Services | NDIS Provider in Melbourne",
    template: "%s | Golden Disability Services",
  },
  description:
    "Golden Disability Services is a registered NDIS provider in Melbourne. Personal care, community participation, life skills and more, from a small team who take time to know you.",
  applicationName: site.name,
  openGraph: {
    siteName: site.name,
    locale: "en_AU",
    type: "website",
    title: "Golden Disability Services | NDIS Provider in Melbourne",
    description: "Registered NDIS provider in Melbourne. Personal care, community participation, life skills and more. Support available 24/7.",
  },
  twitter: { card: "summary_large_image" },
  formatDetection: { telephone: false },
};

/** Rebuild pages daily (keeps the footer year current without a redeploy). */
export const revalidate = 86400;

export const viewport: Viewport = {
  themeColor: "#ffffff",
  colorScheme: "light",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-AU" data-theme="light" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: a11yScript }} />
        <link
          rel="preload"
          href="/design-system/fonts/Fraunces-Variable.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/design-system/fonts/AtkinsonHyperlegibleNext-Variable.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        {/* The design system, loaded verbatim: tokens first, then components. */}
        {/* eslint-disable-next-line @next/next/no-css-tags -- design system files must load verbatim, in order */}
        <link rel="stylesheet" href="/design-system/tokens.css" />
        {/* eslint-disable-next-line @next/next/no-css-tags -- design system files must load verbatim, in order */}
        <link rel="stylesheet" href="/design-system/components/bundle.css" />
        {/* Page-level layout glue only (tokens, no new colours). */}
        {/* eslint-disable-next-line @next/next/no-css-tags -- design system files must load verbatim, in order */}
        <link rel="stylesheet" href="/site/layout.css" />
      </head>
      <body>
        <a className="gd-skip-link" href="#main">
          Skip to main content
        </a>
        <div id="page">
          <SiteHeader />
          <main id="main" tabIndex={-1}>
            {children}
          </main>
          <SiteFooter />
          <CallBar />
          <Island name="BackToTop">
            <BackToTop />
          </Island>
          <Island name="A11yTools">
            <A11yTools />
          </Island>
        </div>
      </body>
    </html>
  );
}

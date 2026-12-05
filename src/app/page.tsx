import type { Metadata } from "next";
import { Island } from "@/components/Island";
import { JsonLd } from "@/components/JsonLd";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { FaqSection } from "@/components/sections/FaqSection";
import { HomeHero } from "@/components/sections/HomeHero";
import { Journey } from "@/components/sections/Journey";
import { WhoRouter } from "@/components/sections/WhoRouter";
import { WhyUs } from "@/components/sections/WhyUs";
import { SupportFinder } from "@/components/sections/SupportFinder";
import { ServiceBento } from "@/components/sections/ServiceBento";
import { homeFaq } from "@/content/faq";
import { services, servicePath } from "@/content/services";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: { absolute: "Golden Disability Services | NDIS Provider in Melbourne" },
  description:
    "Registered NDIS provider in Melbourne. Personal care, household help, community participation, life skills, transport and group activities from a small, consistent team. Book a free chat.",
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <HomeHero />
      <WhoRouter />
      <Island name="SupportFinder"><SupportFinder /></Island>
      <ServiceBento />
      <WhyUs />
      <Island name="Journey"><Journey /></Island>
      <FaqSection items={homeFaq} />
      <CtaBanner />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebSite",
          "@id": `${site.url}/#website`,
          url: site.url,
          name: site.name,
          alternateName: ["Golden Disability"],
          inLanguage: "en-AU",
          publisher: { "@id": `${site.url}/#business` },
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          "@id": `${site.url}/#business`,
          name: site.name,
          alternateName: ["Golden Disability", "Golden Disability Pty Ltd"],
          legalName: site.legalName,
          url: site.url,
          telephone: site.phone.e164,
          email: site.email,
          slogan: site.promise,
          taxID: `ABN ${site.abn}`,
          logo: `${site.url}/brand/golden-icon-gold.webp`,
          image: `${site.url}/opengraph-image.png`,
          description: "Registered NDIS provider in Melbourne offering personal care, community participation, life skills and transport, with support available 24/7.",
          knowsAbout: services.map((s) => s.name),
          sameAs: [site.social.facebook, site.social.instagram, site.social.tiktok],
          identifier: { "@type": "PropertyValue", name: "NDIS registration number", value: site.ndisRegistration },
          // Support is available around the clock (as on the Google Business Profile); the office is open 9am to 5pm.
          openingHoursSpecification: {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
            opens: "00:00",
            closes: "23:59",
          },
          contactPoint: {
            "@type": "ContactPoint",
            contactType: "customer service",
            telephone: site.phone.e164,
            email: site.email,
            areaServed: "AU-VIC",
            availableLanguage: "English",
          },
          areaServed: { "@type": "City", name: "Melbourne" },
          address: {
            "@type": "PostalAddress",
            streetAddress: `${site.address.line1}, ${site.address.line2}`,
            addressLocality: site.address.suburb,
            addressRegion: site.address.state,
            postalCode: site.address.postcode,
            addressCountry: "AU",
          },
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: "NDIS services",
            itemListElement: services.map((s) => ({
              "@type": "Offer",
              itemOffered: { "@type": "Service", name: s.name, url: `${site.url}${servicePath(s.slug)}` },
            })),
          },
        }}
      />
    </>
  );
}

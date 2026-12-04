import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/sections/LegalPage";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Website terms of use",
  description: "The terms for using the Golden Disability Services website.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <LegalPage
      title="Website terms of use"
      lead="The ground rules for using this website, in plain English."
      updated="3 December 2026"
      sections={[
        {
          id: "about",
          title: "About these terms",
          body: (
            <p>
              This website is run by {site.name} (ABN {site.abn}). By using it, you agree to these terms. They cover the
              website only. When you receive support from us, a separate service agreement sets out what we’ll provide
              and how.
            </p>
          ),
        },
        {
          id: "information",
          title: "Information on this site",
          body: (
            <>
              <p>
                We work hard to keep this website accurate and up to date. Information about the NDIS here is general and
                may change. It isn’t personal advice about your plan or your situation.
              </p>
              <p>
                For decisions about your NDIS plan, talk to us, your support coordinator, your local area coordinator or
                the NDIA. The official source is{" "}
                <a href="https://www.ndis.gov.au/" rel="noopener">ndis.gov.au</a>.
              </p>
              <p>
                {site.name} is an independent registered NDIS provider. We are not part of the NDIA or the Australian
                Government.
              </p>
            </>
          ),
        },
        {
          id: "enquiries",
          title: "Enquiries and forms",
          body: (
            <p>
              Sending an enquiry or referral doesn’t commit you to anything, and doesn’t guarantee that we have capacity.
              We’ll confirm availability when we talk. Please don’t use the website forms for emergencies; call{" "}
              <a href="tel:000">000</a>. We handle what you send under our <Link href="/privacy">privacy policy</Link>.
            </p>
          ),
        },
        {
          id: "links",
          title: "Links to other websites",
          body: (
            <p>
              We link to other websites, such as government services, because we think they’re useful. We don’t control
              them and aren’t responsible for their content.
            </p>
          ),
        },
        {
          id: "content",
          title: "Our content",
          body: (
            <p>
              The words, design, logo and images on this website belong to {site.name} or are used with permission. You’re
              welcome to share links and print pages for personal use. Please ask before copying or reusing our content
              for anything else.
            </p>
          ),
        },
        {
          id: "liability",
          title: "Our responsibility",
          body: (
            <p>
              As far as the law allows, we aren’t liable for loss that comes from relying on general information on this
              website. Nothing in these terms limits your rights under the Australian Consumer Law.
            </p>
          ),
        },
        {
          id: "law",
          title: "Law that applies",
          body: <p>These terms are governed by the laws of Victoria, Australia.</p>,
        },
        {
          id: "contact",
          title: "Contact us",
          body: (
            <p>
              Questions about these terms? Call <a href={site.phone.href}>{site.phone.display}</a> or email{" "}
              <a href={`mailto:${site.email}`}>{site.email}</a>.
            </p>
          ),
        },
      ]}
    />
  );
}

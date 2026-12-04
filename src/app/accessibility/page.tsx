import type { Metadata } from "next";
import { LegalPage } from "@/components/sections/LegalPage";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Accessibility",
  description: "How we’ve made this website accessible, and how to tell us if something doesn’t work for you.",
  alternates: { canonical: "/accessibility" },
};

export default function AccessibilityPage() {
  return (
    <LegalPage
      title="Accessibility"
      golden="for everyone"
      lead="This website should work for you, however you use it. If it doesn’t, we want to know."
      updated="3 December 2026"
      sections={[
        {
          id: "aim",
          title: "Our aim",
          body: (
            <p>
              We aim to meet the Web Content Accessibility Guidelines (WCAG) 2.2 at level AA. We design and check every page for
              keyboard use, screen readers, zoom and small phone screens.
            </p>
          ),
        },
        {
          id: "features",
          title: "What you can do on this site",
          body: (
            <ul>
              <li>Use every page and form with a keyboard alone. Press Tab, and the first link lets you skip to the content.</li>
              <li>Use a screen reader. Pages have clear headings, labelled forms and descriptions for images.</li>
              <li>
                Change the colours. At the bottom of every page you can choose a light, dark or high-contrast theme.
              </li>
              <li>
                Turn off animations. Use the motion switch at the bottom of every page. We also follow your device’s
                “reduce motion” setting.
              </li>
              <li>Zoom in. Text reflows so you don’t have to scroll sideways.</li>
              <li>Read it easily. We write in plain English and keep sentences short.</li>
            </ul>
          ),
        },
        {
          id: "other-ways",
          title: "Other ways to reach us",
          body: (
            <ul>
              <li>
                Call us on <a href={site.phone.href}>{site.phone.display}</a>, or text{" "}
                <a href={site.mobile.sms}>{site.mobile.display}</a>.
              </li>
              <li>
                Need an interpreter? Call TIS National on <a href="tel:131450">131 450</a> and ask them to call us.
              </li>
              <li>
                Deaf, hard of hearing or speech impaired? Use the{" "}
                <a href="https://www.accesshub.gov.au/about-the-nrs" rel="noopener">National Relay Service</a>.
              </li>
              <li>
                If you’d like information in another format, such as Easy Read or larger print, ask us and we’ll do our
                best to provide it.
              </li>
            </ul>
          ),
        },
        {
          id: "report",
          title: "Tell us if something doesn’t work",
          body: (
            <p>
              If any part of this website is hard to use, please tell us. Let us know which page it was and what happened.
              Email <a href={`mailto:${site.email}?subject=Website%20accessibility`}>{site.email}</a> or call{" "}
              <a href={site.phone.href}>{site.phone.display}</a>. We’ll fix it, or find another way to get you the
              information.
            </p>
          ),
        },
      ]}
    />
  );
}

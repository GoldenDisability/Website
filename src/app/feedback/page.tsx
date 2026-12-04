import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/sections/LegalPage";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Feedback and complaints",
  description:
    "How to give feedback or make a complaint to Golden Disability Services, what happens next, and who else you can talk to.",
  alternates: { canonical: "/feedback" },
};

export default function FeedbackPage() {
  return (
    <LegalPage
      title="Feedback and complaints"
      lead="Something not right? Tell us. Making a complaint will never affect your support."
      updated="3 December 2026"
      summary={
        <>
          <h2>The short version</h2>
          <ul>
            <li>You can give feedback or complain in whatever way is easiest for you.</li>
            <li>Someone else can do it for you, such as a family member, friend or advocate.</li>
            <li>We’ll listen, fix what we can, and tell you what we’ve done.</li>
            <li>You can always go straight to the NDIS Quality and Safeguards Commission.</li>
          </ul>
        </>
      }
      sections={[
        {
          id: "how",
          title: "How to tell us",
          body: (
            <>
              <ul>
                <li>
                  Call <a href={site.phone.href}>{site.phone.display}</a> (answered 9am to 9pm, every day)
                </li>
                <li>
                  Text <a href={site.mobile.sms}>{site.mobile.display}</a>
                </li>
                <li>
                  Email <a href={`mailto:${site.email}?subject=Feedback`}>{site.email}</a>
                </li>
                <li>
                  Use our <Link href="/contact">contact form</Link>
                </li>
                <li>Tell your support worker, who will pass it on to a manager</li>
              </ul>
              <p>
                You don’t have to give your name. If you’d like help, a family member, friend, support coordinator or
                independent advocate can contact us for you.
              </p>
            </>
          ),
        },
        {
          id: "next",
          title: "What happens next",
          body: (
            <ol>
              <li>We’ll thank you and let you know who is looking into it.</li>
              <li>We’ll talk with you about what happened and what you’d like to happen.</li>
              <li>We’ll look into it fairly, and keep you updated.</li>
              <li>We’ll tell you what we found and what we’re changing.</li>
            </ol>
          ),
        },
        {
          id: "promise",
          title: "Our promise to you",
          body: (
            <ul>
              <li>Your support will not change or stop because you complained.</li>
              <li>We’ll keep your complaint private and only share it with people who need to know.</li>
              <li>We’ll treat you with respect, and take what you say seriously.</li>
              <li>We’ll use what you tell us to get better.</li>
            </ul>
          ),
        },
        {
          id: "outside",
          title: "Talking to someone outside Golden Disability",
          body: (
            <>
              <p>You can contact any of these at any time, before, during or after talking to us:</p>
              <ul>
                <li>
                  <strong>NDIS Quality and Safeguards Commission</strong>: <a href="tel:1800035544">1800 035 544</a>{" "}
                  (free call) or{" "}
                  <a href="https://www.ndiscommission.gov.au/contact/make-complaint" rel="noopener">
                    make a complaint online
                  </a>
                </li>
                <li>
                  <strong>Victorian Disability Worker Commission</strong>, about an individual disability worker:{" "}
                  <a href="tel:1800497132">1800 497 132</a>
                </li>
                <li>
                  <strong>An independent advocate</strong>, who can help you speak up: find one with the{" "}
                  <a href="https://disabilityadvocacyfinder.dss.gov.au/" rel="noopener">Disability Advocacy Finder</a>
                </li>
              </ul>
              <p>
                If someone is in immediate danger, call <a href="tel:000">000</a>.
              </p>
            </>
          ),
        },
        {
          id: "rights",
          title: "Your rights",
          body: (
            <p>
              Under the NDIS Code of Conduct, everyone who works with you must respect your rights, privacy and choices,
              and provide support safely and with care. You can read more on the{" "}
              <a href="https://www.ndiscommission.gov.au/rules-and-standards/ndis-code-conduct" rel="noopener">
                NDIS Commission website
              </a>
              .
            </p>
          ),
        },
      ]}
    />
  );
}

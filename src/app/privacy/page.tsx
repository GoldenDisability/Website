import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/sections/LegalPage";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "How Golden Disability Services collects, uses, stores and protects your personal and health information.",
  alternates: { canonical: "/privacy" },
};

const mail = <a href={`mailto:${site.email}?subject=Privacy`}>{site.email}</a>;
const phone = <a href={site.phone.href}>{site.phone.display}</a>;

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy policy"
      lead="Your information is yours. Here’s what we collect, why we need it, and how we keep it safe."
      updated="4 December 2026"
      summary={
        <>
          <h2>The short version</h2>
          <ul>
            <li>We only collect what we need to support you well.</li>
            <li>We never sell your information or use it for advertising.</li>
            <li>We only share it with your agreement, or when the law requires it.</li>
            <li>You can ask to see or correct your information at any time.</li>
            <li>This website does not use tracking or advertising cookies.</li>
          </ul>
        </>
      }
      sections={[
        {
          id: "who-we-are",
          title: "Who we are",
          body: (
            <p>
              This policy covers {site.name} (ABN {site.abn}), a registered NDIS provider in {site.region}. We follow
              the <em>Privacy Act 1988</em> (Cth) and the Australian Privacy Principles, the <em>Health Records Act 2001</em>{" "}
              (Vic), and the NDIS Code of Conduct and Practice Standards. In this policy, “we” and “us” means {site.name}.
            </p>
          ),
        },
        {
          id: "what-we-collect",
          title: "What we collect",
          body: (
            <>
              <p>Depending on how you deal with us, we may collect:</p>
              <ul>
                <li>your name, phone number, email, address and date of birth</li>
                <li>details of your NDIS plan, plan manager and support coordinator</li>
                <li>
                  health and disability information we need to support you safely, such as medications, mealtime
                  needs or communication preferences
                </li>
                <li>the names and contact details of family members, nominees, guardians or advocates you tell us about</li>
                <li>notes about the support we provide, incidents, and your feedback</li>
              </ul>
              <p>
                Health and disability information is “sensitive information” under the law. We only collect it with your
                consent, and only when we need it to support you.
              </p>
              <p>
                You can talk to us without giving your name, for example to ask a general question. We will need your
                details before we can provide supports.
              </p>
            </>
          ),
        },
        {
          id: "how-we-collect",
          title: "How we collect it",
          body: (
            <>
              <p>
                Mostly from you, or from someone you’ve asked to act for you. With your agreement, we may also receive
                information from your support coordinator, plan manager, health professionals or the NDIA.
              </p>
              <p>
                When you use a form on this website, we receive what you type in, plus the page you sent it from and the
                time you sent it.
              </p>
            </>
          ),
        },
        {
          id: "why",
          title: "Why we use it",
          body: (
            <ul>
              <li>to reply to your enquiry or referral</li>
              <li>to plan, deliver and review your supports</li>
              <li>to keep you and our workers safe</li>
              <li>to claim payment from the NDIA, your plan manager or you</li>
              <li>to handle feedback, complaints and incidents</li>
              <li>to meet our legal and NDIS obligations, including audits</li>
            </ul>
          ),
        },
        {
          id: "applications",
          title: "Job applications and volunteering",
          body: (
            <>
              <p>
                If you apply to work or volunteer with us, we collect what you tell us on the form: your name and contact
                details, your suburb, your experience, qualifications and checks, when you’re available, whether you have
                the right to work in Australia, and any CV or message you choose to add.
              </p>
              <p>
                We use it only to assess your application and contact you about it. It is emailed to our office inbox and
                seen only by the people involved in hiring. Where a role needs it, we will ask for more, such as
                identification and your NDIS Worker Screening Check, at a later stage and with your agreement.
              </p>
              <p>
                We keep applications for as long as we need them to consider you for roles, then delete them. You can ask
                us to delete yours at any time by emailing {site.email}.
              </p>
            </>
          ),
        },
        {
          id: "sharing",
          title: "Who we share it with",
          body: (
            <>
              <p>We only share your information when:</p>
              <ul>
                <li>you’ve agreed, for example with your plan manager, support coordinator or doctor</li>
                <li>it’s needed to deliver your supports, for example with the support worker assigned to you</li>
                <li>
                  the law requires or allows it, for example reporting to the NDIS Quality and Safeguards Commission, or
                  when someone’s life, health or safety is at serious risk
                </li>
              </ul>
              <p>
                We use trusted service providers to run this website, our email and our records. Some of them may store
                information on servers outside Australia, for example in the United States. We choose providers with
                strong security and require them to protect your information.
              </p>
            </>
          ),
        },
        {
          id: "storage",
          title: "How we keep it safe",
          body: (
            <>
              <p>
                We store records in secure, password-protected systems, and only staff who need your information can see
                it. Our workers are trained in privacy and confidentiality.
              </p>
              <p>
                We keep records for as long as NDIS rules and other laws require (usually at least seven years), then
                destroy or de-identify them securely.
              </p>
              <p>
                If a data breach is likely to cause you serious harm, we will tell you and the Office of the Australian
                Information Commissioner, as the Notifiable Data Breaches scheme requires.
              </p>
            </>
          ),
        },
        {
          id: "website",
          title: "This website and cookies",
          body: (
            <>
              <p>
                This website does not use advertising cookies, tracking pixels or analytics that follow you around the
                internet.
              </p>
              <p>
                If you change the colour theme or turn off animations, your browser remembers that choice on your own
                device. We can’t see it.
              </p>
              <p>
                Our hosting provider keeps standard technical logs, such as IP addresses and the time of a visit, to keep
                the site secure and working.
              </p>
            </>
          ),
        },
        {
          id: "your-rights",
          title: "Seeing or correcting your information",
          body: (
            <p>
              You can ask to see the information we hold about you, or ask us to correct it, at any time. Call {phone} or
              email {mail}. We’ll respond within 30 days. If we can’t give you access, we’ll explain why in writing.
            </p>
          ),
        },
        {
          id: "concerns",
          title: "Questions or concerns",
          body: (
            <>
              <p>
                If you have a question or a concern about privacy, please talk to us first: call {phone} or email {mail}.
                You can also read our <Link href="/feedback">feedback and complaints process</Link>.
              </p>
              <p>If you’re not happy with our response, you can contact:</p>
              <ul>
                <li>
                  the Office of the Australian Information Commissioner on <a href="tel:1300363992">1300 363 992</a> or at{" "}
                  <a href="https://www.oaic.gov.au/" rel="noopener">oaic.gov.au</a>
                </li>
                <li>
                  the Health Complaints Commissioner (Victoria) on <a href="tel:1300582113">1300 582 113</a> or at{" "}
                  <a href="https://hcc.vic.gov.au/" rel="noopener">hcc.vic.gov.au</a>
                </li>
                <li>
                  the NDIS Quality and Safeguards Commission on <a href="tel:1800035544">1800 035 544</a>
                </li>
              </ul>
            </>
          ),
        },
        {
          id: "changes",
          title: "Changes to this policy",
          body: <p>We may update this policy from time to time. The date at the top shows when it last changed.</p>,
        },
      ]}
    />
  );
}

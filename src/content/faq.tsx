import { FactText } from "@/components/Placeholder";
import type { FaqItem } from "@/components/sections/FaqSection";
import { site } from "./site";

/** Homepage FAQ: the current site's five questions, corrected and rewritten, plus cost, safety, waitlist and areas. */
export const homeFaq: FaqItem[] = [
  {
    q: "Do I need an NDIS plan before I get in touch?",
    a: "No. Whether you already have a plan, you're waiting on one, or you're only starting to think about the NDIS, you're welcome to call. We'll explain how it works and what to do next, with no pressure.",
  },
  {
    q: "Do you support my kind of disability?",
    a: "We support people with many kinds of disability, including physical, intellectual, psychosocial and sensory disability. Everyone's needs are different, so the easiest way to find out is to tell us a little about yourself or the person you care for.",
  },
  {
    q: "What is the NDIS?",
    a: "The National Disability Insurance Scheme (NDIS) is the Australian Government scheme that funds support for people with a permanent and significant disability. It gives you a plan and a budget, and choice and control over who supports you and how.",
  },
  {
    q: "Am I eligible for the NDIS?",
    a: "Generally you need to be under 65 when you apply, live in Australia as a citizen, permanent resident or Protected Special Category Visa holder, and have a permanent and significant disability, or need early support. Check the NDIS website or call the NDIA on 1800 800 110. We are happy to talk it through with you.",
  },
  {
    q: "Can I choose my own provider?",
    a: "Yes. Choice and control are at the heart of the NDIS. If your plan is self-managed or plan-managed you can choose any provider. If it is NDIA-managed, you choose from registered providers like us.",
  },
  {
    q: "How much does support cost?",
    a: "If your plan funds the support, it is paid from your NDIS budget, at prices within the NDIS price limits. Your first chat with us is free. Before anything starts, we agree costs with you in writing, so there are no surprises.",
  },
  {
    q: "How do you keep people safe?",
    node: (
      <p>
        Our support workers have NDIS Worker Screening clearances, and we introduce them to you before support starts.
        We keep the same small team wherever we can, and we follow the NDIS Practice Standards.{" "}
        <FactText value={{ placeholder: true, label: "Training, first aid and Working with Children Check details" }} />
      </p>
    ),
  },
  {
    q: "Is there a waitlist?",
    node: (
      <p>
        <FactText value={{ placeholder: true, label: "Current wait time for new participants" }} /> Call us on{" "}
        <a href={site.phone.href}>{site.phone.display}</a> and we will tell you honestly how soon we can start.
      </p>
    ),
  },
  {
    q: "Which areas of Melbourne do you cover?",
    node: (
      <p>
        We support people across Melbourne. <FactText value={site.suburbs} /> If you are not sure whether we
        come to you, call us and ask.
      </p>
    ),
  },
  {
    q: "What if I'm not happy with my support?",
    a: "Tell us first. We will listen, fix it quickly and let you know what we changed. You can also contact the NDIS Quality and Safeguards Commission on 1800 035 544 at any time. Making a complaint will never affect your support.",
  },
];

export const contactFaq: FaqItem[] = [
  {
    q: "Do I need an NDIS plan before I contact you?",
    a: "No. If you are still applying, waiting for a plan or getting ready for a plan review, we are happy to talk. We can explain how the NDIS works and what to ask for.",
  },
  {
    q: "Can I contact you on behalf of someone else?",
    a: "Yes. Many enquiries come from family members, carers and friends. With the person's agreement, we will include them in every decision from the first chat.",
  },
  {
    q: "I'm a support coordinator. How do I make a referral?",
    a: "Use our referral form at goldendisability.com.au/refer, or call us directly. Tell us the participant's goals, the supports in their plan and their suburb, and we will confirm capacity quickly.",
  },
  {
    q: "I'm looking for a job. Should I use this form?",
    a: "This form is for people looking for support. If you would like to work with us, you can apply on our Work with us page (goldendisability.com.au/work-with-us) and add your CV if you have one.",
  },
];

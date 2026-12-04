import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { FaqSection, type FaqItem } from "@/components/sections/FaqSection";
import { PageHero } from "@/components/sections/PageHero";
import { contactFaq, homeFaq } from "@/content/faq";
import { services, servicePath } from "@/content/services";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Frequently asked questions",
  description:
    "Answers about the NDIS, getting started, costs, referrals and each of our services. Golden Disability Services, registered NDIS provider in Melbourne.",
  alternates: { canonical: "/faq" },
};

const extra: FaqItem[] = [
  {
    q: "When can I reach you?",
    a: "Our phones are answered 9am to 9pm, every day. Support itself can be arranged 24/7, including evenings, overnight and weekends. You can also book a callback at a time that suits you.",
  },
  {
    q: "How do I become a volunteer?",
    a: "Fill in the short form on our Become a volunteer page. We'll call you for a chat and explain the next steps, including the NDIS Worker Screening Check.",
  },
];

/** Every question on the site, grouped, with one FAQPage schema for the page. */
export default function FaqPage() {
  const seen = new Set(homeFaq.map((f) => f.q.toLowerCase().slice(0, 24)));
  const contactOnly = contactFaq.filter((f) => !seen.has(f.q.toLowerCase().slice(0, 24)));
  const groups = [
    { id: "getting-started", title: "Getting started with us", items: homeFaq },
    { id: "contacting-us", title: "Contacting us, referrals and volunteering", items: [...extra, ...contactOnly] },
    ...services.map((s) => ({ id: `faq-${s.slug}`, title: s.name, items: s.faqs as FaqItem[], href: servicePath(s.slug) })),
  ];
  const all = groups.flatMap((g) => g.items).filter((i) => i.a);
  return (
    <>
      <PageHero
        crumbs={[{ href: "/", label: "Home" }, { label: "FAQ" }]}
        eyebrow="Frequently asked questions"
        title="Clear answers"
        golden="in plain language"
        lead="Everything people usually ask us about the NDIS, getting started and each of our services."
      />

      <nav className="gd-section gd-section--cream l-faq-topics" aria-label="Question topics">
        <div className="gd-container">
          <p className="gd-eyebrow">Jump to a topic</p>
          <ul>
            {groups.map((g) => (
              <li key={g.id}>
                <a href={`#${g.id}`}>{g.title}</a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {groups.map((g, i) => (
        <FaqSection
          key={g.id}
          id={g.id}
          items={g.items}
          title={g.title}
          eyebrow={"href" in g ? "Service" : "General"}
          tone={i % 2 ? "subtle" : "page"}
          schema={false}
          intro={
            "href" in g && g.href ? (
              <Link href={g.href}>
                See the {g.title.toLowerCase()} page <Icon name="arrow-right" size="sm" />
              </Link>
            ) : undefined
          }
        />
      ))}

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: all.map((i) => ({ "@type": "Question", name: i.q, acceptedAnswer: { "@type": "Answer", text: i.a } })),
        }}
      />

      <CtaBanner
        eyebrow="Still wondering?"
        title="Ask us"
        golden="anything at all"
        text={`Call ${site.phone.display}, answered 9am to 9pm every day. Or book a free chat and we'll call you.`}
      />
    </>
  );
}

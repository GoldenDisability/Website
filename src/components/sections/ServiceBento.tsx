import Link from "next/link";
import { Icon } from "../Icon";
import { PhotoPlaceholder } from "../Placeholder";
import { servicePhotos } from "@/content/photos";
import { getService, servicePath } from "@/content/services";

type Tile = { slug: string; variant: "hero-photo" | "gold-half" | "half" | "plain" | "brand" | "wide-photo" | "wide-gold"; photo?: string };

const layout: Tile[] = [
  { slug: "supported-independent-living", variant: "hero-photo", photo: "Housemates and a support worker sharing a meal at home" },
  { slug: "daily-tasks-in-shared-living", variant: "gold-half" },
  { slug: "personal-care-and-daily-living", variant: "half" },
  { slug: "household-tasks-and-gardening", variant: "plain" },
  { slug: "community-participation", variant: "brand" },
  { slug: "innovative-community-participation", variant: "plain" },
  // Wide tile stays a colour block: a portrait photo stretched to 21:9 crops badly.
  { slug: "group-centre-activities", variant: "wide-gold" },
  { slug: "daily-living-and-life-skills", variant: "plain" },
  { slug: "life-transition-support", variant: "brand" },
  { slug: "travel-and-transport", variant: "plain" },
];

const cls: Record<Tile["variant"], string> = {
  "hero-photo": "gd-bento--hero gd-bento-tile--photo",
  "gold-half": "gd-bento--half gd-bento-tile--gold",
  half: "gd-bento--half",
  plain: "",
  brand: "gd-bento-tile--brand",
  "wide-photo": "gd-bento--wide gd-bento-tile--photo",
  "wide-gold": "gd-bento--wide gd-bento-tile--gold",
};

/** Service bento (section 11.3 #3). */

export function ServiceBento() {
  return (
    <section className="gd-section" id="services" aria-labelledby="services-title">
      <div className="gd-container gd-container--xl">
        <div className="gd-section-head">
          <p className="gd-eyebrow">Our services</p>
          <h2 id="services-title">Support for everyday life, at home and out in the world</h2>
          <p className="gd-lead gd-muted">
            Ten NDIS services, one small team. Mix and match them to suit your plan, your goals and your week.
          </p>
        </div>
        <div className="gd-bento">
          {layout.map((t) => {
            const s = getService(t.slug)!;
            const arrow = (
              <span className="gd-bento-tile__arrow" aria-hidden="true">
                <Icon name="arrow-right" />
              </span>
            );
            const heading = (
              <h3>
                <Link href={servicePath(s.slug)}>{s.name}</Link>
              </h3>
            );
            if (t.variant.endsWith("photo")) {
              return (
                <article key={s.slug} className={`gd-bento-tile gd-scroll-reveal ${cls[t.variant]}`}>
                  <div className="gd-bento-tile__media">
                    {/* TODO(content): service photo */}
                    <PhotoPlaceholder shot={t.photo!} style={{ height: "100%", placeItems: "start end", padding: 24 }} seed={t.variant === "wide-photo" ? 1 : 0} photo={servicePhotos[s.slug]?.hero} />
                  </div>
                  <div className="gd-bento-tile__label">
                    {heading}
                    <p>{s.tagline}</p>
                    {arrow}
                  </div>
                </article>
              );
            }
            return (
              <article key={s.slug} className={`gd-bento-tile gd-scroll-reveal ${cls[t.variant]}`}>
                <span className="gd-bento-tile__icon">
                  <Icon name={s.icon} />
                </span>
                {heading}
                <p>{s.tagline}</p>
                {arrow}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

import { Icon, type IconName } from "../Icon";
import { PhotoPlaceholder } from "../Placeholder";
import { homePhotos } from "@/content/photos";
import { site } from "@/content/site";

const promises: { icon: IconName; title: string; text: string }[] = [
  { icon: "users", title: "The same faces, every visit", text: "You meet your support workers before support starts, and we keep the same people with you wherever we can." },
  { icon: "shield-check", title: "Clear costs, no surprises", text: "Everything is charged within the NDIS price limits and written into a plain-English service agreement." },
  { icon: "clock", title: "There when you need us", text: "Support can be arranged 24/7, including evenings, overnight and weekends. Our phones are answered 9am to 9pm, every day." },
  { icon: "heart", title: "Your life, your say", text: "Your goals and your routine lead. If something isn't working, tell us and we'll change it." },
];

/** Answers the worries families bring (ICP 1): strangers, turnover, hidden costs, being judged. */
export function WhyUs() {
  return (
    <section className="gd-section gd-section--lavender" aria-labelledby="promise-title">
      <div className="gd-container">
        <div className="l-split l-split--top">
          <div className="gd-arch-wrap l-arch-sm">
            <div className="gd-arch">
              {/* TODO(content): team photo, 4:5 (support worker with participant at home). */}
              <PhotoPlaceholder shot="Support worker and participant at home (4:5)" tone="day" seed={2} photo={homePhotos.whyUs} />
            </div>
          </div>
          <div>
            <p className="gd-eyebrow">Why families choose us</p>
            <h2 id="promise-title">
              A small team that <span className="gd-highlight">knows your name</span>
            </h2>
            <ul className="l-promises">
              {promises.map((p) => (
                <li key={p.title}>
                  <span className="gd-service__icon"><Icon name={p.icon} /></span>
                  <span>
                    <strong>{p.title}</strong>
                    <span>{p.text}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <figure className="l-vision">
          <blockquote>
            <p>{site.vision}</p>
          </blockquote>
          <figcaption>Our vision</figcaption>
        </figure>
      </div>
    </section>
  );
}

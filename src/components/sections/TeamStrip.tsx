import { Placeholder, PhotoPlaceholder } from "../Placeholder";

/** Team strip (section 11.3 #5). TODO(content): real team photos, names, roles, languages and bios. */
export function TeamStrip({
  title = "A small team that knows your name",
  eyebrow = "The people you'll meet",
  tone = "page",
}: { title?: string; eyebrow?: string; tone?: "page" | "cream" | "lavender" }) {
  const people = ["Support coordinator", "Senior support worker", "Support worker", "Intake and family liaison"];
  return (
    <section className={`gd-section${tone === "page" ? "" : ` gd-section--${tone}`}`} aria-labelledby="team-title">
      <div className="gd-container">
        <div className="l-split l-split--flip l-split--top" style={{ marginBottom: 48 }}>
          <div className="gd-section-head" style={{ marginBottom: 0 }}>
            <p className="gd-eyebrow">{eyebrow}</p>
            <h2 id="team-title">{title}</h2>
          </div>
          <p className="gd-muted" style={{ alignSelf: "end" }}>
            You meet your support workers before support starts, and we keep the same faces wherever we can. If someone
            isn&apos;t the right fit, tell us and we will change it.
          </p>
        </div>
        <div className="l-team-grid">
          {people.map((role, i) => (
            <div className="gd-team" key={i}>
              <div className="gd-team__photo">
                <PhotoPlaceholder shot="Team portrait" style={{ minHeight: 156 }} />
              </div>
              <h3 className="gd-team__name">
                <Placeholder label="Team member name" />
              </h3>
              <p className="gd-team__role">{role}</p>
              <p className="gd-team__bio">
                <Placeholder label="A line in their own words" />
              </p>
              <div className="gd-team__langs">
                <span className="gd-badge gd-badge--purple">English</span>
                <span className="gd-badge gd-badge--purple">
                  <Placeholder label="Other languages" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

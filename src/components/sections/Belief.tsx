import { site, values } from "@/content/site";

/** Vision, mission and values, carried over from the current site. */
export function Belief() {
  return (
    <section className="gd-section gd-section--cream" aria-labelledby="belief-title">
      <div className="gd-container">
        <div className="gd-section-head">
          <p className="gd-eyebrow">Why we do this</p>
          <h2 id="belief-title">
            A meaningful life, <span className="gd-highlight">your way</span>
          </h2>
        </div>
        <div className="l-belief" style={{ marginBottom: 64 }}>
          <div>
            <h3 className="h5" style={{ fontFamily: "var(--font-sans)", fontSize: 18 }}>Our vision</h3>
            <blockquote>
              <p>{site.vision}</p>
            </blockquote>
          </div>
          <div>
            <h3 className="h5" style={{ fontFamily: "var(--font-sans)", fontSize: 18 }}>Our mission</h3>
            <blockquote>
              <p>{site.mission}</p>
            </blockquote>
          </div>
        </div>
        <h3 className="h5" style={{ fontFamily: "var(--font-sans)", fontSize: 18, marginBottom: 20 }}>
          What our values look like day to day
        </h3>
        <ul className="l-values">
          {values.map((v) => (
            <li key={v.name}>
              <strong>{v.name}</strong>
              <span>{v.line}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

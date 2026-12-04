import { Orbit } from "../Motifs";
import { Placeholder } from "../Placeholder";

/** Proof stats on twilight (section 11.3 #8). Only real numbers; the rest are marked placeholders. */
export function StatBand() {
  return (
    <section className="gd-twilight gd-on-brand gd-section" aria-labelledby="stats-title">
      <Orbit style={{ width: 700, height: 700, left: -360, bottom: -420 }} />
      <div className="gd-container">
        <div className="gd-section-head">
          <p className="gd-eyebrow">At a glance</p>
          <h2 id="stats-title">Golden Disability in numbers</h2>
        </div>
        <div className="gd-stats">
          <div className="gd-stat gd-scroll-reveal">
            <span className="gd-stat__value">10</span>
            <span className="gd-stat__label">NDIS services from one small, consistent team</span>
          </div>
          <div className="gd-stat gd-scroll-reveal">
            <span className="gd-stat__value">$0</span>
            <span className="gd-stat__label">Cost of your first chat about your plan</span>
          </div>
          <div className="gd-stat gd-scroll-reveal">
            <span className="gd-stat__value" aria-hidden="true">#</span>
            <span className="gd-stat__label">Languages spoken across our team <Placeholder label="real number" /></span>
          </div>
          <div className="gd-stat gd-scroll-reveal">
            <span className="gd-stat__value" aria-hidden="true">#</span>
            <span className="gd-stat__label">Years supporting Melbourne families <Placeholder label="real number" /></span>
          </div>
        </div>
      </div>
    </section>
  );
}

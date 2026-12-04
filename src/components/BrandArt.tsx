/**
 * Golden-hour scene drawn only from brand geometry (arch, sun, orbit, six dots)
 * in flat brand colours (design system 9.8). Used in arch frames until real
 * photography is supplied. Decorative: hidden from assistive technology.
 * The sun rises as the art scrolls into view (CSS scroll timeline, off under reduced motion).
 */
export function BrandArt({ tone = "dusk", seed = 0 }: { tone?: "dusk" | "day" | "lavender"; seed?: number }) {
  const sx = [200, 150, 250, 180, 225][seed % 5];
  const hill = [
    "M0 420 Q120 380 220 410 T400 400 V500 H0Z",
    "M0 400 Q160 440 260 405 T400 420 V500 H0Z",
    "M0 430 Q100 395 200 415 T400 395 V500 H0Z",
  ][seed % 3];
  const dots = [0, 1, 2, 3, 4, 5].map((i) => {
    const a = Math.PI * (1.12 + i * 0.152);
    return { cx: sx + Math.cos(a) * 168, cy: 420 + Math.sin(a) * 168 };
  });
  return (
    <svg className={`l-art l-art--${tone}`} viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <rect className="l-art__sky" width="400" height="500" />
      <g className="l-art__rings">
        <circle cx={sx} cy="420" r="168" />
        <circle cx={sx} cy="420" r="236" />
        <circle cx={sx} cy="420" r="304" />
      </g>
      <g className="l-art__dots">
        {dots.map((d, i) => (
          <circle key={i} cx={d.cx.toFixed(1)} cy={d.cy.toFixed(1)} r="7" />
        ))}
      </g>
      <circle className="l-art__sun" cx={sx} cy="420" r="104" />
      <path className="l-art__hill" d={hill} />
    </svg>
  );
}

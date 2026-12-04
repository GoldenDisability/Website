import type { CSSProperties } from "react";

/** The Orbit: hairline rings, the six dots and one thick broken arc (section 1.2). */
export function Orbit({ style, drift = false }: { style?: CSSProperties; drift?: boolean }) {
  const dots = [
    [500, 200], [759.8, 350], [759.8, 650], [500, 800], [240.2, 650], [240.2, 350],
  ];
  return (
    <svg
      className={`gd-orbit${drift ? " gd-orbit--drift" : ""}`}
      viewBox="0 0 1000 1000"
      style={style}
      aria-hidden="true"
      focusable="false"
    >
      <g className="gd-orbit__ring">
        <circle cx="500" cy="500" r="490" />
        <circle cx="500" cy="500" r="372" />
        {dots.map(([cx, cy]) => (
          <circle key={`${cx}-${cy}`} className="gd-orbit__dot" cx={cx} cy={cy} r="9" />
        ))}
      </g>
      <g className="gd-orbit__ring gd-orbit__ring--rev">
        <circle className="gd-orbit__arc" cx="500" cy="500" r="432" strokeDasharray="560 118.6" />
      </g>
    </svg>
  );
}

export function Sun({ style, rise = false, deep = false }: { style?: CSSProperties; rise?: boolean; deep?: boolean }) {
  return (
    <span
      className={`gd-sun${rise ? " gd-sun--rise" : ""}${deep ? " gd-sun--deep" : ""}`}
      aria-hidden="true"
      style={style}
    />
  );
}

export function Six() {
  return (
    <span className="gd-six" aria-hidden="true">
      <span /><span /><span /><span /><span /><span />
    </span>
  );
}

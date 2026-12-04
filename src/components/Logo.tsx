/* eslint-disable @next/next/no-img-element */
import Link from "next/link";

/**
 * The logo symbol (official gold mark) in a purple chip, with the design
 * system's typeset wordmark. The old site's wordmark typeface is not used.
 * TODO(content): swap in the official horizontal SVG lockup when supplied.
 */
export function Logo() {
  return (
    <Link className="gd-logo" href="/" aria-label="Golden Disability Services, home">
      <span className="gd-logo__chip">
        <img src="/brand/golden-icon-gold.webp" alt="" width={36} height={36} />
      </span>
      <span className="gd-logo__word" aria-hidden="true">
        GOLDEN<small>DISABILITY SERVICES</small>
      </span>
    </Link>
  );
}

import { isPlaceholder, type Fact } from "@/content/site";
import { BrandArt } from "./BrandArt";

/**
 * Content the business has not supplied yet.
 *
 * The public site never shows unfinished content: placeholders render nothing,
 * and photo slots render brand-geometry art (design system 9.8). For a content
 * review, build with NEXT_PUBLIC_SHOW_PLACEHOLDERS=1 to see every marker.
 * The full list lives in PLACEHOLDERS.md; search the code for TODO(content).
 */
export const showPlaceholders = process.env.NEXT_PUBLIC_SHOW_PLACEHOLDERS === "1";

export function Placeholder({ label }: { label: string }) {
  if (!showPlaceholders) return null;
  return (
    <mark className="l-placeholder" data-placeholder={label}>
      [To be supplied: {label}]
    </mark>
  );
}

export function FactText({ value }: { value: Fact }) {
  return isPlaceholder(value) ? <Placeholder label={value.label} /> : <>{value}</>;
}

/** The value if supplied, otherwise a fallback that reads naturally. */
export function factOr(value: Fact, fallback: string): string {
  return isPlaceholder(value) ? fallback : value;
}

/** Photo slot: brand art until a real, consented photo is supplied. */
export function PhotoPlaceholder({
  shot,
  style,
  tone = "dusk",
  seed = 0,
  photo,
  priority = false,
}: {
  shot: string;
  style?: React.CSSProperties;
  tone?: "dusk" | "day" | "lavender";
  seed?: number;
  /** A supplied photo; when present it replaces the placeholder. */
  photo?: { src: string; alt: string };
  /** Load straight away (hero images above the fold). */
  priority?: boolean;
}) {
  if (photo)
    return (
      // eslint-disable-next-line @next/next/no-img-element -- small pre-sized webp files, also inlined into the static design preview
      <img className="l-photo" src={photo.src} alt={photo.alt} width={512} height={768} loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : undefined} decoding="async" />
    );
  if (!showPlaceholders) return <BrandArt tone={tone} seed={seed} />;
  return (
    <div className="gd-ph" style={style} role="img" aria-label={`Photo to be supplied: ${shot}`}>
      <span>
        Photo to be supplied
        <br />
        <span style={{ fontWeight: 400 }}>{shot}</span>
      </span>
    </div>
  );
}

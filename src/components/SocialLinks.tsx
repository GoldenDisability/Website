import { site } from "@/content/site";

/** Simple outline glyphs in the same style as the Lucide icons; each link also has a visible text label. */
function InstagramGlyph() {
  return (
    <svg className="gd-icon gd-icon--sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
    </svg>
  );
}
function TikTokGlyph() {
  return (
    <svg className="gd-icon gd-icon--sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5" />
      <path d="M14 3c.4 2.6 2.1 4.2 5 4.4" />
    </svg>
  );
}

function FacebookGlyph() {
  return (
    <svg className="gd-icon gd-icon--sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8.5A.5.5 0 0 1 14 8z" />
    </svg>
  );
}

export function SocialLinks() {
  return (
    <ul className="l-social" aria-label="Follow us">
      <li>
        <a href={site.social.facebook} rel="noopener noreferrer" target="_blank">
          <FacebookGlyph /> Facebook<span className="gd-sr-only"> (opens in a new tab)</span>
        </a>
      </li>
      <li>
        <a href={site.social.instagram} rel="noopener noreferrer" target="_blank">
          <InstagramGlyph /> Instagram<span className="gd-sr-only"> (opens in a new tab)</span>
        </a>
      </li>
      <li>
        <a href={site.social.tiktok} rel="noopener noreferrer" target="_blank">
          <TikTokGlyph /> TikTok<span className="gd-sr-only"> (opens in a new tab)</span>
        </a>
      </li>
    </ul>
  );
}

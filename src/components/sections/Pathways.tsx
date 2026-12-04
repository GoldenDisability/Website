import Link from "next/link";
import { Icon, type IconName } from "../Icon";

type Path = { href: string; icon: IconName; title: string; text: string; cta: string };

/** The original site's four pathways, used on Contact and About. */
export const allPathways: Path[] = [
  { href: "/contact#enquire", icon: "hand-heart", title: "Get support", text: "For yourself or someone you care for. Tell us what would help.", cta: "Get in touch" },
  { href: "/schedule-a-callback", icon: "calendar", title: "Schedule a callback", text: "Pick a day and time, and we’ll ring you.", cta: "Book a call" },
  { href: "/refer", icon: "file-text", title: "Make a referral", text: "Support coordinators and professionals: a two-minute form.", cta: "Refer someone" },
  { href: "/work-with-us", icon: "briefcase", title: "Work with us", text: "Apply for a paid support worker role. Add your CV if you have one.", cta: "Apply now" },
  { href: "/become-a-volunteer", icon: "heart", title: "Become a volunteer", text: "Share a few hours and make a real difference.", cta: "Join us" },
];

export function Pathways({
  title = "More ways to connect",
  eyebrow,
  skip,
  tone = "page",
}: {
  title?: string;
  eyebrow?: string;
  /** Leave out the pathway for the page you're already on. */
  skip?: string;
  tone?: "page" | "cream" | "lavender";
}) {
  const items = allPathways.filter((p) => p.href !== skip);
  return (
    <section className={`gd-section${tone === "page" ? "" : ` gd-section--${tone}`}`} aria-labelledby="pathways-title">
      <div className="gd-container">
        {eyebrow && <p className="gd-eyebrow">{eyebrow}</p>}
        <h2 id="pathways-title" style={{ marginBottom: 32 }}>{title}</h2>
        <ul className="l-paths">
          {items.map((p) => (
            <li key={p.href}>
              <Link href={p.href}>
                <span className="l-reach__icon"><Icon name={p.icon} /></span>
                <strong>{p.title}</strong>
                <span className="l-paths__text">{p.text}</span>
                <span className="l-paths__cta">
                  {p.cta} <Icon name="arrow-right" size="sm" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

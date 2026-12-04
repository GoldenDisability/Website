import { Icon, type IconName } from "../Icon";
import { FactText } from "../Placeholder";
import { isPlaceholder, site, type Fact } from "@/content/site";

/**
 * The answers Maria looks for before she calls (ICP 1, section 1.3):
 * are they registered, who turns up, can they take me now.
 */
export function TrustRow() {
  const items: { icon: IconName; label: string; value?: Fact }[] = [
    { icon: "shield-check", label: "Registered NDIS provider", value: site.ndisRegistration },
    { icon: "users", label: "The same small team every visit" },
    { icon: "clock", label: "Support available 24/7" },
  ];
  return (
    <ul className="l-trust" aria-label="Why families choose us">
      {items.map((it) => (
        <li key={it.label}>
          <Icon name={it.icon} size="sm" />
          <span>
            {it.label}
            {it.value && !isPlaceholder(it.value) && (
              <>
                {": "}
                <FactText value={it.value} />
              </>
            )}
          </span>
        </li>
      ))}
    </ul>
  );
}

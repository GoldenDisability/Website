import { site } from "@/content/site";

/** The official "Registered NDIS Provider" mark (supplied by the business). Sits on white so it reads on any background. */
export function NdisBadge({ size = "md" }: { size?: "sm" | "md" }) {
  return (
    <span className={`l-ndis l-ndis--${size}`}>
      {/* eslint-disable-next-line @next/next/no-img-element -- fixed-size brand mark */}
      <img
        src="/photos/ndis-registered-provider.webp"
        width={720}
        height={306}
        alt={`Registered NDIS Provider, registration number ${site.ndisRegistration}`}
        loading="lazy"
        decoding="async"
      />
    </span>
  );
}

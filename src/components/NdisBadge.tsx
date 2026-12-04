import { FactText } from "./Placeholder";
import { site } from "@/content/site";

/** Official "We love NDIS" mark (supplied by the business), with the wording as live text so it reads on any background. */
export function NdisBadge() {
  return (
    <div className="l-ndis">
      {/* eslint-disable-next-line @next/next/no-img-element -- fixed-size brand mark */}
      <img src="/photos/ndis-we-love-ndis.png" width={384} height={384} alt="" loading="lazy" decoding="async" />
      <p>
        <strong>Registered NDIS Provider</strong>
        Registration no. <FactText value={site.ndisRegistration} />
      </p>
    </div>
  );
}

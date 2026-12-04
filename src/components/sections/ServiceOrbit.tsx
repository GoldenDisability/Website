import Link from "next/link";
import { Icon } from "../Icon";
import { servicePath, services } from "@/content/services";

/**
 * Seven services in orbit around the sun. On load they travel out from the
 * centre one by one, then stay still. Pointer users can click a service;
 * the full, accessible list of services follows straight after, so this
 * visual is hidden from assistive technology and skipped by the keyboard.
 */
export function ServiceOrbit() {
  return (
    <div className="l-orbit" aria-hidden="true">
      <span className="l-orbit__ring l-orbit__ring--outer" />
      <span className="l-orbit__ring" />
      <span className="l-orbit__sun">
        <span className="l-orbit__count">{services.length}</span>
        <span className="l-orbit__caption">services</span>
      </span>
      {services.map((s, i) => {
        const angle = -90 + (360 / services.length) * i;
        return (
          <Link
            key={s.slug}
            href={servicePath(s.slug)}
            tabIndex={-1}
            className="l-orbit__item"
            style={{ "--a": `${angle}deg`, "--i": i } as React.CSSProperties}
          >
            <span className="l-orbit__badge">
              <Icon name={s.icon} />
            </span>
            <span className="l-orbit__label">{s.name}</span>
          </Link>
        );
      })}
    </div>
  );
}

"use client";

import { useState } from "react";
import { Icon } from "../Icon";
import { values } from "@/content/site";

/** Values ribbon with the required pause control (WCAG 2.2.2). */
export function ValuesRibbon() {
  const [paused, setPaused] = useState(false);
  const items = values.map((v) => v.name);
  return (
    <div className="gd-ribbon" data-paused={paused} role="region" aria-label="Our values">
      <div className="gd-ribbon__track">
        <div className="gd-ribbon__group">
          {items.map((v) => (
            <span className="gd-ribbon__item" key={v}>{v}</span>
          ))}
        </div>
        <div className="gd-ribbon__group" aria-hidden="true">
          {items.map((v) => (
            <span className="gd-ribbon__item" key={v}>{v}</span>
          ))}
        </div>
      </div>
      <button
        type="button"
        className="gd-icon-btn gd-ribbon__toggle"
        aria-label={paused ? "Play animation" : "Pause animation"}
        aria-pressed={paused}
        onClick={() => setPaused((p) => !p)}
      >
        <Icon name={paused ? "play" : "pause"} />
      </button>
    </div>
  );
}

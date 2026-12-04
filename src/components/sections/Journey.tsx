"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Icon } from "../Icon";
import { site } from "@/content/site";

const steps = [
  {
    kicker: "Step 1",
    title: "We talk",
    text: "Call, text or send a message. Tell us what's going on and what you'd like to be different. Your first chat is free, and there's no obligation.",
  },
  {
    kicker: "Step 2",
    title: "We plan it together",
    text: "We go through your NDIS plan with you, agree times and costs in a plain-English agreement, and you meet your support workers before anything starts.",
  },
  {
    kicker: "Step 3",
    title: "Your support begins",
    text: "On a day that suits you, with people you've already met. We check in after the first few weeks and change anything that isn't right.",
  },
];

/**
 * How it works, told as a scroll story: the scene moves from dusk to golden hour
 * as each step comes into view. Brand geometry only, flat colour per step.
 * Without JavaScript or with reduced motion, every step is readable and the scene
 * simply shows its final state.
 */
export function Journey() {
  const [step, setStep] = useState(0);
  const refs = useRef<(HTMLLIElement | null)[]>([]);

  /** Bring a step to the middle of the screen; the scene follows. */
  const go = (i: number) => {
    const reduced =
      matchMedia("(prefers-reduced-motion: reduce)").matches || document.documentElement.dataset.motion === "reduced";
    refs.current[i]?.scrollIntoView({ block: "center", behavior: reduced ? "auto" : "smooth" });
    setStep(i);
  };

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setStep(Number((e.target as HTMLElement).dataset.step));
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section className="l-journey gd-on-brand" id="how-it-works" aria-labelledby="journey-title" data-journey data-step={step}>
      <div className="gd-container">
        <div className="l-journey__head">
          <p className="gd-eyebrow">How it works</p>
          <h2 id="journey-title">
            From first hello <span className="gd-highlight">to first visit</span>
          </h2>
        </div>
        <div className="l-journey__grid">
          <div className="l-journey__stage">
            <div className="gd-arch-wrap" aria-hidden="true">
              <div className="gd-arch l-journey__arch">
                <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" focusable="false">
                  <rect className="lj-sky" width="400" height="500" />
                  <g className="lj-rings">
                    <circle cx="200" cy="420" r="168" />
                    <circle cx="200" cy="420" r="236" />
                    <circle cx="200" cy="420" r="304" />
                  </g>
                  <g className="lj-dots">
                    {[0, 1, 2, 3, 4, 5].map((i) => {
                      const a = Math.PI * (1.12 + i * 0.152);
                      return <circle key={i} className={`lj-dot lj-dot--${i}`} cx={(200 + Math.cos(a) * 168).toFixed(1)} cy={(420 + Math.sin(a) * 168).toFixed(1)} r="8" />;
                    })}
                  </g>
                  <circle className="lj-sun" cx="200" cy="420" r="110" />
                  <path className="lj-hill" d="M0 420 Q120 380 220 410 T400 400 V500 H0Z" />
                </svg>
              </div>
            </div>
            <div className="l-journey__progress" role="group" aria-label="Steps">
              {steps.map((s, i) => (
                <button
                  key={s.title}
                  type="button"
                  data-on={i <= step}
                  aria-current={i === step ? "step" : undefined}
                  aria-label={`${s.kicker}: ${s.title}`}
                  onClick={() => go(i)}
                >
                  <span />
                </button>
              ))}
            </div>
          </div>
          <ol className="l-journey__steps">
            {steps.map((s, i) => (
              <li
                key={s.title}
                data-step={i}
                data-active={i === step}
                onClick={() => i !== step && go(i)}
                ref={(el) => {
                  refs.current[i] = el;
                }}
              >
                <span className="l-journey__kicker">{s.kicker}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                {i === steps.length - 1 && (
                  <div className="gd-row" style={{ marginTop: 32 }}>
                    <Link className="gd-btn gd-btn--accent gd-btn--lg" href="/contact#book-a-call">
                      Book your free chat <Icon name="arrow-right" />
                    </Link>
                    <a className="gd-btn gd-btn--secondary gd-btn--lg" href={site.phone.href}>
                      <Icon name="phone" /> {site.phone.display}
                    </a>
                  </div>
                )}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

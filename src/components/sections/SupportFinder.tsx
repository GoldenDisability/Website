"use client";

import Link from "next/link";
import { useState } from "react";
import { Icon } from "../Icon";
import { getService, servicePath } from "@/content/services";

/** Needs in everyday words, mapped to services. People pick what sounds like their week. */
const needs = [
  { id: "day", label: "Getting ready each day", services: ["personal-care-and-daily-living"] },
  { id: "home", label: "Keeping the house and garden in order", services: ["household-tasks-and-gardening"] },
  { id: "out", label: "Getting out to enjoy hobbies, sport or the footy", services: ["community-participation"] },
  { id: "friends", label: "Making friends and feeling less alone", services: ["community-participation", "group-centre-activities"] },
  { id: "skills", label: "Learning to cook, budget and live more independently", services: ["daily-living-and-life-skills"] },
  { id: "travel", label: "Getting to appointments, work or activities", services: ["travel-and-transport"] },
  { id: "new", label: "Building confidence and trying new things", services: ["innovative-community-participation"] },
  { id: "group", label: "A regular group or program to belong to", services: ["group-centre-activities"] },
  { id: "unsure", label: "Something else, or not sure yet", services: [] as string[] },
];
const allSlugs = [...new Set(needs.flatMap((n) => n.services))];

/**
 * "What would make your week easier?" An interactive way in for people who
 * don't know NDIS category names. Toggle buttons; results announced politely.
 */
export function SupportFinder() {
  const [picked, setPicked] = useState<string[]>([]);
  const unsure = picked.includes("unsure");
  const matched = new Set(needs.filter((n) => picked.includes(n.id)).flatMap((n) => n.services));
  const toggle = (id: string) => setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));

  return (
    <section className="gd-section gd-section--cream" aria-labelledby="finder-title" data-finder>
      <div className="gd-container">
        <div className="l-finder">
          <div>
            <p className="gd-eyebrow">Find the right support</p>
            <h2 id="finder-title">What would make life a little easier?</h2>
            <p className="gd-muted">
              For yourself or someone you care for. Tap anything that sounds familiar. No NDIS words needed, and if
              you can&apos;t see it here, we can probably still help.
            </p>
            <div className="l-finder__chips" role="group" aria-label="Things you'd like help with">
              {needs.map((n) => (
                <button
                  key={n.id}
                  type="button"
                  className="l-finder__chip"
                  aria-pressed={picked.includes(n.id)}
                  data-services={n.services.join(",")}
                  data-unsure={n.id === "unsure" ? "" : undefined}
                  onClick={() => toggle(n.id)}
                >
                  <Icon name="check" size="sm" />
                  {n.label}
                </button>
              ))}
            </div>
          </div>
          <div className="l-finder__result" aria-live="polite">
            <p className="l-finder__empty" hidden={picked.length > 0}>
              Your matches show up here as you choose.
            </p>
            <div className="l-finder__unsure" hidden={!unsure}>
              <strong>That&apos;s completely fine.</strong>
              <span>
                Most people aren&apos;t sure at first. Tell us a little about your week and we&apos;ll work it out
                together, whatever the disability and whatever the goal.
              </span>
            </div>
            <ul className="l-finder__list">
              {allSlugs.map((slug) => {
                const s = getService(slug)!;
                return (
                  <li key={slug} data-slug={slug} hidden={!matched.has(slug)}>
                    <Link href={servicePath(slug)}>
                      <span className="gd-service__icon"><Icon name={s.icon} /></span>
                      <span>
                        <strong>{s.name}</strong>
                        <span>{s.tagline}</span>
                      </span>
                      <Icon name="arrow-right" />
                    </Link>
                  </li>
                );
              })}
            </ul>
            <Link className="gd-btn gd-btn--primary gd-btn--lg gd-btn--block l-finder__cta" href="/contact#enquire" hidden={picked.length === 0}>
              {matched.size > 0 ? "Ask us about this" : "Talk it through with us"} <Icon name="arrow-right" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

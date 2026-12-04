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
  { id: "home-living", label: "Help living in a shared home", services: ["supported-independent-living", "daily-tasks-in-shared-living"] },
  { id: "change", label: "A big change coming up, like leaving school or moving", services: ["life-transition-support"] },
  { id: "other", label: "Something else", services: [] as string[] },
  { id: "unsure", label: "Not sure yet", services: [] as string[] },
];
const allSlugs = [...new Set(needs.flatMap((n) => n.services))];

/**
 * "What would make your week easier?" An interactive way in for people who
 * don't know NDIS category names. Toggle buttons; results announced politely.
 */
export function SupportFinder() {
  const [picked, setPicked] = useState<string[]>([]);
  const [other, setOther] = useState("");
  const unsure = picked.includes("unsure");
  const wantsOther = picked.includes("other");
  const matched = new Set(needs.filter((n) => picked.includes(n.id)).flatMap((n) => n.services));
  const toggle = (id: string) => setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));

  // What they picked travels to the contact form, so they don't have to type it again.
  const chosen = needs.filter((n) => picked.includes(n.id) && n.services.length).map((n) => n.label);
  const params = new URLSearchParams();
  if (chosen.length) params.set("needs", chosen.join("|"));
  if (wantsOther && other.trim()) params.set("other", other.trim().slice(0, 400));
  if (unsure) params.set("unsure", "1");
  const href = `/contact${params.size ? `?${params}` : ""}#enquire`;

  return (
    <section className="gd-section gd-section--lavender" aria-labelledby="finder-title" data-finder>
      <div className="gd-container">
        <div className="l-finder">
          <div className="l-finder__head">
            <p className="gd-eyebrow">Find the right support</p>
            <h2 id="finder-title">What would make life a little easier?</h2>
            <p className="gd-muted">
              For yourself or someone you care for. Tap anything that sounds familiar. No NDIS words needed.
            </p>
          </div>
          <div className="l-finder__chips" role="group" aria-label="Things you'd like help with">
            {needs.map((n) => (
              <button
                key={n.id}
                type="button"
                className="l-finder__chip"
                aria-pressed={picked.includes(n.id)}
                onClick={() => toggle(n.id)}
              >
                <Icon name="check" size="sm" />
                {n.label}
              </button>
            ))}
          </div>

          <div className="l-finder__result" aria-live="polite" hidden={picked.length === 0}>
            {wantsOther && (
              <div className="l-finder__other">
                <label className="gd-label" htmlFor="finder-other">What would help? <span className="gd-muted">(optional)</span></label>
                <textarea
                  id="finder-other"
                  className="gd-textarea"
                  rows={2}
                  maxLength={400}
                  value={other}
                  onChange={(e) => setOther(e.target.value)}
                  placeholder="For example: help with shopping, or someone to go to the gym with"
                />
              </div>
            )}
            {unsure && (
              <div className="l-finder__unsure">
                <strong>That&apos;s completely fine.</strong>
                <span>
                  Most people aren&apos;t sure at first. Tell us a little about your week and we&apos;ll work it out
                  together, whatever the disability and whatever the goal.
                </span>
              </div>
            )}
            {matched.size > 0 && (
              <ul className="l-finder__list">
                {allSlugs.filter((slug) => matched.has(slug)).map((slug) => {
                  const s = getService(slug)!;
                  return (
                    <li key={slug} data-slug={slug}>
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
            )}
            <Link className="gd-btn gd-btn--primary gd-btn--lg l-finder__cta" href={href}>
              {matched.size > 0 ? "Ask us about this" : "Talk it through with us"} <Icon name="arrow-right" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

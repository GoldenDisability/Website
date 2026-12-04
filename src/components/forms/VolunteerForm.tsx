"use client";

import { useRef, useState } from "react";
import { Icon } from "../Icon";
import { site } from "@/content/site";
import {
  ErrorSummary, Field, Honeypot, Reassurance, SendError, SentMessage,
  isEmail, isPhone, sendEnquiry, type Errors,
} from "./shared";

const labels: Record<string, string> = {
  "vf-name": "Your name",
  "vf-phone": "Phone",
  "vf-email": "Email",
  "vf-role": "How you'd like to help",
  "vf-availability": "When you're free",
};

const roles = [
  { value: "Social buddy", hint: "Join someone for a coffee, a walk or a match" },
  { value: "Event helper", hint: "Help run outings, groups and celebrations" },
  { value: "Mentor", hint: "Share a skill, a hobby or your work experience" },
  { value: "Something else", hint: "Tell us what you have in mind" },
];
const times = ["Weekdays", "Weekends", "Evenings"];

/** Become a volunteer: the original site's form (role, why, availability, dates), made friendlier. */
export function VolunteerForm() {
  const [v, setV] = useState({ name: "", phone: "", email: "", role: "", roleOther: "", why: "", dates: "", website: "" });
  const [avail, setAvail] = useState<string[]>([]);
  const [errors, setErrors] = useState<Errors>({});
  const [state, setState] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const summary = useRef<HTMLDivElement>(null);
  const done = useRef<HTMLDivElement>(null);

  const set = (k: keyof typeof v) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setV((s) => ({ ...s, [k]: e.target.value }));
  const toggle = (t: string) => setAvail((a) => (a.includes(t) ? a.filter((x) => x !== t) : [...a, t]));

  const validate = () => {
    const e: Errors = {};
    if (!v.name.trim()) e["vf-name"] = "Tell us your name";
    if (!v.phone.trim() && !v.email.trim()) e["vf-phone"] = "Add a phone number or an email so we can reply";
    else if (v.phone.trim() && !isPhone(v.phone)) e["vf-phone"] = "Check this, for example 0412 345 678";
    if (v.email.trim() && !isEmail(v.email)) e["vf-email"] = "Check this, for example name@example.com";
    if (!v.role) e["vf-role"] = "Choose one, or “Something else”";
    if (!avail.length) e["vf-availability"] = "Choose at least one";
    return e;
  };

  const onSubmit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) {
      requestAnimationFrame(() => summary.current?.focus());
      return;
    }
    setState("sending");
    const { ok } = await sendEnquiry({
      kind: "volunteer",
      name: v.name,
      phone: v.phone,
      email: v.email,
      role: v.role === "Something else" && v.roleOther.trim() ? `Something else: ${v.roleOther.trim()}` : v.role,
      availability: avail,
      availabilityDates: v.dates,
      message: v.why,
      website: v.website,
    });
    setState(ok ? "sent" : "failed");
    if (ok) requestAnimationFrame(() => done.current?.focus());
  };

  if (state === "sent") {
    return (
      <div className="gd-form-panel" ref={done} tabIndex={-1}>
        <SentMessage title={`Thank you, ${v.name.split(" ")[0]}. We'd love to meet you.`}>
          We&apos;ll be in touch to have a chat and explain the next steps, including the NDIS Worker Screening
          Check. Questions in the meantime? Call <a href={site.phone.href}>{site.phone.display}</a>.
        </SentMessage>
      </div>
    );
  }

  return (
    <form className="gd-form-panel" noValidate onSubmit={onSubmit} aria-labelledby="vf-title">
      <div className="gd-form-panel__head">
        <h2 id="vf-title" style={{ fontSize: 30 }}>Register your interest</h2>
        <p className="gd-muted" style={{ margin: 0 }}>Takes about two minutes. No experience needed.</p>
      </div>
      <ErrorSummary errors={errors} labels={labels} ref={summary} />
      <div className="gd-form-grid">
        <Field id="vf-name" label="Your name" error={errors["vf-name"]}>
          {(a) => <input className="gd-input" autoComplete="name" value={v.name} onChange={set("name")} {...a} />}
        </Field>
        <Field id="vf-phone" label="Phone" error={errors["vf-phone"]}>
          {(a) => <input className="gd-input" type="tel" autoComplete="tel" value={v.phone} onChange={set("phone")} {...a} />}
        </Field>
        <Field id="vf-email" label="Email" optional error={errors["vf-email"]}>
          {(a) => <input className="gd-input" type="email" autoComplete="email" value={v.email} onChange={set("email")} {...a} />}
        </Field>
      </div>

      <div className={`gd-field${errors["vf-role"] ? " gd-field--error" : ""}`} style={{ marginTop: 24 }}>
        <fieldset className="gd-fieldset" id="vf-role" tabIndex={-1} aria-describedby={errors["vf-role"] ? "vf-role-error" : undefined}>
          <legend>How would you like to help?</legend>
          <div className="gd-tiles">
            {roles.map((r) => (
              <label key={r.value} className="gd-tile l-tile-stack">
                <input type="radio" name="vf-role" value={r.value} checked={v.role === r.value} onChange={() => setV((s) => ({ ...s, role: r.value }))} />
                <span>
                  {r.value}
                  <small>{r.hint}</small>
                </span>
              </label>
            ))}
          </div>
        </fieldset>
        {errors["vf-role"] && <p className="gd-msg gd-msg--error" id="vf-role-error"><Icon name="circle-alert" /> {errors["vf-role"]}</p>}
        {v.role === "Something else" && (
          <div style={{ marginTop: 16 }}>
            <Field id="vf-role-other" label="How would you like to help?" hint="Tell us what you have in mind.">
              {(a) => <input className="gd-input" value={v.roleOther} onChange={set("roleOther")} {...a} />}
            </Field>
          </div>
        )}
      </div>

      <div className={`gd-field${errors["vf-availability"] ? " gd-field--error" : ""}`} style={{ marginTop: 24 }}>
        <fieldset className="gd-fieldset" id="vf-availability" tabIndex={-1} aria-describedby={errors["vf-availability"] ? "vf-availability-error" : undefined}>
          <legend>When are you usually free?</legend>
          <div className="gd-tiles l-tiles-3">
            {times.map((t) => (
              <label key={t} className="gd-tile">
                <input type="checkbox" checked={avail.includes(t)} onChange={() => toggle(t)} />
                {t}
              </label>
            ))}
          </div>
        </fieldset>
        {errors["vf-availability"] && <p className="gd-msg gd-msg--error" id="vf-availability-error"><Icon name="circle-alert" /> {errors["vf-availability"]}</p>}
      </div>

      <div className="gd-form-grid" style={{ marginTop: 24 }}>
        <Field id="vf-dates" label="Dates or times that suit you" optional hint="For example “Saturday mornings” or “from March”." span2>
          {(a) => <input className="gd-input" value={v.dates} onChange={set("dates")} {...a} />}
        </Field>
        <Field id="vf-why" label="Why would you like to volunteer?" optional hint="A sentence or two is plenty." span2>
          {(a) => <textarea className="gd-textarea" rows={3} value={v.why} onChange={set("why")} {...a} />}
        </Field>
      </div>

      <Honeypot value={v.website} onChange={(w) => setV((s) => ({ ...s, website: w }))} />
      {state === "failed" && <SendError />}
      <div className="gd-form-foot">
        <Reassurance />
        <button className="gd-btn gd-btn--primary" type="submit" aria-busy={state === "sending"} disabled={state === "sending"}>
          {state === "sending" ? (<><span className="gd-spinner" aria-hidden="true" /> Sending…</>) : (<>Send <Icon name="arrow-right" /></>)}
        </button>
      </div>
      <p className="gd-sr-only" role="status">{state === "sending" ? "Sending" : ""}</p>
    </form>
  );
}

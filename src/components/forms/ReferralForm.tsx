"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { Icon } from "../Icon";
import { site } from "@/content/site";
import { services } from "@/content/services";
import {
  ErrorSummary, Field, Honeypot, SendError, SentMessage,
  isEmail, isPhone, sendEnquiry, type Errors,
} from "./shared";

const labels: Record<string, string> = {
  "rf-name": "Your name",
  "rf-phone": "Your phone",
  "rf-email": "Your email",
  "rf-suburb": "Participant's suburb",
  "rf-services": "Supports needed",
  "rf-urgency": "How soon",
  "rf-consent": "Consent",
};

const urgencies = ["As soon as possible", "Within a few weeks", "Planning ahead"];
const plans = ["Not sure", "NDIA-managed", "Plan-managed", "Self-managed"];

/**
 * Referral form for support coordinators and other professionals.
 * One page, no steps: coordinators fill in dozens of these and want it fast.
 * It asks for the participant's suburb, not their name or health details,
 * so nothing sensitive is sent before we've spoken.
 */
export function ReferralForm() {
  const [v, setV] = useState({
    name: "", org: "", phone: "", email: "", suburb: "", urgency: "", plan: plans[0], notes: "", website: "",
  });
  const [picked, setPicked] = useState<string[]>([]);
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [state, setState] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const summary = useRef<HTMLDivElement>(null);
  const done = useRef<HTMLDivElement>(null);

  const set = (k: keyof typeof v) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setV((s) => ({ ...s, [k]: e.target.value }));
  const toggle = (name: string) => setPicked((p) => (p.includes(name) ? p.filter((x) => x !== name) : [...p, name]));

  const validate = () => {
    const e: Errors = {};
    if (!v.name.trim()) e["rf-name"] = "Tell us your name";
    if (!v.phone.trim()) e["rf-phone"] = "Add a phone number so we can confirm quickly";
    else if (!isPhone(v.phone)) e["rf-phone"] = "Check this, for example 0412 345 678";
    if (v.email.trim() && !isEmail(v.email)) e["rf-email"] = "Check this, for example name@example.com";
    if (!v.suburb.trim()) e["rf-suburb"] = "Add the participant's suburb so we can check we cover it";
    if (!picked.length) e["rf-services"] = "Choose at least one support, or “Not sure yet”";
    if (!v.urgency) e["rf-urgency"] = "Choose how soon support is needed";
    if (!consent) e["rf-consent"] = "Please confirm the participant has agreed to this referral";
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
      kind: "referral",
      audience: "coordinator",
      name: v.name,
      organisation: v.org,
      phone: v.phone,
      email: v.email,
      suburb: v.suburb,
      services: picked,
      urgency: v.urgency,
      planManagement: v.plan,
      message: v.notes,
      consent: true,
      website: v.website,
    });
    setState(ok ? "sent" : "failed");
    if (ok) requestAnimationFrame(() => done.current?.focus());
  };

  if (state === "sent") {
    return (
      <div className="gd-form-panel" ref={done} tabIndex={-1}>
        <SentMessage title={`Thanks, ${v.name.split(" ")[0]}. We've got your referral.`}>
          We&apos;ll call you to confirm capacity and talk through the participant&apos;s goals. If it&apos;s
          urgent, call us now on <a href={site.phone.href}>{site.phone.display}</a>.
        </SentMessage>
      </div>
    );
  }

  return (
    <form className="gd-form-panel" noValidate onSubmit={onSubmit} aria-labelledby="rf-title">
      <div className="gd-form-panel__head">
        <h2 id="rf-title" style={{ fontSize: 30 }}>Referral form</h2>
        <p className="gd-muted" style={{ margin: 0 }}>
          About two minutes. Please don&apos;t include the participant&apos;s name or health details here; we&apos;ll
          ask for what we need when we call you.
        </p>
      </div>
      <ErrorSummary errors={errors} labels={labels} ref={summary} />

      <fieldset className="gd-fieldset l-form-group">
        <legend>About you</legend>
        <div className="gd-form-grid">
          <Field id="rf-name" label="Your name" error={errors["rf-name"]}>
            {(a) => <input className="gd-input" autoComplete="name" value={v.name} onChange={set("name")} {...a} />}
          </Field>
          <Field id="rf-org" label="Organisation" optional>
            {(a) => <input className="gd-input" autoComplete="organization" value={v.org} onChange={set("org")} {...a} />}
          </Field>
          <Field id="rf-phone" label="Your phone" error={errors["rf-phone"]}>
            {(a) => <input className="gd-input" type="tel" autoComplete="tel" value={v.phone} onChange={set("phone")} {...a} />}
          </Field>
          <Field id="rf-email" label="Your email" optional error={errors["rf-email"]}>
            {(a) => <input className="gd-input" type="email" autoComplete="email" value={v.email} onChange={set("email")} {...a} />}
          </Field>
        </div>
      </fieldset>

      <fieldset className="gd-fieldset l-form-group">
        <legend>About the support</legend>
        <div className="gd-form-grid">
          <Field id="rf-suburb" label="Participant's suburb" error={errors["rf-suburb"]}>
            {(a) => <input className="gd-input" value={v.suburb} onChange={set("suburb")} {...a} />}
          </Field>
          <Field id="rf-plan" label="Plan management" optional>
            {(a) => (
              <select className="gd-select" value={v.plan} onChange={set("plan")} {...a}>
                {plans.map((p) => <option key={p}>{p}</option>)}
              </select>
            )}
          </Field>
        </div>

        <div className={`gd-field${errors["rf-services"] ? " gd-field--error" : ""}`} style={{ marginTop: 24 }}>
          <fieldset className="gd-fieldset" id="rf-services" tabIndex={-1} aria-describedby={errors["rf-services"] ? "rf-services-error" : undefined}>
            <legend>Supports needed</legend>
            <div className="gd-tiles">
              {services.map((s) => (
                <label key={s.slug} className="gd-tile">
                  <input type="checkbox" checked={picked.includes(s.name)} onChange={() => toggle(s.name)} />
                  <Icon name={s.icon} /> {s.name}
                </label>
              ))}
              <label className="gd-tile">
                <input type="checkbox" checked={picked.includes("Not sure yet")} onChange={() => toggle("Not sure yet")} />
                <Icon name="compass" /> Not sure yet
              </label>
            </div>
          </fieldset>
          {errors["rf-services"] && (
            <p className="gd-msg gd-msg--error" id="rf-services-error"><Icon name="circle-alert" /> {errors["rf-services"]}</p>
          )}
        </div>

        <div className={`gd-field${errors["rf-urgency"] ? " gd-field--error" : ""}`} style={{ marginTop: 24 }}>
          <fieldset className="gd-fieldset" id="rf-urgency" tabIndex={-1} aria-describedby={errors["rf-urgency"] ? "rf-urgency-error" : undefined}>
            <legend>How soon is support needed?</legend>
            <div className="gd-tiles">
              {urgencies.map((u) => (
                <label key={u} className="gd-tile">
                  <input type="radio" name="rf-urgency" value={u} checked={v.urgency === u} onChange={set("urgency")} />
                  {u}
                </label>
              ))}
            </div>
          </fieldset>
          {errors["rf-urgency"] && (
            <p className="gd-msg gd-msg--error" id="rf-urgency-error"><Icon name="circle-alert" /> {errors["rf-urgency"]}</p>
          )}
        </div>

        <div style={{ marginTop: 24 }}>
          <Field id="rf-notes" label="Goals or anything else we should know" optional hint="For example preferred days, language, or a worker's gender.">
            {(a) => <textarea className="gd-textarea" rows={3} value={v.notes} onChange={set("notes")} {...a} />}
          </Field>
        </div>
      </fieldset>

      <div className={`gd-field${errors["rf-consent"] ? " gd-field--error" : ""}`}>
        <label className="gd-choice" htmlFor="rf-consent">
          <input
            id="rf-consent"
            type="checkbox"
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            aria-invalid={errors["rf-consent"] ? true : undefined}
            aria-describedby={errors["rf-consent"] ? "rf-consent-error" : undefined}
          />
          <span className="gd-choice__box" aria-hidden="true">
            <svg viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" /></svg>
          </span>
          <span className="gd-choice__text">The participant (or their nominee) has agreed to this referral.</span>
        </label>
        {errors["rf-consent"] && (
          <p className="gd-msg gd-msg--error" id="rf-consent-error"><Icon name="circle-alert" /> {errors["rf-consent"]}</p>
        )}
      </div>

      <Honeypot value={v.website} onChange={(w) => setV((s) => ({ ...s, website: w }))} />
      {state === "failed" && <SendError />}
      <div className="gd-form-foot">
        <p className="gd-privacy">
          <Icon name="lock" size="sm" /> We handle referral details under our <Link href="/privacy">privacy policy</Link>.
        </p>
        <button className="gd-btn gd-btn--primary" type="submit" aria-busy={state === "sending"} disabled={state === "sending"}>
          {state === "sending" ? (
            <>
              <span className="gd-spinner" aria-hidden="true" /> Sending…
            </>
          ) : (
            <>
              Send referral <Icon name="arrow-right" />
            </>
          )}
        </button>
      </div>
      <p className="gd-sr-only" role="status">{state === "sending" ? "Sending your referral" : ""}</p>
    </form>
  );
}

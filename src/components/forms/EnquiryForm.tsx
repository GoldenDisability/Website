"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "../Icon";
import { services } from "@/content/services";
import { audiences, site } from "@/content/site";
import {
  ErrorSummary, Field, Honeypot, Reassurance, SendError, SentMessage,
  isEmail, isPhone, sendEnquiry, type Errors,
} from "./shared";

const STEP_TITLES = ["Who is it for?", "What support do you need?", "Your details"];
const labels: Record<string, string> = {
  "eq-audience": "Who is it for",
  "eq-services": "Support needed",
  "eq-name": "Your name",
  "eq-phone": "Phone number",
  "eq-email": "Email address",
};

type State = {
  step: number;
  audience: string;
  services: string[];
  planManagement: string;
  name: string;
  phone: string;
  email: string;
  suburb: string;
  website: string;
};

/**
 * EnquiryForm: three short steps, service preselected, progress in text,
 * focus moves to each step heading, answers survive a reload (sessionStorage).
 */
export function EnquiryForm({ preselect }: { preselect?: string }) {
  const storeKey = `gd-enquiry-${preselect ?? "general"}`;
  const [s, setS] = useState<State>({
    step: 0,
    audience: "",
    services: preselect ? [preselect] : [],
    planManagement: "",
    name: "",
    phone: "",
    email: "",
    suburb: "",
    website: "",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const heading = useRef<HTMLHeadingElement>(null);
  const summary = useRef<HTMLDivElement>(null);
  const moved = useRef(false);

  useEffect(() => {
    try {
      const saved = sessionStorage.getItem(storeKey);
      // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time read of browser-only state after hydration
      if (saved) setS((cur) => ({ ...cur, ...JSON.parse(saved), website: "" }));
    } catch {}
  }, [storeKey]);

  useEffect(() => {
    try {
      sessionStorage.setItem(storeKey, JSON.stringify({ ...s, website: undefined }));
    } catch {}
  }, [s, storeKey]);

  useEffect(() => {
    if (moved.current) heading.current?.focus();
  }, [s.step]);

  const update = <K extends keyof State>(k: K, val: State[K]) => setS((cur) => ({ ...cur, [k]: val }));

  const validate = (step: number): Errors => {
    const e: Errors = {};
    if (step === 0 && !s.audience) e["eq-audience"] = "Choose who the support is for";
    if (step === 1 && !s.services.length) e["eq-services"] = "Choose at least one, or “Not sure yet”";
    if (step === 2) {
      if (!s.name.trim()) e["eq-name"] = "Tell us your name";
      if (!s.phone.trim() && !s.email.trim()) e["eq-phone"] = "Add a phone number or an email address so we can reply";
      else if (s.phone.trim() && !isPhone(s.phone)) e["eq-phone"] = "Check the phone number, for example 0412 345 678";
      if (s.email.trim() && !isEmail(s.email)) e["eq-email"] = "Check the email address, for example name@example.com";
    }
    return e;
  };

  const next = async (ev: React.FormEvent) => {
    ev.preventDefault();
    const e = validate(s.step);
    setErrors(e);
    if (Object.keys(e).length) {
      requestAnimationFrame(() => summary.current?.focus());
      return;
    }
    moved.current = true;
    if (s.step < 2) {
      update("step", s.step + 1);
      return;
    }
    setStatus("sending");
    const { ok } = await sendEnquiry({
      kind: "enquiry",
      audience: s.audience,
      services: s.services,
      planManagement: s.planManagement,
      name: s.name,
      phone: s.phone,
      email: s.email,
      suburb: s.suburb,
      website: s.website,
    });
    setStatus(ok ? "sent" : "failed");
    if (ok) {
      try {
        sessionStorage.removeItem(storeKey);
      } catch {}
      requestAnimationFrame(() => heading.current?.focus());
    }
  };

  const back = () => {
    moved.current = true;
    setErrors({});
    update("step", Math.max(0, s.step - 1));
  };

  const toggleService = (slug: string) =>
    update("services", s.services.includes(slug) ? s.services.filter((x) => x !== slug) : [...s.services, slug]);

  if (status === "sent") {
    return (
      <div className="gd-form-panel">
        <h2 ref={heading} tabIndex={-1} style={{ fontSize: 30 }}>Thank you, {s.name.split(" ")[0]}</h2>
        <SentMessage title="Your enquiry is with our team">
          We will be in touch soon to arrange a free chat. Prefer to talk now? Call{" "}
          <a href={site.phone.href}>{site.phone.display}</a>.
        </SentMessage>
      </div>
    );
  }

  return (
    <form className="gd-form-panel" noValidate onSubmit={next} aria-labelledby="eq-title">
      <ol className="gd-steps" aria-label="Progress">
        {STEP_TITLES.map((t, i) => (
          <li key={t} className={i < s.step ? "is-done" : undefined} aria-current={i === s.step ? "step" : undefined}>
            {i + 1}. {t}
          </li>
        ))}
      </ol>
      <h2 id="eq-title" ref={heading} tabIndex={-1} style={{ fontSize: 30 }}>
        Step {s.step + 1} of 3: {["Who is the support for?", "What support are you looking for?", "How can we reach you?"][s.step]}
      </h2>
      <ErrorSummary errors={errors} labels={labels} ref={summary} />

      {s.step === 0 && (
        <fieldset className="gd-fieldset" aria-describedby={errors["eq-audience"] ? "eq-audience-error" : undefined}>
          <legend className="gd-sr-only">Who is the support for?</legend>
          <div className="gd-tiles" id="eq-audience">
            {audiences.map((a) => (
              <label className="gd-tile" key={a.value}>
                <input
                  type="radio"
                  name="audience"
                  value={a.value}
                  checked={s.audience === a.value}
                  onChange={() => update("audience", a.value)}
                />
                <Icon name={a.value === "coordinator" ? "compass" : a.value === "family" ? "heart" : "users"} /> {a.label}
              </label>
            ))}
          </div>
          {errors["eq-audience"] && (
            <p className="gd-msg gd-msg--error" id="eq-audience-error" style={{ marginTop: 12 }}>
              <Icon name="circle-alert" /> {errors["eq-audience"]}
            </p>
          )}
        </fieldset>
      )}

      {s.step === 1 && (
        <>
          <fieldset className="gd-fieldset" aria-describedby={errors["eq-services"] ? "eq-services-error" : undefined}>
            <legend style={{ marginBottom: 12, fontWeight: 700 }}>Choose all that apply</legend>
            <div className="gd-tiles" id="eq-services">
              {services.map((sv) => (
                <label className="gd-tile" key={sv.slug}>
                  <input type="checkbox" checked={s.services.includes(sv.slug)} onChange={() => toggleService(sv.slug)} />
                  <Icon name={sv.icon} /> {sv.name}
                </label>
              ))}
              <label className="gd-tile">
                <input type="checkbox" checked={s.services.includes("not-sure")} onChange={() => toggleService("not-sure")} />
                <Icon name="compass" /> Not sure yet
              </label>
            </div>
            {errors["eq-services"] && (
              <p className="gd-msg gd-msg--error" id="eq-services-error" style={{ marginTop: 12 }}>
                <Icon name="circle-alert" /> {errors["eq-services"]}
              </p>
            )}
          </fieldset>
          <div style={{ marginTop: 24 }}>
            <Field id="eq-plan" label="How is the NDIS plan managed?" optional>
              {(a) => (
                <select className="gd-select" value={s.planManagement} onChange={(e) => update("planManagement", e.target.value)} {...a}>
                  <option value="">Choose an option</option>
                  <option>Self-managed</option>
                  <option>Plan-managed</option>
                  <option>NDIA-managed</option>
                  <option>No plan yet</option>
                  <option>I don&apos;t know yet</option>
                </select>
              )}
            </Field>
          </div>
        </>
      )}

      {s.step === 2 && (
        <div className="gd-form-grid gd-form-grid--2">
          <Field id="eq-name" label="Your name" error={errors["eq-name"]}>
            {(a) => <input className="gd-input" autoComplete="name" value={s.name} onChange={(e) => update("name", e.target.value)} {...a} />}
          </Field>
          <Field id="eq-phone" label="Phone number" hint="Or leave an email instead" error={errors["eq-phone"]}>
            {(a) => (
              <input className="gd-input" type="tel" inputMode="tel" autoComplete="tel" value={s.phone} onChange={(e) => update("phone", e.target.value)} {...a} />
            )}
          </Field>
          <Field id="eq-email" label="Email address" optional error={errors["eq-email"]}>
            {(a) => (
              <input className="gd-input" type="email" autoComplete="email" value={s.email} onChange={(e) => update("email", e.target.value)} {...a} />
            )}
          </Field>
          <Field id="eq-suburb" label="Suburb" optional>
            {(a) => <input className="gd-input" autoComplete="address-level2" value={s.suburb} onChange={(e) => update("suburb", e.target.value)} {...a} />}
          </Field>
        </div>
      )}

      <Honeypot value={s.website} onChange={(w) => update("website", w)} />
      {status === "failed" && <SendError />}
      <div className="gd-form-foot">
        {s.step > 0 ? (
          <button className="gd-btn gd-btn--tertiary" type="button" onClick={back}>
            Back
          </button>
        ) : (
          <Reassurance />
        )}
        <button className="gd-btn gd-btn--primary" type="submit" aria-busy={status === "sending"} disabled={status === "sending"}>
          {status === "sending" ? (
            <>
              <span className="gd-spinner" aria-hidden="true" /> Sending…
            </>
          ) : s.step < 2 ? (
            <>
              Continue <Icon name="arrow-right" />
            </>
          ) : (
            <>
              Send enquiry <Icon name="arrow-right" />
            </>
          )}
        </button>
      </div>
      {s.step === 2 && (
        <p className="l-note" style={{ marginTop: 16 }}>
          Prefer to talk? Call <a href={site.phone.href}>{site.phone.display}</a>.
        </p>
      )}
    </form>
  );
}

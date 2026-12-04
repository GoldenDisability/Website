"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "../Icon";
import { audiences, site } from "@/content/site";
import {
  ErrorSummary, Field, Honeypot, Reassurance, SendError, SentMessage,
  isEmail, isPhone, sendEnquiry, type Errors,
} from "./shared";

const labels: Record<string, string> = {
  "cf-name": "Your name",
  "cf-reach": "Phone or email",
  "cf-audience": "Who is the support for?",
};

/** When suits you to talk: at a time that suits you. */
const times = ["Morning (9am to 12pm)", "Afternoon (12pm to 5pm)", "Evening (5pm to 9pm)"];

/**
 * ContactForm: four short fields. One box takes a phone number or an email.
 * Preselects "who" from ?for= (coordinator and pathway links).
 */
export function ContactForm() {
  const [v, setV] = useState({ name: "", reach: "", audience: "", time: [] as string[], message: "", website: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [state, setState] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const summary = useRef<HTMLDivElement>(null);
  const done = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const f = q.get("for");
    // Answers from the "Find the right support" picker on the home page.
    const needs = (q.get("needs") || "").split("|").filter(Boolean).slice(0, 12);
    const other = (q.get("other") || "").slice(0, 400);
    const lines = [
      needs.length ? `I'd like help with: ${needs.join("; ")}.` : "",
      other ? `Something else: ${other}` : "",
      q.get("unsure") ? "I'm not sure yet what I need." : "",
    ].filter(Boolean);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time read of browser-only state after hydration
    setV((s) => ({
      ...s,
      audience: f && audiences.some((a) => a.value === f) ? f : s.audience,
      message: lines.length && !s.message ? lines.join("\n") : s.message,
    }));
  }, []);

  const set = (k: keyof typeof v) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setV((s) => ({ ...s, [k]: e.target.value }));

  const reachIsEmail = v.reach.includes("@");

  const validate = () => {
    const e: Errors = {};
    if (!v.name.trim()) e["cf-name"] = "Tell us your name";
    if (!v.reach.trim()) e["cf-reach"] = "Add a phone number or an email address so we can reply";
    else if (reachIsEmail ? !isEmail(v.reach) : !isPhone(v.reach))
      e["cf-reach"] = "Check this, for example 0412 345 678 or name@example.com";
    if (!v.audience) e["cf-audience"] = "Choose who the support is for";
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
      kind: "contact",
      name: v.name,
      phone: reachIsEmail ? "" : v.reach,
      email: reachIsEmail ? v.reach : "",
      audience: v.audience,
      callbackTime: reachIsEmail ? "" : v.time.length ? v.time.join(" or ") : "Any time",
      message: v.message,
      website: v.website,
    });
    setState(ok ? "sent" : "failed");
    if (ok) requestAnimationFrame(() => done.current?.focus());
  };

  if (state === "sent") {
    return (
      <div className="gd-form-panel" ref={done} tabIndex={-1}>
        <SentMessage title={`Thanks, ${v.name.split(" ")[0]}. We've got your message.`}>
          Someone from our team will be in contact with you soon. If it&apos;s urgent, call{" "}
          <a href={site.phone.href}>{site.phone.display}</a>.
        </SentMessage>
      </div>
    );
  }

  return (
    <form className="gd-form-panel" noValidate onSubmit={onSubmit} aria-labelledby="cf-title">
      <div className="gd-form-panel__head">
        <h2 id="cf-title" style={{ fontSize: 30 }}>Or we can get in touch with you</h2>
        <p className="gd-muted" style={{ margin: 0 }}>
          Leave your details and someone from our team will be in contact with you.
        </p>
      </div>
      <ErrorSummary errors={errors} labels={labels} ref={summary} />
      <div className="gd-form-grid">
        <Field id="cf-name" label="Your name" error={errors["cf-name"]}>
          {(a) => <input className="gd-input" autoComplete="name" value={v.name} onChange={set("name")} {...a} />}
        </Field>
        <Field id="cf-reach" label="Phone or email" hint="Whichever you'd like us to use" error={errors["cf-reach"]}>
          {(a) => (
            <input
              className="gd-input"
              autoComplete={reachIsEmail ? "email" : "tel"}
              value={v.reach}
              onChange={set("reach")}
              {...a}
            />
          )}
        </Field>
        <Field id="cf-audience" label="Who is the support for?" error={errors["cf-audience"]}>
          {(a) => (
            <select className="gd-select" value={v.audience} onChange={set("audience")} {...a}>
              <option value="">Choose one</option>
              {audiences.map((o) => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
          )}
        </Field>
        {!reachIsEmail && (
          <div className="gd-field l-span-all">
            <fieldset className="gd-fieldset" id="cf-time">
              <legend>Best time to call <span className="gd-muted">(optional, pick any that work)</span></legend>
              <div className="gd-tiles">
                {times.map((d) => (
                  <label key={d} className="gd-tile">
                    <input
                      type="checkbox"
                      value={d}
                      checked={v.time.includes(d)}
                      onChange={() => setV((s) => ({ ...s, time: s.time.includes(d) ? s.time.filter((x) => x !== d) : [...s.time, d] }))}
                    />
                    {d}
                  </label>
                ))}
              </div>
            </fieldset>
          </div>
        )}
        <Field id="cf-message" label="Anything you'd like us to know?" optional hint="A few words is plenty.">
          {(a) => <textarea className="gd-textarea" rows={3} value={v.message} onChange={set("message")} {...a} />}
        </Field>
      </div>
      <Honeypot value={v.website} onChange={(w) => setV((s) => ({ ...s, website: w }))} />
      {state === "failed" && <SendError />}
      <div className="gd-form-foot">
        <Reassurance />
        <button className="gd-btn gd-btn--primary" type="submit" aria-busy={state === "sending"} disabled={state === "sending"}>
          {state === "sending" ? (
            <>
              <span className="gd-spinner" aria-hidden="true" /> Sending…
            </>
          ) : (
            <>
              Send <Icon name="arrow-right" />
            </>
          )}
        </button>
      </div>
      <p className="gd-sr-only" role="status">{state === "sending" ? "Sending your message" : ""}</p>
    </form>
  );
}

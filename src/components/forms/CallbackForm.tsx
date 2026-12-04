"use client";

import { useRef, useState } from "react";
import { Icon } from "../Icon";
import { audiences, site } from "@/content/site";
import {
  ErrorSummary, Field, Honeypot, Reassurance, SendError, SentMessage,
  isPhone, sendEnquiry, type Errors,
} from "./shared";

const labels: Record<string, string> = {
  "cb-name": "Your name",
  "cb-phone": "Phone number",
  "cb-day": "Day",
  "cb-time": "Time",
};

const days = ["As soon as possible", "Today", "Tomorrow", "Another day"];
const times = ["Morning (9am to 12pm)", "Afternoon (12pm to 5pm)", "Evening (5pm to 9pm)"];

/** Schedule a callback: pick a day and a time window inside phone hours (9am to 9pm, every day). */
export function CallbackForm() {
  const [v, setV] = useState({ name: "", phone: "", day: "", date: "", time: [] as string[], audience: "", message: "", website: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [state, setState] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const summary = useRef<HTMLDivElement>(null);
  const done = useRef<HTMLDivElement>(null);

  const set = (k: keyof typeof v) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setV((s) => ({ ...s, [k]: e.target.value }));

  const validate = () => {
    const e: Errors = {};
    if (!v.name.trim()) e["cb-name"] = "Tell us your name";
    if (!v.phone.trim()) e["cb-phone"] = "Add the number we should call";
    else if (!isPhone(v.phone)) e["cb-phone"] = "Check this, for example 0412 345 678";
    if (!v.day) e["cb-day"] = "Choose a day";
    if (v.day !== "As soon as possible" && v.time.length === 0) e["cb-time"] = "Choose at least one time";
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
      kind: "callback",
      name: v.name,
      phone: v.phone,
      audience: v.audience,
      callbackDay: v.day === "Another day" && v.date ? v.date : v.day,
      callbackTime: v.time.join(" or "),
      message: v.message,
      website: v.website,
    });
    setState(ok ? "sent" : "failed");
    if (ok) requestAnimationFrame(() => done.current?.focus());
  };

  if (state === "sent") {
    const when = v.day === "As soon as possible" ? "as soon as we can" : `${v.day === "Another day" && v.date ? v.date : v.day.toLowerCase()}, ${v.time.map((x) => x.split(" (")[0].toLowerCase()).join(" or ")}`;
    return (
      <div className="gd-form-panel" ref={done} tabIndex={-1}>
        <SentMessage title={`Thanks, ${v.name.split(" ")[0]}. We'll call you ${when}.`}>
          We&apos;ll ring {v.phone}. Need us sooner? Call <a href={site.phone.href}>{site.phone.display}</a>.
        </SentMessage>
      </div>
    );
  }

  const toggleTime = (d: string) => setV((s) => ({ ...s, time: s.time.includes(d) ? s.time.filter((x) => x !== d) : [...s.time, d] }));
  const radios = (name: string, list: string[], value: string, key: "day") => (
    <div className="gd-tiles">
      {list.map((d) => (
        <label key={d} className="gd-tile">
          <input type="radio" name={name} value={d} checked={value === d} onChange={() => setV((s) => ({ ...s, [key]: d }))} />
          {d}
        </label>
      ))}
    </div>
  );

  return (
    <form className="gd-form-panel" noValidate onSubmit={onSubmit} aria-labelledby="cb-title">
      <div className="gd-form-panel__head">
        <h2 id="cb-title" style={{ fontSize: 30 }}>When should we call?</h2>
        <p className="gd-muted" style={{ margin: 0 }}>We call between 9am and 9pm, every day.</p>
      </div>
      <ErrorSummary errors={errors} labels={labels} ref={summary} />
      <div className="gd-form-grid">
        <Field id="cb-name" label="Your name" error={errors["cb-name"]}>
          {(a) => <input className="gd-input" autoComplete="name" value={v.name} onChange={set("name")} {...a} />}
        </Field>
        <Field id="cb-phone" label="Phone number" error={errors["cb-phone"]}>
          {(a) => <input className="gd-input" type="tel" autoComplete="tel" value={v.phone} onChange={set("phone")} {...a} />}
        </Field>
      </div>

      <div className={`gd-field${errors["cb-day"] ? " gd-field--error" : ""}`} style={{ marginTop: 24 }}>
        <fieldset className="gd-fieldset" id="cb-day" tabIndex={-1} aria-describedby={errors["cb-day"] ? "cb-day-error" : undefined}>
          <legend>Which day?</legend>
          {radios("cb-day", days, v.day, "day")}
        </fieldset>
        {errors["cb-day"] && <p className="gd-msg gd-msg--error" id="cb-day-error"><Icon name="circle-alert" /> {errors["cb-day"]}</p>}
      </div>
      {v.day === "Another day" && (
        <div style={{ marginTop: 16 }}>
          <Field id="cb-date" label="Which date?" optional>
            {(a) => <input className="gd-input" type="date" value={v.date} onChange={set("date")} {...a} />}
          </Field>
        </div>
      )}

      {v.day && v.day !== "As soon as possible" && (
        <div className={`gd-field${errors["cb-time"] ? " gd-field--error" : ""}`} style={{ marginTop: 24 }}>
          <fieldset className="gd-fieldset" id="cb-time" tabIndex={-1} aria-describedby={errors["cb-time"] ? "cb-time-error" : undefined}>
            <legend>What time suits you? <span className="gd-muted">(pick any that work)</span></legend>
            <div className="gd-tiles">
              {times.map((d) => (
                <label key={d} className="gd-tile">
                  <input type="checkbox" name="cb-time" value={d} checked={v.time.includes(d)} onChange={() => toggleTime(d)} />
                  {d}
                </label>
              ))}
            </div>
          </fieldset>
          {errors["cb-time"] && <p className="gd-msg gd-msg--error" id="cb-time-error"><Icon name="circle-alert" /> {errors["cb-time"]}</p>}
        </div>
      )}

      <div className="gd-form-grid" style={{ marginTop: 24 }}>
        <Field id="cb-audience" label="Who is the support for?" optional>
          {(a) => (
            <select className="gd-select" value={v.audience} onChange={set("audience")} {...a}>
              <option value="">Choose one</option>
              {audiences.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
          )}
        </Field>
        <Field id="cb-message" label="What would you like to talk about?" optional hint="A few words help us prepare." span2>
          {(a) => <textarea className="gd-textarea" rows={3} value={v.message} onChange={set("message")} {...a} />}
        </Field>
      </div>

      <Honeypot value={v.website} onChange={(w) => setV((s) => ({ ...s, website: w }))} />
      {state === "failed" && <SendError />}
      <div className="gd-form-foot">
        <Reassurance />
        <button className="gd-btn gd-btn--primary" type="submit" aria-busy={state === "sending"} disabled={state === "sending"}>
          {state === "sending" ? (<><span className="gd-spinner" aria-hidden="true" /> Booking…</>) : (<>Book my callback <Icon name="arrow-right" /></>)}
        </button>
      </div>
      <p className="gd-sr-only" role="status">{state === "sending" ? "Booking your callback" : ""}</p>
    </form>
  );
}

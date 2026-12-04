"use client";

import { useRef, useState } from "react";
import { Icon } from "../Icon";
import { site } from "@/content/site";
import { ErrorSummary, Field, Honeypot, Reassurance, SendError, SentMessage, isEmail, isPhone, type Errors } from "./shared";


const roles = [
  { value: "Support worker", hint: "Help participants at home and in the community" },
  { value: "Something else", hint: "Tell us what you have in mind" },
];
const experience = ["New to the sector", "Under 2 years", "2 to 5 years", "5+ years"];
const ANSWERS = ["Yes, I have it", "Not yet, but I'm open to getting it", "No"];
/** What a support worker needs. Each one: have it, open to getting it, or no. */
const requirements = [
  { id: "wsc", label: "NDIS Worker Screening Check", hint: "Needed before you start. We'll guide you through applying." },
  { id: "wwcc", label: "Working With Children Check", hint: "Needed if you support children or young people." },
  { id: "police", label: "National Police Check", hint: "Recent, within the last 12 months." },
  { id: "orientation", label: "NDIS Worker Orientation Module", hint: "Free online course, about 90 minutes." },
  { id: "firstaid", label: "First Aid and CPR certificate", hint: "Current." },
  { id: "cert", label: "Certificate III or IV in Individual Support or Disability", hint: "Or similar. Not essential if you have experience." },
  { id: "identity", label: "Proof of identity", hint: "For example passport, licence and Medicare card. Needed for your screening check." },
  { id: "licence", label: "Driver's licence", hint: "A current Australian licence." },
  { id: "car", label: "Car you can use for work", hint: "Comprehensive insurance, to drive participants." },
  { id: "referees", label: "Two referees", hint: "Work or character references we can contact." },
];
const labels: Record<string, string> = {
  "wf-name": "Your name",
  "wf-phone": "Phone",
  "wf-email": "Email",
  "wf-role": "Role",
  "wf-availability": "When you're free",
  "wf-rights": "Right to work",
  ...Object.fromEntries(requirements.map((r) => [`wf-req-${r.id}`, r.label])),
  "wf-cv": "CV",
};

const times = ["Weekdays", "Weekends", "Evenings", "Overnight"];
const MAX_CV = 4 * 1024 * 1024;

/** Apply for paid work: details, optional CV, sent to the office inbox with the CV attached. */
export function WorkForm() {
  const [v, setV] = useState({ name: "", phone: "", email: "", suburb: "", role: "", experience: "", rights: "", languages: "", about: "", website: "" });
  const [avail, setAvail] = useState<string[]>([]);
  const [req, setReq] = useState<Record<string, string>>({});
  const [cv, setCv] = useState<File | null>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [state, setState] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const summary = useRef<HTMLDivElement>(null);
  const done = useRef<HTMLDivElement>(null);

  const set = (k: keyof typeof v) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setV((s) => ({ ...s, [k]: e.target.value }));
  const toggle = (list: string[], setList: (l: string[]) => void, t: string) =>
    setList(list.includes(t) ? list.filter((x) => x !== t) : [...list, t]);

  const validate = () => {
    const e: Errors = {};
    if (!v.name.trim()) e["wf-name"] = "Tell us your name";
    if (!v.phone.trim() && !v.email.trim()) e["wf-phone"] = "Add a phone number or an email so we can reply";
    else if (v.phone.trim() && !isPhone(v.phone)) e["wf-phone"] = "Check this, for example 0412 345 678";
    if (v.email.trim() && !isEmail(v.email)) e["wf-email"] = "Check this, for example name@example.com";
    if (!v.role) e["wf-role"] = "Choose one, or “Something else”";
    requirements.forEach((r) => {
      if (!req[r.id]) e[`wf-req-${r.id}`] = "Choose one";
    });
    if (!avail.length) e["wf-availability"] = "Choose at least one";
    if (!v.rights) e["wf-rights"] = "Choose yes or no";
    if (cv) {
      if (!/\.(pdf|docx?|PDF|DOCX?)$/.test(cv.name)) e["wf-cv"] = "Please use a PDF or Word file";
      else if (cv.size > MAX_CV) e["wf-cv"] = "That file is over 4 MB. Please send a smaller one";
    }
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
    let ok = false;
    if ((window as unknown as { __GD_PREVIEW__?: boolean }).__GD_PREVIEW__) {
      await new Promise((r) => setTimeout(r, 700));
      ok = true;
    } else {
      try {
        const f = new FormData();
        f.set("name", v.name);
        f.set("phone", v.phone);
        f.set("email", v.email);
        f.set("suburb", v.suburb);
        f.set("role", v.role);
        f.set("experience", v.experience);
        f.set("workRights", v.rights);
        f.set("about", v.about);
        f.set("website", v.website);
        avail.forEach((a) => f.append("availability", a));
        requirements.forEach((r) => f.append("req", `${r.label}::${req[r.id]}`));
        f.set("languages", v.languages);
        if (cv) f.set("cv", cv);
        const res = await fetch("/api/apply", { method: "POST", body: f });
        ok = res.ok;
      } catch {
        ok = false;
      }
    }
    setState(ok ? "sent" : "failed");
    if (ok) requestAnimationFrame(() => done.current?.focus());
  };

  if (state === "sent") {
    return (
      <div className="gd-form-panel" ref={done} tabIndex={-1}>
        <SentMessage title={`Thank you, ${v.name.split(" ")[0]}. We've got your application.`}>
          Someone from our team will be in contact with you soon to talk about the next steps, including the NDIS
          Worker Screening Check. Questions in the meantime? Call <a href={site.phone.href}>{site.phone.display}</a>.
        </SentMessage>
      </div>
    );
  }

  return (
    <form className="gd-form-panel" noValidate onSubmit={onSubmit} aria-labelledby="wf-title">
      <div className="gd-form-panel__head">
        <h2 id="wf-title" style={{ fontSize: 30 }}>Apply for paid work</h2>
        <p className="gd-muted" style={{ margin: 0 }}>Takes about three minutes. Adding a CV is optional.</p>
      </div>
      <ErrorSummary errors={errors} labels={labels} ref={summary} />
      <div className="gd-form-grid">
        <Field id="wf-name" label="Your name" error={errors["wf-name"]}>
          {(a) => <input className="gd-input" autoComplete="name" value={v.name} onChange={set("name")} {...a} />}
        </Field>
        <Field id="wf-phone" label="Phone" error={errors["wf-phone"]}>
          {(a) => <input className="gd-input" type="tel" autoComplete="tel" value={v.phone} onChange={set("phone")} {...a} />}
        </Field>
        <Field id="wf-email" label="Email" optional error={errors["wf-email"]}>
          {(a) => <input className="gd-input" type="email" autoComplete="email" value={v.email} onChange={set("email")} {...a} />}
        </Field>
        <Field id="wf-suburb" label="Your suburb" optional>
          {(a) => <input className="gd-input" autoComplete="address-level2" value={v.suburb} onChange={set("suburb")} {...a} />}
        </Field>
      </div>

      <div className={`gd-field${errors["wf-role"] ? " gd-field--error" : ""}`} style={{ marginTop: 24 }}>
        <fieldset className="gd-fieldset" id="wf-role" tabIndex={-1} aria-describedby={errors["wf-role"] ? "wf-role-error" : undefined}>
          <legend>What kind of work are you after?</legend>
          <div className="gd-tiles">
            {roles.map((r) => (
              <label key={r.value} className="gd-tile l-tile-stack">
                <input type="radio" name="wf-role" value={r.value} checked={v.role === r.value} onChange={() => setV((s) => ({ ...s, role: r.value }))} />
                <span>{r.value}<small>{r.hint}</small></span>
              </label>
            ))}
          </div>
        </fieldset>
        {errors["wf-role"] && <p className="gd-msg gd-msg--error" id="wf-role-error"><Icon name="circle-alert" /> {errors["wf-role"]}</p>}
      </div>

      <div className="gd-field" style={{ marginTop: 24 }}>
        <fieldset className="gd-fieldset">
          <legend>Your experience in disability support</legend>
          <div className="gd-tiles">
            {experience.map((x) => (
              <label key={x} className="gd-tile">
                <input type="radio" name="wf-exp" value={x} checked={v.experience === x} onChange={() => setV((s) => ({ ...s, experience: x }))} />
                {x}
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      <div style={{ marginTop: 24 }}>
        <h3 className="gd-label" style={{ marginBottom: 4 }}>Checks and requirements</h3>
        <p className="gd-hint" style={{ marginTop: 0 }}>
          You don&apos;t need any of these to apply. Every one is optional to have right now, and we&apos;ll support you to get anything you&apos;re missing. Just let us know where you&apos;re up to.
        </p>
        <div className="l-reqs">
          {requirements.map((r) => (
            <Field key={r.id} id={`wf-req-${r.id}`} label={r.label} hint={r.hint} error={errors[`wf-req-${r.id}`]}>
              {(a) => (
                <select className="gd-select" value={req[r.id] ?? ""} onChange={(e) => setReq((s) => ({ ...s, [r.id]: e.target.value }))} {...a}>
                  <option value="">Choose one</option>
                  {ANSWERS.map((x) => <option key={x}>{x}</option>)}
                </select>
              )}
            </Field>
          ))}
        </div>
      </div>

      <div className={`gd-field${errors["wf-availability"] ? " gd-field--error" : ""}`} style={{ marginTop: 24 }}>
        <fieldset className="gd-fieldset" id="wf-availability" tabIndex={-1} aria-describedby={errors["wf-availability"] ? "wf-availability-error" : undefined}>
          <legend>When are you usually free? <span className="gd-muted">(pick any that work)</span></legend>
          <div className="gd-tiles">
            {times.map((t) => (
              <label key={t} className="gd-tile">
                <input type="checkbox" checked={avail.includes(t)} onChange={() => toggle(avail, setAvail, t)} />
                {t}
              </label>
            ))}
          </div>
        </fieldset>
        {errors["wf-availability"] && <p className="gd-msg gd-msg--error" id="wf-availability-error"><Icon name="circle-alert" /> {errors["wf-availability"]}</p>}
      </div>

      <div className={`gd-field${errors["wf-rights"] ? " gd-field--error" : ""}`} style={{ marginTop: 24 }}>
        <fieldset className="gd-fieldset" id="wf-rights" tabIndex={-1} aria-describedby={errors["wf-rights"] ? "wf-rights-error" : undefined}>
          <legend>Do you have the right to work in Australia?</legend>
          <div className="gd-tiles l-tiles-3">
            {["Yes", "No"].map((x) => (
              <label key={x} className="gd-tile">
                <input type="radio" name="wf-rights" value={x} checked={v.rights === x} onChange={() => setV((s) => ({ ...s, rights: x }))} />
                {x}
              </label>
            ))}
          </div>
        </fieldset>
        {errors["wf-rights"] && <p className="gd-msg gd-msg--error" id="wf-rights-error"><Icon name="circle-alert" /> {errors["wf-rights"]}</p>}
      </div>

      <div className="gd-form-grid" style={{ marginTop: 24 }}>
        <Field id="wf-languages" label="Languages you speak besides English" optional hint="It helps us match you with participants." span2>
          {(a) => <input className="gd-input" value={v.languages} onChange={set("languages")} {...a} />}
        </Field>
        <Field id="wf-about" label="Tell us a little about you" optional hint="Why you'd like to work with us, or anything you'd like us to know." span2>
          {(a) => <textarea className="gd-textarea" rows={4} value={v.about} onChange={set("about")} {...a} />}
        </Field>
        <Field id="wf-cv" label="Your CV" optional hint="PDF or Word, up to 4 MB." error={errors["wf-cv"]} span2>
          {(a) => (
            <input
              className="gd-input l-file"
              type="file"
              accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
              onChange={(e) => setCv(e.target.files?.[0] ?? null)}
              {...a}
            />
          )}
        </Field>
      </div>

      <Honeypot value={v.website} onChange={(w) => setV((s) => ({ ...s, website: w }))} />
      {state === "failed" && <SendError />}
      <div className="gd-form-foot">
        <Reassurance />
        <button className="gd-btn gd-btn--primary" type="submit" aria-busy={state === "sending"} disabled={state === "sending"}>
          {state === "sending" ? (<><span className="gd-spinner" aria-hidden="true" /> Sending…</>) : (<>Send application <Icon name="arrow-right" /></>)}
        </button>
      </div>
      <p className="gd-sr-only" role="status">{state === "sending" ? "Sending" : ""}</p>
    </form>
  );
}

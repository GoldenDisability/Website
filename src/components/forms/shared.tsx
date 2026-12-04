"use client";

import Link from "next/link";
import { forwardRef, useEffect, useRef, type ReactNode } from "react";
import { Icon } from "../Icon";
import { site } from "@/content/site";

export type Errors = Record<string, string>;

export type EnquiryPayload = {
  kind: "contact" | "enquiry" | "callback" | "referral" | "volunteer" | "newsletter";
  role?: string;
  availability?: string[];
  availabilityDates?: string;
  organisation?: string;
  urgency?: string;
  consent?: boolean;
  name: string;
  phone?: string;
  email?: string;
  audience?: string;
  suburb?: string;
  message?: string;
  services?: string[];
  planManagement?: string;
  callbackDay?: string;
  callbackTime?: string;
  page?: string;
  website?: string; // honeypot
};

export async function sendEnquiry(payload: EnquiryPayload): Promise<{ ok: boolean }> {
  // Shareable design preview: nothing is sent; the form shows its thank-you state.
  if ((window as unknown as { __GD_PREVIEW__?: boolean }).__GD_PREVIEW__) {
    await new Promise((r) => setTimeout(r, 700));
    return { ok: true };
  }
  try {
    const res = await fetch("/api/enquiry", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...payload, page: window.location.pathname }),
    });
    return { ok: res.ok };
  } catch {
    return { ok: false };
  }
}

export const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());
export const isPhone = (v: string) => v.replace(/[^\d]/g, "").length >= 8;

type FieldProps = {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  optional?: boolean;
  span2?: boolean;
  children: (aria: { id: string; "aria-invalid"?: true; "aria-describedby"?: string }) => ReactNode;
};

/** gd-field with label, hint and an error linked by aria-describedby. */
export function Field({ id, label, error, hint, optional, span2, children }: FieldProps) {
  const describedBy = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ") || undefined;
  const field = (
    <div className={`gd-field${error ? " gd-field--error" : ""}`}>
      <label className="gd-label" htmlFor={id}>
        {label} {optional && <span className="gd-label__opt">(optional)</span>}
      </label>
      {hint && (
        <p className="gd-hint" id={`${id}-hint`}>
          {hint}
        </p>
      )}
      {children({ id, "aria-invalid": error ? true : undefined, "aria-describedby": describedBy })}
      {error && (
        <p className="gd-msg gd-msg--error" id={`${id}-error`}>
          <Icon name="circle-alert" /> {error}
        </p>
      )}
    </div>
  );
  return span2 ? <div className="gd-span-2">{field}</div> : field;
}

/** Error summary with links to each field; receives focus when shown. */
export const ErrorSummary = forwardRef<HTMLDivElement, { errors: Errors; labels: Record<string, string> }>(
  function ErrorSummary({ errors, labels }, ref) {
    const keys = Object.keys(errors);
    if (!keys.length) return null;
    return (
      <div className="gd-alert gd-alert--error gd-error-summary" role="alert" tabIndex={-1} ref={ref} style={{ marginBottom: 24 }}>
        <Icon name="circle-alert" />
        <div>
          <strong>
            Please check {keys.length === 1 ? "1 thing" : `${keys.length} things`} before sending
          </strong>
          <ul>
            {keys.map((k) => (
              <li key={k}>
                <a href={`#${k}`}>
                  {labels[k] ?? k}: {errors[k]}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    );
  },
);

export function useFocusOnChange<T>(value: T, ref: React.RefObject<HTMLElement | null>, enabled = true) {
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (enabled) ref.current?.focus();
  }, [value, ref, enabled]);
}

export function Honeypot({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <div className="l-hp" aria-hidden="true">
      <label htmlFor="website-field">Leave this empty</label>
      <input id="website-field" tabIndex={-1} autoComplete="off" value={value} onChange={(e) => onChange(e.target.value)} />
    </div>
  );
}

export function SentMessage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="gd-alert gd-alert--success" role="status">
      <Icon name="circle-check" />
      <div>
        <strong>{title}</strong>
        <p>{children}</p>
      </div>
    </div>
  );
}

export function SendError() {
  return (
    <div className="gd-alert gd-alert--error l-form-status" role="alert">
      <Icon name="circle-alert" />
      <div>
        <strong>Sorry, your message didn&apos;t send</strong>
        <p>
          Your details are still here, so you can try again. Or call us on{" "}
          <a href={site.phone.href}>{site.phone.display}</a> and we will help straight away.
        </p>
      </div>
    </div>
  );
}

export function Reassurance() {
  return (
    <p className="gd-privacy l-privacy">
      <Icon name="lock" size="sm" />
      <span>
        <strong>Free, no obligation.</strong> We only use your details to reply to you.{" "}
        <Link href="/privacy">Privacy policy</Link>
      </span>
    </p>
  );
}

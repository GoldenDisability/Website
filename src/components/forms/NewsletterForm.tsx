"use client";

import { useState } from "react";
import { isEmail, sendEnquiry } from "./shared";

/** Footer newsletter sign-up (carried over from the original site). One field, inline result. */
export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [hp, setHp] = useState("");
  const [state, setState] = useState<"idle" | "invalid" | "sending" | "sent" | "failed">("idle");

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isEmail(email)) return setState("invalid");
    setState("sending");
    const { ok } = await sendEnquiry({ kind: "newsletter", name: "", email, website: hp });
    setState(ok ? "sent" : "failed");
  };

  if (state === "sent") {
    return <p className="l-news__done" role="status">Thanks, you&apos;re on the list. We send a short update a few times a year.</p>;
  }

  return (
    <form className="l-news" noValidate onSubmit={onSubmit} aria-labelledby="news-title">
      <h2 id="news-title">Newsletter</h2>
      <p>News, events and NDIS updates, a few times a year.</p>
      <div className="l-news__row">
        <label htmlFor="news-email" className="gd-sr-only">Email address</label>
        <input
          id="news-email"
          type="email"
          autoComplete="email"
          placeholder="Your email"
          value={email}
          onChange={(e) => { setEmail(e.target.value); if (state !== "idle") setState("idle"); }}
          aria-invalid={state === "invalid" ? true : undefined}
          aria-describedby="news-msg"
        />
        <input className="l-hp" tabIndex={-1} aria-hidden="true" autoComplete="off" value={hp} onChange={(e) => setHp(e.target.value)} />
        <button type="submit" disabled={state === "sending"}>{state === "sending" ? "Signing up…" : "Sign up"}</button>
      </div>
      <p id="news-msg" className="l-news__msg" role="status">
        {state === "invalid" && "Check your email address, for example name@example.com."}
        {state === "failed" && "Sorry, that didn't work. Please try again, or email us."}
      </p>
    </form>
  );
}

/**
 * Turns a validated enquiry into one clearly laid-out email for the office inbox.
 * Delivered by Resend (https://resend.com) over plain HTTPS, so there are no extra packages.
 *
 * Environment variables (set in Vercel → Settings → Environment Variables):
 *   RESEND_API_KEY   required to send email (a Vercel variable named "Resend" also works)
 *   ENQUIRY_TO       inbox that receives enquiries (default info@goldendisability.com.au)
 *   ENQUIRY_FROM     verified sender, e.g. "Golden Disability Website <website@goldendisability.com.au>"
 */

export type Enquiry = {
  kind: string;
  name: string;
  phone: string;
  email: string;
  audience: string;
  organisation: string;
  suburb: string;
  urgency: string;
  consent: boolean;
  role: string;
  availability: string[];
  availabilityDates: string;
  message: string;
  services: string[];
  planManagement: string;
  callbackDay: string;
  callbackTime: string;
  page: string;
  receivedAt: string;
  /** Extra labelled answers (job applications). */
  extra?: [label: string, value: string][];
};

const KIND: Record<string, { label: string; subject: string }> = {
  contact: { label: "Contact form", subject: "New enquiry" },
  enquiry: { label: "Service enquiry", subject: "New service enquiry" },
  callback: { label: "Callback request", subject: "Callback request" },
  referral: { label: "Referral", subject: "New referral" },
  volunteer: { label: "Volunteer registration", subject: "New volunteer" },
  newsletter: { label: "Newsletter sign-up", subject: "Newsletter sign-up" },
  application: { label: "Job application", subject: "New job application" },
};

const AUDIENCE: Record<string, string> = {
  myself: "Support for themselves",
  family: "Someone they love or care for",
  coordinator: "A participant they support (coordinator or professional)",
  other: "Someone else",
};

type Row = [label: string, value: string];
type Section = { title: string; rows: Row[] };

const has = (r: Row) => r[1].trim() !== "";

/** Groups the answers the way the office reads them: who, what, when, then the message. */
function sections(e: Enquiry): Section[] {
  const who: Row[] = [
    ["Name", e.name],
    ["Phone", e.phone],
    ["Email", e.email],
    ["Organisation", e.organisation],
    ["Suburb", e.suburb],
    ["Who the support is for", AUDIENCE[e.audience] ?? e.audience],
  ];
  const need: Row[] = [
    ["Services", e.services.join(", ")],
    ["Plan management", e.planManagement],
    ["How soon", e.urgency],
    ["Volunteer role", e.role],
    ["Availability", e.availability.join(", ")],
    ["Dates and times that suit", e.availabilityDates],
  ];
  const when: Row[] = [
    ["Callback day", e.callbackDay],
    ["Callback time", e.callbackTime],
  ];
  const out: Section[] = [
    { title: "Who", rows: who.filter(has) },
    { title: "Application", rows: (e.extra ?? []).filter(has) },
    { title: "What they need", rows: need.filter(has) },
    { title: "When to call", rows: when.filter(has) },
    { title: "Their message", rows: ([["", e.message]] as Row[]).filter(has) },
  ];
  return out.filter((s) => s.rows.length);
}

export function subjectFor(e: Enquiry): string {
  const k = KIND[e.kind] ?? KIND.contact;
  if (e.kind === "newsletter") return `${k.subject}: ${e.email}`;
  const urgent = e.urgency === "As soon as possible" ? "URGENT " : "";
  const detail =
    e.kind === "referral" ? [e.organisation, e.suburb].filter(Boolean).join(", ")
    : e.kind === "enquiry" ? e.services[0] ?? ""
    : e.kind === "volunteer" || e.kind === "application" ? e.role.slice(0, 50)
    : e.kind === "callback" ? [e.callbackDay, e.callbackTime.replace(/\s*\([^)]*\)/g, "")].filter(Boolean).join(" ")
    : "";
  return `${urgent}${k.subject}: ${e.name}${detail ? ` (${detail})` : ""}`.replace(/\s+/g, " ").trim();
}

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const sydney = (iso: string) =>
  new Date(iso).toLocaleString("en-AU", { timeZone: "Australia/Melbourne", dateStyle: "full", timeStyle: "short" });

export function renderText(e: Enquiry): string {
  const k = KIND[e.kind] ?? KIND.contact;
  const lines = [`${k.label.toUpperCase()}`, `Received ${sydney(e.receivedAt)}`, e.page ? `From page: ${e.page}` : "", ""];
  for (const s of sections(e)) {
    lines.push(s.title.toUpperCase());
    for (const [label, value] of s.rows) lines.push(label ? `${label}: ${value}` : value);
    lines.push("");
  }
  if (e.kind === "referral") lines.push(`Consent to share details confirmed: ${e.consent ? "yes" : "no"}`, "");
  lines.push("Reply to this email to reply to the customer.");
  return lines.filter((l, i, a) => !(l === "" && a[i - 1] === "")).join("\n");
}

export function renderHtml(e: Enquiry): string {
  const k = KIND[e.kind] ?? KIND.contact;
  const urgent = e.urgency === "As soon as possible";
  const block = (s: Section) => `
    <tr><td style="padding:20px 0 6px;font:700 12px Arial,sans-serif;letter-spacing:.1em;text-transform:uppercase;color:#7a5a1c">${esc(s.title)}</td></tr>
    ${s.rows
      .map(([label, value]) =>
        label
          ? `<tr><td style="padding:6px 0;border-bottom:1px solid #eee7f2;font:16px Arial,sans-serif;color:#2a1536"><span style="display:inline-block;min-width:170px;color:#6b5a78">${esc(label)}</span><strong>${esc(value)}</strong></td></tr>`
          : `<tr><td style="padding:12px 14px;background:#faf6ee;border-left:4px solid #e2b968;font:16px/1.55 Arial,sans-serif;color:#2a1536;white-space:pre-wrap">${esc(value)}</td></tr>`,
      )
      .join("")}`;
  return `<!doctype html><html><body style="margin:0;background:#f4eff8;padding:24px">
  <table role="presentation" width="100%" style="max-width:640px;margin:0 auto;background:#ffffff;border-radius:12px;overflow:hidden" cellpadding="0" cellspacing="0">
    <tr><td style="background:#451b52;padding:20px 28px;font:700 20px Georgia,serif;color:#f3dfb7">${esc(k.label)}${urgent ? ' <span style="background:#f3dfb7;color:#451b52;border-radius:99px;padding:3px 10px;font:700 12px Arial,sans-serif;letter-spacing:.06em;vertical-align:middle">URGENT</span>' : ""}</td></tr>
    <tr><td style="padding:8px 28px 24px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0">
      <tr><td style="padding-top:12px;font:14px Arial,sans-serif;color:#6b5a78">Received ${esc(sydney(e.receivedAt))}${e.page ? ` from <strong>${esc(e.page)}</strong>` : ""}</td></tr>
      ${sections(e).map(block).join("")}
      ${e.kind === "referral" ? `<tr><td style="padding-top:16px;font:14px Arial,sans-serif;color:#6b5a78">Consent to share details confirmed: <strong>${e.consent ? "yes" : "no"}</strong></td></tr>` : ""}
    </table></td></tr>
    <tr><td style="padding:14px 28px;background:#faf6ee;font:13px Arial,sans-serif;color:#6b5a78">Reply to this email to reply to the customer${e.phone ? `, or call <a href="tel:${esc(e.phone.replace(/[^\d+]/g, ""))}" style="color:#451b52">${esc(e.phone)}</a>` : ""}.</td></tr>
  </table></body></html>`;
}

/** Sends the enquiry email. Returns false (never throws) when it could not be delivered. */
export type EmailAttachment = { filename: string; content: string /* base64 */ };

export async function sendEnquiryEmail(e: Enquiry, attachments: EmailAttachment[] = []): Promise<{ ok: boolean; configured: boolean }> {
  const key = process.env.RESEND_API_KEY ?? process.env.Resend;
  if (!key) return { ok: false, configured: false };
  const to = process.env.ENQUIRY_TO || "info@goldendisability.com.au";
  const from = process.env.ENQUIRY_FROM || "Golden Disability Website <website@goldendisability.com.au>";
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [to],
        // Replying goes straight to the customer when they gave an email address.
        ...(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e.email) ? { reply_to: e.email } : {}),
        subject: subjectFor(e),
        html: renderHtml(e),
        text: renderText(e),
        ...(attachments.length ? { attachments } : {}),
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) console.error("Resend rejected the enquiry email", res.status, await res.text().catch(() => ""));
    return { ok: res.ok, configured: true };
  } catch (err) {
    console.error("Enquiry email failed", err);
    return { ok: false, configured: true };
  }
}

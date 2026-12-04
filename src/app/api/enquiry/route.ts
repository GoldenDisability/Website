/**
 * Receives enquiries from the contact form, service-page enquiry form and the
 * callback picker, validates them, and forwards them as JSON to
 * ENQUIRY_WEBHOOK_URL (for example a Microsoft Power Automate, Zapier or Make
 * flow that emails info@ and logs to a spreadsheet).
 *
 * If ENQUIRY_WEBHOOK_URL is not set, the route refuses with 503 so the form
 * tells the visitor to call instead of pretending the message was sent.
 */

const MAX = 2000;
const clean = (v: unknown, max = 200) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "invalid" }, { status: 400 });
  }

  // Honeypot: real people never fill this hidden field. Accept silently.
  if (clean(body.website)) return Response.json({ ok: true });

  const kind = clean(body.kind, 20);
  const enquiry = {
    kind: ["contact", "enquiry", "callback", "referral", "volunteer", "newsletter"].includes(kind) ? kind : "contact",
    name: clean(body.name),
    phone: clean(body.phone, 40),
    email: clean(body.email, 200),
    audience: clean(body.audience, 40),
    organisation: clean(body.organisation, 120),
    suburb: clean(body.suburb, 100),
    urgency: clean(body.urgency, 40),
    consent: body.consent === true,
    role: clean(body.role, 60),
    availability: Array.isArray(body.availability) ? body.availability.map((s) => clean(s, 30)).filter(Boolean).slice(0, 5) : [],
    availabilityDates: clean(body.availabilityDates, 200),
    message: clean(body.message, MAX),
    services: Array.isArray(body.services) ? body.services.map((s) => clean(s, 80)).filter(Boolean).slice(0, 10) : [],
    planManagement: clean(body.planManagement, 40),
    callbackDay: clean(body.callbackDay, 60),
    callbackTime: clean(body.callbackTime, 20),
    page: clean(body.page, 200),
    receivedAt: new Date().toISOString(),
  };

  const needsName = enquiry.kind !== "newsletter";
  if ((needsName && !enquiry.name) || (!enquiry.phone && !enquiry.email)) {
    return Response.json({ error: "missing-fields" }, { status: 422 });
  }

  const webhook = process.env.ENQUIRY_WEBHOOK_URL;
  if (!webhook) {
    console.error("ENQUIRY_WEBHOOK_URL is not set; enquiry not delivered.");
    return Response.json({ error: "not-configured" }, { status: 503 });
  }

  try {
    const res = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(enquiry),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
  } catch (err) {
    console.error("Enquiry delivery failed", err);
    return Response.json({ error: "delivery-failed" }, { status: 502 });
  }

  return Response.json({ ok: true });
}

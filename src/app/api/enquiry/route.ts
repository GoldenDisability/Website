import { sendEnquiryEmail } from "@/lib/enquiry-email";

/**
 * Receives everything a visitor fills in (contact, service enquiry, callback, referral,
 * volunteer, newsletter), validates it, and emails it to the office inbox as one
 * structured message (see src/lib/enquiry-email.ts). An optional ENQUIRY_WEBHOOK_URL
 * also gets the JSON.
 *
 * If nothing is configured the route refuses with 503 so the form tells the visitor to
 * call instead of pretending the message was sent.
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
    role: clean(body.role, 160),
    availability: Array.isArray(body.availability) ? body.availability.map((s) => clean(s, 30)).filter(Boolean).slice(0, 5) : [],
    availabilityDates: clean(body.availabilityDates, 200),
    message: clean(body.message, MAX),
    services: Array.isArray(body.services) ? body.services.map((s) => clean(s, 80)).filter(Boolean).slice(0, 10) : [],
    planManagement: clean(body.planManagement, 40),
    callbackDay: clean(body.callbackDay, 60),
    callbackTime: clean(body.callbackTime, 120),
    page: clean(body.page, 200),
    receivedAt: new Date().toISOString(),
  };

  const needsName = enquiry.kind !== "newsletter";
  if ((needsName && !enquiry.name) || (!enquiry.phone && !enquiry.email)) {
    return Response.json({ error: "missing-fields" }, { status: 422 });
  }

  // Delivery: the office email (Resend) is the main route. An optional webhook (Zapier, Make, a CRM
  // or a spreadsheet) also receives every enquiry as JSON. The visitor sees "sent" only if at least
  // one route accepted it; if none is configured the form says so and asks them to call.
  const webhook = process.env.ENQUIRY_WEBHOOK_URL;
  const [mail, hook] = await Promise.all([
    sendEnquiryEmail(enquiry),
    webhook
      ? fetch(webhook, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(enquiry),
          signal: AbortSignal.timeout(10_000),
        })
          .then((r) => r.ok)
          .catch((err) => {
            console.error("Enquiry webhook failed", err);
            return false;
          })
      : Promise.resolve(null),
  ]);

  if (!mail.configured && !webhook) {
    console.error("Neither RESEND_API_KEY nor ENQUIRY_WEBHOOK_URL is set; enquiry not delivered.");
    return Response.json({ error: "not-configured" }, { status: 503 });
  }
  if (!mail.ok && hook !== true) {
    console.error("Enquiry delivery failed", { mail, hook });
    return Response.json({ error: "delivery-failed" }, { status: 502 });
  }
  return Response.json({ ok: true });
}

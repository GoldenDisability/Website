import { sendEnquiryEmail, type Enquiry } from "@/lib/enquiry-email";

/**
 * Job applications ("Work with us"). Accepts a multipart form with an optional CV, validates it,
 * and emails everything to the office inbox with the CV attached (see src/lib/enquiry-email.ts).
 * Vercel functions accept bodies up to about 4.5 MB, so the CV limit is 4 MB.
 */

const MAX_CV = 4 * 1024 * 1024;
const clean = (v: FormDataEntryValue | null, max = 200) => (typeof v === "string" ? v.trim().slice(0, max) : "");

/** First bytes of the file must match the type it claims to be. */
function looksLikeCv(name: string, bytes: Uint8Array): boolean {
  const ext = name.toLowerCase().split(".").pop();
  const head = (s: string) => s.split("").every((c, i) => bytes[i] === c.charCodeAt(0));
  if (ext === "pdf") return head("%PDF");
  if (ext === "docx") return head("PK");
  if (ext === "doc") return bytes[0] === 0xd0 && bytes[1] === 0xcf;
  return false;
}

export async function POST(request: Request) {
  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return Response.json({ error: "invalid" }, { status: 400 });
  }
  if (clean(form.get("website"))) return Response.json({ ok: true }); // honeypot

  const name = clean(form.get("name"));
  const phone = clean(form.get("phone"), 40);
  const email = clean(form.get("email"), 200);
  if (!name || (!phone && !email)) return Response.json({ error: "missing-fields" }, { status: 422 });

  const attachments: { filename: string; content: string }[] = [];
  const cv = form.get("cv");
  if (cv instanceof File && cv.size > 0) {
    if (cv.size > MAX_CV) return Response.json({ error: "cv-too-large" }, { status: 413 });
    const bytes = new Uint8Array(await cv.arrayBuffer());
    if (!looksLikeCv(cv.name, bytes)) return Response.json({ error: "cv-type" }, { status: 415 });
    const safe = cv.name.replace(/[^\w.\- ]+/g, "_").slice(0, 80);
    attachments.push({ filename: safe, content: Buffer.from(bytes).toString("base64") });
  }

  const list = (k: string) => form.getAll(k).map((v) => clean(v, 80)).filter(Boolean).slice(0, 10);
  // Each answer arrives as "Label::Answer". Only known answers are accepted.
  const ANSWERS = ["Yes, I have it", "Not yet, but I'm open to getting it", "No"];
  const requirementRows: [string, string][] = form
    .getAll("req")
    .map((v) => String(v).slice(0, 160).split("::"))
    .filter((p) => p.length === 2 && ANSWERS.includes(p[1]))
    .slice(0, 12)
    .map(([label, answer]) => [label.slice(0, 80), answer]);

  const enquiry: Enquiry = {
    kind: "application",
    name,
    phone,
    email,
    audience: "",
    organisation: "",
    suburb: clean(form.get("suburb"), 100),
    urgency: "",
    consent: true,
    role: clean(form.get("role"), 160),
    availability: list("availability"),
    availabilityDates: "",
    message: clean(form.get("about"), 2000),
    services: [],
    planManagement: "",
    callbackDay: "",
    callbackTime: "",
    page: "/work-with-us",
    receivedAt: new Date().toISOString(),
    extra: [
      ["Role", clean(form.get("role"), 160)],
      ["Experience", clean(form.get("experience"), 80)],
      ...requirementRows,
      ["Languages besides English", clean(form.get("languages"), 100)],
      ["Right to work in Australia", clean(form.get("workRights"), 20)],
      ["CV", attachments[0] ? `Attached (${attachments[0].filename})` : "Not provided"],
    ],
  };

  const mail = await sendEnquiryEmail(enquiry, attachments);
  if (!mail.configured) return Response.json({ error: "not-configured" }, { status: 503 });
  if (!mail.ok) return Response.json({ error: "delivery-failed" }, { status: 502 });
  return Response.json({ ok: true });
}

/**
 * Single source of truth for business facts.
 *
 * Anything we have NOT been given by Golden Disability Services is a
 * placeholder. Placeholders render as a visible, clearly marked <Placeholder>
 * on the page, and every one is listed in PLACEHOLDERS.md.
 * Search the codebase for "TODO(content)" to find them.
 */

export type PlaceholderValue = { placeholder: true; label: string };
export type Fact = string | PlaceholderValue;

export const ph = (label: string): PlaceholderValue => ({ placeholder: true, label });
export const isPlaceholder = (v: Fact): v is PlaceholderValue =>
  typeof v === "object" && v !== null && "placeholder" in v;

export const site = {
  name: "Golden Disability Services",
  shortName: "Golden Disability",
  url: "https://goldendisability.com.au",
  promise: "Support that fits the life you want.",

  phone: { display: "1800 781 087", href: "tel:1800781087", e164: "+611800781087" },
  mobile: { display: "0467 270 463", href: "tel:0467270463", sms: "sms:0467270463" },
  email: "info@goldendisability.com.au",
  abn: "66 678 102 924",
  region: "Melbourne, Victoria",

  // TODO(content): supply the NDIS registration number.
  ndisRegistration: ph("NDIS registration number") as Fact,
  // Confirmed by the business: phones answered 9am to 9pm, 7 days; support itself
  // can be arranged around the clock (the original site's "24/7 Service").
  hours: "Phones answered 9am to 9pm, every day" as Fact,
  support247: "Support available 24/7",
  email2: "goldendisability@gmail.com",
  // TODO(content): confirm the response-time promise (e.g. "within one business day").
  responseTime: ph("Response time, e.g. within one business day") as Fact,
  // TODO(content): confirm how quickly support usually starts.
  startTime: ph("Usual time to start, e.g. within 2 weeks") as Fact,
  // TODO(content): supply a street address, or confirm we show "Melbourne" only.
  address: ph("Office street address") as Fact,
  // TODO(content): list the suburbs / regions actually served.
  suburbs: ph("Suburbs and regions we serve") as Fact,

  // TODO(content): current capacity (e.g. "Taking new participants in the south-east from January").
  capacity: ph("Current capacity for new participants") as Fact,
  // TODO(content): PDF capability statement for support coordinators (put it in /public/docs/).
  capabilityStatement: ph("Capability statement PDF") as Fact,

  vision:
    "To empower people with disabilities and their families to lead meaningful lives of their choice, experiencing personal health and growth.",
  mission:
    "To provide innovative, high-quality support services to people with disabilities that enhance their lifestyles and enable them to enjoy fulfilled lives.",
} as const;

export const values = [
  { name: "Respect", line: "Your dignity, your choices and your way of doing things come first." },
  { name: "Connectedness", line: "We link you with the people, places and community that matter to you." },
  { name: "Accountability", line: "We are open about what we do, and we fix things quickly when they go wrong." },
  { name: "Innovation", line: "We keep looking for better ways to help you reach your goals." },
  { name: "Quality", line: "Well-trained people, careful planning and support you can rely on." },
  { name: "Always there", line: "Support when you need it, including evenings and weekends." },
] as const;

/** Audience values used by forms and pathways (?for=…). */
export const audiences = [
  { value: "myself", label: "Myself" },
  { value: "family", label: "Someone I love or care for" },
  { value: "coordinator", label: "A participant I support (I'm a coordinator or professional)" },
  { value: "other", label: "Someone else" },
] as const;

export type AudienceValue = (typeof audiences)[number]["value"];

# Content still needed

The public site never shows unfinished content. Missing facts are left out, sentences read naturally without them, and photo slots show purple-and-gold arch art (brand geometry only). To review what's missing, build with `NEXT_PUBLIC_SHOW_PLACEHOLDERS=1`; every gap then shows as a highlighted **[To be supplied: …]** marker or a dashed photo box. In the code, search for `TODO(content)`. Most business facts are set once in `src/content/site.ts`.

## Facts (src/content/site.ts)

| Item | Where it shows | Who it matters to |
|---|---|---|
| NDIS registration number | Footer, service-page trust row, coordinator panel | Everyone; Priya files it |
| Response time (e.g. "within one business day") | Forms, contact page, coordinator panel | Maria, Priya |
| Usual time to start | How it works, step 3 | Maria |
| Current capacity for new participants | Service-page trust row, coordinator panel | Priya, Maria (waitlist fear) |
| Suburbs and regions served | Service pages, coordinator panel, contact page | Priya, Maria |
| Office street address, or confirm "Melbourne" only | Contact page | Everyone |
| Capability statement PDF (put in `public/docs/`) | Coordinator panel | Priya |

## Per service (src/content/services.ts)

- Confirm each service's NDIS support category and budget.
- NDIS line item numbers for each service, shown in the coordinator panel.
- Easy Read version of each service page (Jordan). Link it from the "Who it's for" section.

## People and proof

- **Team:** photos, names, roles, a line in their own words, and the languages they speak. `TeamStrip.tsx` is ready; add it back to the homepage and service pages once these arrive. This is the single biggest trust signal for families.
- **Testimonials:** real, consented, under 40 words, first name only or role. `Testimonials.tsx` is ready to add back.
- **Stats:** `StatBand.tsx` is ready. Use only numbers you can stand behind.
- **Callback time windows:** `CallbackPicker.tsx`. These are examples until hours are confirmed.

## Photos (shot list: design system section 9.6)

- Homepage hero, 4:5
- Bento tiles: two photos
- Each service: hero (4:5) and day-to-day (4:5); the subject is written in each placeholder
- Team portraits
- Service-area map (static image with a text list of suburbs beside it)

## Brand

- Official horizontal logo lockup as SVG. The site currently uses the symbol plus a typeset wordmark from the design system.

## Pages not built yet

Old URLs for these redirect temporarily (see `next.config.ts`). The site doesn't link to them yet.

- **Careers** (Sam, ICP 4). For now, the footer's "Work with us" link opens an email with "Careers" in the subject.
- **For support coordinators hub** (Priya). For now, each service page and the contact page have a coordinator panel.
- About / team, privacy policy, accessibility statement, complaints and feedback.
- Location pages (service × suburb cluster), once the suburbs are confirmed.

## Done

- Hours: 9am to 9pm, every day. Update the Google Business Profile, which says 24 hours, to match.

## Set-up

- `RESEND_API_KEY`: switches on email delivery of every form to info@goldendisability.com.au (verify the domain in Resend first). Until it is set, forms show an error asking people to call. See README.

## Legal and policy pages (need a quick check by the business)

Plain-English drafts are live at /privacy, /terms, /accessibility and /feedback. They are written
for a small registered NDIS provider in Victoria, but they are not legal advice. Before launch:

- Have someone qualified (a lawyer, or your NDIS auditor/consultant) read them against your actual
  Privacy Policy and Complaints Management procedure from your NDIS registration documents, and
  make the website match those documents.
- Confirm where your records and email are stored (e.g. Microsoft 365 region), and whether you add
  analytics later (the privacy page currently says the site uses none; that is true today).
- Confirm the 30-day response time for access requests (privacy page) suits your procedure.
- Referral page (/refer) is live; referrals arrive through the same ENQUIRY_WEBHOOK_URL with
  kind "referral".

## Photos

16 supplied photos are in /public/photos and mapped in src/content/photos.ts (home hero, "Why
families choose us", and a hero + day-to-day photo for each service). They are illustrative images,
so the site never says they show our participants or staff. Replace them with real, consented photos
by overwriting the files with the same names (portrait, at least 1000px tall is ideal).
Not used: the landscape bench photo (duplicate of the hero) and the mural photo with the distorted
wheelchair. Still needed: team headshots.

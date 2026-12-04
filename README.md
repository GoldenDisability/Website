# Golden Disability Services website

A Next.js (App Router) site built from the Golden Disability design system.

- `public/design-system/`: `tokens.css`, `components/bundle.css` and the fonts, copied **verbatim** from the design system. Don't edit them; re-copy them when the system changes.
- `public/site/layout.css`: layout glue only (`l-` classes). It uses tokens only, with no new colours.
- `src/content/`: all words and business facts. Most edits happen here.
- `PLACEHOLDERS.md`: everything still to be supplied.

## Run locally

```bash
npm install
```

```bash
npm run dev
```

Then open http://localhost:3000.

## Enquiry forms

The forms post to `/api/enquiry`, which forwards a JSON payload to the URL in `ENQUIRY_WEBHOOK_URL`. That can be a Zapier or Make webhook, a CRM inbox, or an email service. Until it is set, the API returns 503 and the forms ask people to call. Spam protection is a hidden honeypot field.

## Deploy on Vercel

1. Import this GitHub repository in Vercel (**Add New → Project**). It detects Next.js; no settings are needed.
2. Under **Settings → Environment Variables**, add `ENQUIRY_WEBHOOK_URL` for Production (see `.env.example`). Forms cannot deliver messages until it is set.
3. Under **Settings → Domains**, add `goldendisability.com.au` and `www.goldendisability.com.au`, then change the DNS records as Vercel shows. The old WordPress URLs redirect to their new pages (see `next.config.ts`).
4. Only the Production deployment is indexed by search engines. Preview deployments send `noindex` and a blocking `robots.txt`.

## Before and after launch

- Content still needed is listed in `PLACEHOLDERS.md` (NDIS registration number, suburbs, team photos, testimonials).
- The privacy policy, terms and complaints pages are drafts: have them checked by someone qualified.
- Update the Google Business Profile hours and website link, and submit `/sitemap.xml` in Google Search Console.

# Techmeland website

The public website: catalogue, category pages, buying guides, and quote and contact forms.
The dashboard is a separate project (`../techmeland`).

## Run it

```bash
npm run dev -- --port 3460     # while editing; forms are checked and logged, not sent
npm run build && npm start -- --port 3460     # as visitors will see it
```

## Before going live

1. Copy `.env.example` to `.env.local` (or set these at your host) **before building**:
   - `NEXT_PUBLIC_SITE_URL`: the real address, e.g. `https://example.com`. Canonical links, the sitemap and sharing cards use it.
   - `ENQUIRY_WEBHOOK_URL`: where quote and contact forms are delivered: the dashboard's `/api/webhooks/website`, which adds each one to Leads. `ENQUIRY_WEBHOOK_SECRET` must match `WEBSITE_ENQUIRY_SECRET` in the dashboard's `.env.local`. The website's server must be able to reach the dashboard, so once the site is hosted online the dashboard needs a public address too. Without it a production build refuses submissions, so none are lost silently.
   - `GOOGLE_SITE_VERIFICATION`: from Google Search Console.
2. Fill in phone, WhatsApp, email, address, hours and social links in `lib/site.ts`. Empty ones are not shown.
3. Replace the placeholder products in `lib/data.ts` and photos in `public/images/products/<slug>.jpg`.
4. Have someone technical review `lib/content.ts` and `lib/guides.ts`. They are general buying guidance.
5. Submit `/sitemap.xml` in Google Search Console.

## Where things are

| What | File |
| --- | --- |
| Colours, type, layout | `app/globals.css` (Clinical Jade, no blue) |
| Business details, menu, country | `lib/site.ts` |
| Products and categories | `lib/data.ts` |
| Buying advice, questions, search terms | `lib/content.ts` |
| Guides | `lib/guides.ts` |
| Titles, descriptions, structured data | `lib/seo.ts` |
| Form delivery | `lib/enquiries.ts` |

A new product needs an entry in `lib/data.ts` **and** `lib/content.ts`, plus a photo named after its slug.
Product price data is left out of the structured data until real prices are published.

# Techmeland website

Next.js (App Router) + TypeScript. No UI framework: the design system lives in `app/globals.css`.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Where things are

| What | File |
| --- | --- |
| Contact details, social links, site URL | `lib/site.ts` |
| Categories, products, healthcare environments, image IDs | `lib/data.ts` |
| Form rules (shared by browser and server) | `lib/validation.ts` |
| Enquiry delivery, rate limit, origin check | `lib/enquiries.ts` |
| Colours, type, spacing, every component style | `app/globals.css` |
| Pages | `app/` (`/`, `/products`, `/products/[slug]`, `/categories`, `/about`, `/contact`, `/quote`) |
| Reusable components | `components/` |

## Before going live

1. **Catalogue** — `lib/data.ts` holds representative placeholder listings (generic equipment types, no models, specs, prices or certifications). Replace with the real catalogue.
2. **Contact details and social links** — set them in `lib/site.ts`. Anything left `null` shows a visible "to be added" label.
3. **Enquiry delivery** — set `ENQUIRY_WEBHOOK_URL` (see `.env.example`) to any endpoint that accepts a JSON POST. Without it, submissions are logged in development and refused with a clear message in production, so nothing is silently lost.
4. **Site URL** — set `NEXT_PUBLIC_SITE_URL` for canonical URLs, sitemap and social cards.
5. **Photography** — images are free-licence Unsplash photos chosen to match each item. Swap in Techmeland's own product photography by changing the IDs in `lib/data.ts` (or extend `components/SmartImage.tsx` to accept other sources).

# Techmeland website

The public website: catalogue, category pages, buying guides, and quote and contact forms.
The dashboard is a separate project (`../techmeland`).

## Run it

```bash
npm run dev -- --port 3460     # while editing; forms are checked and logged, not sent
npm run build && npm start -- --port 3460     # as visitors will see it
```

## Put it online with Vercel

The dashboard stays on your computer. The website and the dashboard meet in Supabase, so the website keeps working when your computer is off.

1. **Prepare the database, once.** Follow "Connect the public website" in the dashboard's README. You finish with a secret; keep it for step 4.
2. **Put the latest code on GitHub.** Vercel only sees what has been committed and pushed.
3. Sign in at [vercel.com](https://vercel.com), choose **Add New → Project**, and import the website's repository. Leave every build setting as it is.
4. Before pressing Deploy, open **Environment Variables** and add these for **Production**:

   | Name | Value |
   | --- | --- |
   | `SUPABASE_URL` | Supabase → Project Settings → API Keys / Data API: the project URL, `https://….supabase.co` |
   | `SUPABASE_PUBLISHABLE_KEY` | Same place: the key starting `sb_publishable_` |
   | `WEBSITE_ENQUIRY_SECRET` | The secret from step 1 (the secret, not its hash) |

   **Never** add the key starting `sb_secret_`: it can read every customer record.
   Optional: `NEXT_PUBLIC_SITE_URL` once you have your own domain, and `GOOGLE_SITE_VERIFICATION`.
5. Press **Deploy**. When it finishes, send yourself a test quote from the new address. It should appear under Leads in the dashboard within about 30 seconds.
6. Own domain: **Settings → Domains** in Vercel, then set `NEXT_PUBLIC_SITE_URL` to it (with `https://`).

After changing a variable, go to **Deployments → ⋯ → Redeploy**, or the change has no effect.
Test copies that Vercel makes from other branches ("previews") are hidden from Google. Without the three variables their forms refuse to send, which keeps test enquiries out of the real Leads.

If a form says it can't send: check the three variables, and that the hash in Supabase was made from exactly this secret. Vercel's **Logs** say `refused` for a wrong secret and `busy` when too many arrive (8 per visitor in 10 minutes, 100 an hour in total).

## Products come from the dashboard

Changes to a product in the dashboard show on the website within 5 to 10 minutes: name, category, descriptions, uses, specifications, brand, model, warranty and price. A field left empty there keeps the text from `lib/data.ts`.

- **A price above 0 is shown to everyone.** At 0 the website says "Get a price". The dashboard asks for a selling price whenever you save a product, so saving one publishes its price.
- Marking a product discontinued, or deleting it, removes it from the website.
- A new product gets its own page with general buying advice and a "Photo to follow" picture. To add a photo and tailored text, give it an entry in `lib/data.ts` and `lib/content.ts` and a photo at `public/images/products/<slug>.jpg`.
- Cost, stock, supplier and SKU never leave the database.
- If Supabase can't be reached, visitors see the last copy, or the built-in catalogue.

## Before going live

1. Connect the dashboard (above). Every variable is explained in `.env.example`.
2. Fill in phone, WhatsApp, email, address, hours and social links in `lib/site.ts`. Empty ones are not shown. Real customer comments go in `testimonials` in the same file; the homepage shows them once there is at least one.
   Homepage product photos without a background live in `public/images/cutouts` and are listed in `showcase` in `lib/data.ts`.
3. Replace the placeholder products (in the dashboard, or `lib/data.ts`) and photos in `public/images/products/<slug>.jpg`.
4. Have someone technical review `lib/content.ts` and `lib/guides.ts`. They are general buying guidance.
5. Submit `/sitemap.xml` in Google Search Console.

## Where things are

| What | File |
| --- | --- |
| Colours, type, layout | `app/globals.css` (Clinical Jade, no blue) |
| Business details, menu, country | `lib/site.ts` |
| Categories, photos and built-in products | `lib/data.ts` |
| Products from the dashboard | `lib/catalogue.ts`, `lib/supabase.ts` |
| Buying advice, questions, search terms | `lib/content.ts` |
| Guides | `lib/guides.ts` |
| 3D show on the homepage | `lib/models3d.ts` (the models), `lib/stage3d.ts`, `components/Hero3D.tsx` |
| Titles, descriptions, structured data | `lib/seo.ts` |
| Form delivery | `lib/enquiries.ts` |

Price data for search engines is added to a product's page only when it has a price.

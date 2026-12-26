import "server-only";
import { unstable_cache } from "next/cache";
import { cache } from "react";
import { categories, products as local, type Product } from "./data";
import { callSupabase, supabaseConfig } from "./supabase";

/**
 * The catalogue visitors see: lib/data.ts with the dashboard's products laid over it.
 *
 * Dashboard values win where they are filled in. So does an uploaded photo; the others and the search copy stay local. A product marked discontinued (or
 * deleted) in the dashboard disappears; one that exists only in the dashboard is added. Refreshed about every 5 minutes.
 * If Supabase is not set up, slow or down, the last good copy is used, or lib/data.ts when there is none.
 */
const PLACEHOLDER = "/images/placeholder.svg";
const text = (v: unknown) => (typeof v === "string" ? v.trim() : "");
const list = (v: unknown): unknown[] => (Array.isArray(v) ? v : []);

/** A photo uploaded in the dashboard: the only ones next.config.mjs lets the image optimiser fetch. Its own /products/… paths don't exist here. */
const uploaded = (image: string) => image.startsWith(`${supabaseConfig()?.url}/storage/v1/object/public/`);

function merge(rows: unknown[]): Product[] {
  const seen = new Set<string>(), out: Product[] = [];
  for (const row of rows as Record<string, unknown>[]) {
    const slug = text(row?.slug), name = text(row?.name);
    if (!/^[a-z0-9-]+$/.test(slug) || !name || seen.has(slug)) continue;
    seen.add(slug);
    const base = local.find((p) => p.slug === slug);
    const category = categories.find((c) => c.name.toLowerCase() === text(row.category).toLowerCase())?.slug ?? base?.category ?? "";
    const summary = text(row.summary) || base?.summary || "Ask us for suitable models, specifications and a price.";
    const uses = list(row.uses).map(text).filter(Boolean);
    const specs = (list(row.specs) as Record<string, unknown>[]).map((s) => ({ label: text(s?.label), value: text(s?.value) })).filter((s) => s.label && s.value);
    const photos = [...new Set([row.image, ...list(row.photos)].map(text))].filter(uploaded);
    out.push({
      ...(base ?? { image: "", imageAlt: name, photo: PLACEHOLDER }),
      ...(photos.length > 0 && { photo: photos[0], photos, imageAlt: name, focus: undefined }),
      slug, name, category, summary,
      description: text(row.description) || base?.description || summary,
      applications: uses.length ? uses : base?.applications ?? [],
      specs, brand: text(row.brand), model: text(row.model),
      warrantyMonths: Number(row.warranty_months) || 0,
      price: Number(row.price) || 0,
    });
  }
  // Nothing at all means a database without a catalogue, not a shop with nothing to sell.
  if (!out.length) throw new Error("Supabase returned no products");
  return out;
}

// After a failure, wait a little before trying again, so an outage doesn't slow down every page.
let retryAt = 0;
const fetchProducts = unstable_cache(
  async () => {
    if (Date.now() < retryAt) throw new Error("Supabase failed a moment ago");
    try {
      return merge(list(await callSupabase("website_products", 5000)));
    } catch (e) {
      retryAt = Date.now() + 30_000;
      throw e;
    }
  },
  ["website-products", process.env.SUPABASE_URL ?? ""],
  { revalidate: 300 },
);

export const getProducts = cache(async (): Promise<Product[]> => {
  if (!supabaseConfig()) return local;
  try {
    return await fetchProducts();
  } catch (e) {
    console.error("[catalogue] using lib/data.ts:", (e as Error).message);
    return local;
  }
});

export const findProduct = async (slug: string) => (await getProducts()).find((p) => p.slug === slug);
/** False for products that only have the "photo to follow" picture. */
export const hasPhoto = (p: Product) => p.photo !== PLACEHOLDER;

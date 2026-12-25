import type { MetadataRoute } from "next";
import { getProducts, hasPhoto } from "@/lib/catalogue";
import { categories, productImage } from "@/lib/data";
import { guides } from "@/lib/guides";
import { abs } from "@/lib/seo";

export const revalidate = 300;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const products = await getProducts();
  return [
    ...["/", "/products", "/categories", "/guides", "/about", "/contact", "/quote"].map((p) => ({ url: abs(p) })),
    ...categories.map((c) => ({ url: abs(`/categories/${c.slug}`) })),
    ...products.map((p) => ({ url: abs(`/products/${p.slug}`), ...(hasPhoto(p) && { images: [abs(productImage(p))] }) })),
    ...guides.map((g) => ({ url: abs(`/guides/${g.slug}`), lastModified: g.published })),
  ];
}

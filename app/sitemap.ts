import type { MetadataRoute } from "next";
import { categories, productImage, products } from "@/lib/data";
import { guides } from "@/lib/guides";
import { abs } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...["/", "/products", "/categories", "/guides", "/about", "/contact", "/quote"].map((p) => ({ url: abs(p) })),
    ...categories.map((c) => ({ url: abs(`/categories/${c.slug}`) })),
    ...products.map((p) => ({ url: abs(`/products/${p.slug}`), images: [abs(productImage(p))] })),
    ...guides.map((g) => ({ url: abs(`/guides/${g.slug}`), lastModified: g.published })),
  ];
}

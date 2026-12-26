import type { Metadata } from "next";
import { productImages, type Product } from "./data";
import { site } from "./site";

/** "Hospital bed" -> "Hospital Bed", for page titles. */
export const titleCase = (s: string) => s.replace(/(^|[\s-])([a-z])/g, (m, a, b) => a + b.toUpperCase()).replace(/ (And|Of|For) /g, (m) => m.toLowerCase());

export const abs = (path: string) => (path === "/" ? site.url : path.startsWith("https://") ? path : `${site.url}${path}`);

/** Every page's title, description, canonical address and sharing card, in one place. */
export function pageMeta({ title, description, path, image, type = "website" }: { title: string; description: string; path: string; image?: string; type?: "website" | "article" }): Metadata {
  // Google cuts titles at roughly 60 characters, so the brand is only added where it fits.
  const branded = `${title} | ${site.name}`;
  const full = title.includes(site.name) || branded.length > 62 ? title : branded;
  const images = [image ?? "/opengraph-image"];
  return {
    title: { absolute: full },
    description,
    alternates: { canonical: abs(path) },
    openGraph: { type, siteName: site.name, locale: "en_NG", url: abs(path), title: full, description, images },
    twitter: { card: "summary_large_image", title: full, description, images },
  };
}

export type Crumb = { label: string; href?: string };

export const breadcrumbLd = (crumbs: Crumb[], current: string) => ({
  "@type": "BreadcrumbList",
  itemListElement: [{ label: "Home", href: "/" }, ...crumbs].map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.label, item: abs(c.href ?? current) })),
});

const orgId = `${site.url}/#organization`;

export function organizationLd() {
  const { contact, social } = site;
  const sameAs = social.map((s) => s.url).filter(Boolean);
  return [
    {
      "@type": "Organization",
      "@id": orgId,
      name: site.name,
      url: site.url,
      logo: abs("/logo.svg"),
      description: site.description,
      areaServed: { "@type": "Country", name: site.country },
      ...(contact.phone && { telephone: contact.phone }),
      ...(contact.email && { email: contact.email }),
      ...(contact.address && { address: { "@type": "PostalAddress", streetAddress: contact.address, addressCountry: site.countryCode } }),
      ...(sameAs.length && { sameAs }),
    },
    { "@type": "WebSite", "@id": `${site.url}/#website`, name: site.name, url: site.url, inLanguage: "en-NG", publisher: { "@id": orgId } },
  ];
}

export const itemListLd = (name: string, items: { name: string; path: string }[]) => ({
  "@type": "ItemList",
  name,
  itemListElement: items.map((p, i) => ({ "@type": "ListItem", position: i + 1, name: p.name, url: abs(p.path) })),
});

/** Only for products with a published price: search engines reject a product entry without one. */
export const productLd = (p: Product, path: string, category?: string) => ({
  "@type": "Product",
  name: p.name,
  description: p.description,
  image: productImages(p).map(abs),
  url: abs(path),
  ...(category && { category }),
  ...(p.brand && { brand: { "@type": "Brand", name: p.brand } }),
  ...(p.model && { model: p.model }),
  offers: { "@type": "Offer", url: abs(path), priceCurrency: "NGN", price: p.price, seller: { "@id": orgId } },
});
export { orgId };

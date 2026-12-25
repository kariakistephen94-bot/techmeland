/** The address to use in canonical links and the sitemap. On Vercel a leftover localhost value is ignored. */
function siteUrl() {
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  let url = process.env.NEXT_PUBLIC_SITE_URL?.trim() || "";
  if (vercel && /^(https?:\/\/)?(localhost|127\.)/.test(url)) url = "";
  url ||= vercel || "http://localhost:3000";
  return (/^https?:\/\//.test(url) ? url : `https://${url}`).replace(/\/+$/, "");
}

/**
 * Site-wide configuration.
 *
 * Fill in the contact details and social links here and they appear
 * everywhere (footer, contact page, structured data for Google).
 * Anything left as `null` is simply not shown.
 */
export const site = {
  name: "Techmeland",
  /** Where you sell. Used in page titles, headings and structured data. */
  country: "Nigeria",
  countryCode: "NG",
  description:
    "Techmeland supplies medical equipment to hospitals, clinics, laboratories and diagnostic centres in Nigeria. Browse by department and request a quote.",
  /** NEXT_PUBLIC_SITE_URL, or the address Vercel gives the live site. */
  url: siteUrl(),
  contact: {
    phone: null as string | null,
    /** WhatsApp number in international format, digits only, e.g. "2348030000000". Adds a WhatsApp button. */
    whatsapp: null as string | null,
    email: null as string | null,
    address: null as string | null,
    hours: null as string | null,
  },
  social: [
    { name: "LinkedIn", url: null as string | null },
    { name: "Facebook", url: null as string | null },
    { name: "Instagram", url: null as string | null },
    { name: "X", url: null as string | null },
  ],
};

/**
 * Real customer comments, used with their permission. The homepage section
 * appears as soon as there is one here, and stays hidden while the list is empty.
 */
export const testimonials: { quote: string; name: string; role: string }[] = [];

export const nav = [
  { label: "Products", href: "/products" },
  { label: "Categories", href: "/categories" },
  { label: "Buying guides", href: "/guides" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

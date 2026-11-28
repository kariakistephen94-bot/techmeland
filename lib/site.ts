/**
 * Site-wide configuration.
 *
 * Contact details and social profiles are intentionally left as
 * placeholders: fill them in here and they update everywhere
 * (footer, contact page, metadata). Anything left as `null` is rendered
 * with a visible "to be added" label instead of an invented value.
 */
export const site = {
  name: "Techmeland",
  tagline: "Advanced medical equipment. Better healthcare outcomes.",
  description:
    "Techmeland supplies reliable, high-quality medical equipment and technology to hospitals, diagnostic centres, laboratories, clinics and healthcare professionals.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  contact: {
    phone: null as string | null,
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

export const nav = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products" },
  { label: "Categories", href: "/categories" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
];

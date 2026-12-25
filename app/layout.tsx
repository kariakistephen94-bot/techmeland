import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import JsonLd from "@/components/JsonLd";
import { themeScript } from "@/lib/theme";
import { organizationLd } from "@/lib/seo";
import { site } from "@/lib/site";
import "./globals.css";

const sans = Geist({ subsets: ["latin", "latin-ext"], variable: "--font-geist", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `Medical Equipment Supplier in ${site.country} | ${site.name}`, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  // Paste the code Google Search Console gives you into GOOGLE_SITE_VERIFICATION to prove you own the site.
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION || undefined },
};

export const viewport: Viewport = { themeColor: "#03130D", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-NG" className={sans.variable} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <JsonLd graph={organizationLd()} />
      </body>
    </html>
  );
}

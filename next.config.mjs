// Photos uploaded to the dashboard's Supabase storage may be shown too.
const supabaseHost = process.env.SUPABASE_URL && URL.canParse(process.env.SUPABASE_URL) ? new URL(process.env.SUPABASE_URL).hostname : null;
// Vercel's test deployments must not compete with the live site in Google.
const preview = process.env.VERCEL_ENV && process.env.VERCEL_ENV !== "production";

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com", pathname: "/photo-*" },
      ...(supabaseHost ? [{ protocol: "https", hostname: supabaseHost, pathname: "/storage/v1/object/public/**" }] : []),
    ],
    minimumCacheTTL: 2678400,
  },
  // The old filter addresses now have pages of their own.
  async redirects() {
    return [{ source: "/products", has: [{ type: "query", key: "category", value: "(?<slug>[a-z-]+)" }], destination: "/categories/:slug", permanent: true }];
  },
  async headers() {
    return [{
      source: "/(.*)",
      headers: [
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "X-Frame-Options", value: "SAMEORIGIN" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ...(preview ? [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] : []),
      ],
    }];
  },
};

export default nextConfig;

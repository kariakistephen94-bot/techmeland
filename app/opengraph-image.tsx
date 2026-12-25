import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = `Techmeland, medical equipment supply in ${site.country}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** The card shown when a page is shared on WhatsApp, LinkedIn, Facebook or X. */
export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 80, background: "#03130D", color: "#fff" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 24, fontSize: 44 }}>
          <svg width="72" height="72" viewBox="0 0 32 32"><rect width="32" height="32" rx="8" fill="#0E6B4A" /><path d="M8 9h16v4.2h-5.9V24h-4.2V13.2H8V9Z" fill="#fff" /><rect x="20.8" y="19.8" width="4.2" height="4.2" rx="1" fill="#A9E2C6" /></svg>
          Techmeland
        </div>
        <div style={{ display: "flex", fontSize: 76, lineHeight: 1.1, maxWidth: 980 }}>{`Medical equipment for hospitals, clinics and labs in ${site.country}`}</div>
      </div>
    ),
    size,
  );
}

import { ImageResponse } from "next/og";
import { MARK, WORD } from "@/lib/brand";
import { site } from "@/lib/site";

export const alt = `Techmeland, medical equipment supply in ${site.country}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** The card shown when a page is shared on WhatsApp, LinkedIn, Facebook or X. */
export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 80, background: "#016E05", color: "#fff" }}>
        <svg width="338" height="138" viewBox="0 0 568 232"><path fill="#7ADA3C" fillRule="evenodd" d={MARK} /><path fill="#fff" fillRule="evenodd" d={WORD} /></svg>
        <div style={{ display: "flex", fontSize: 76, lineHeight: 1.1, maxWidth: 980 }}>{`Medical equipment for hospitals, clinics and labs in ${site.country}`}</div>
      </div>
    ),
    size,
  );
}

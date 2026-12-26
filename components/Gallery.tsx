"use client";

import { useState } from "react";
import SmartImage from "./SmartImage";

/** A product's photos: a large one, with small ones to switch between. Works like a plain photo when there is only one. */
export default function Gallery({ photos, alt, position }: { photos: string[]; alt: string; position?: string }) {
  const [chosen, setChosen] = useState(0);
  const at = Math.min(chosen, photos.length - 1);
  return (
    <>
      <div className="pdp__image"><SmartImage key={photos[at]} src={photos[at]} alt={at ? `${alt}, photo ${at + 1}` : alt} sizes="(max-width: 960px) 92vw, 640px" priority position={position} /></div>
      {photos.length > 1 && (
        <ul className="thumbs">
          {photos.map((src, i) => (
            <li key={src}><button type="button" onClick={() => setChosen(i)} aria-pressed={i === at} aria-label={`Show photo ${i + 1} of ${photos.length}`}><SmartImage src={src} alt="" sizes="80px" /></button></li>
          ))}
        </ul>
      )}
    </>
  );
}

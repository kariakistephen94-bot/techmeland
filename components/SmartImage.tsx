"use client";

import Image, { type ImageLoaderProps } from "next/image";
import { useCallback, useState } from "react";
import { LogoMark } from "./Logo";

/**
 * Responsive remote image with a loading shimmer and a graceful,
 * on-brand fallback if the file cannot be fetched.
 *
 * `id` is an Unsplash photo ID. The loader asks the Unsplash CDN for
 * exactly the width the browser needs, in a modern format, so no
 * oversized files are shipped.
 */
const loader = ({ src, width, quality }: ImageLoaderProps) =>
  `https://images.unsplash.com/photo-${src}?auto=format&fit=crop&w=${width}&q=${quality || 72}`;

type Props = {
  id: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
  position?: string;
};

export default function SmartImage({ id, alt, sizes, priority = false, className = "", position }: Props) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  // Covers images that finished loading before React hydrated.
  const ref = useCallback((el: HTMLImageElement | null) => {
    if (el?.complete && el.naturalWidth > 0) setLoaded(true);
  }, []);

  return (
    <span className={`media ${loaded ? "is-loaded" : ""} ${failed ? "is-failed" : ""} ${className}`}>
      {failed ? (
        <span className="media__fallback" role="img" aria-label={alt}>
          <LogoMark size={34} />
          <span>Image unavailable</span>
        </span>
      ) : (
        <Image
          ref={ref}
          loader={loader}
          src={id}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          loading={priority ? undefined : "lazy"}
          style={position ? { objectPosition: position } : undefined}
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
        />
      )}
    </span>
  );
}

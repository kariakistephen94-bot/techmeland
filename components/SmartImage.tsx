import Image from "next/image";
import { unsplash } from "@/lib/data";

/**
 * Responsive image that fills its parent. Pass `src` for a file in /public or
 * `id` for an Unsplash photo. Both go through Next's optimizer, so visitors get
 * small AVIF/WebP files from our own domain. It is visible without JavaScript.
 */
export default function SmartImage({ id, src, alt, sizes, priority = false, position }: { id?: string; src?: string; alt: string; sizes: string; priority?: boolean; position?: string }) {
  return (
    <span className="media">
      <Image src={src ?? unsplash(id!)} alt={alt} fill sizes={sizes} preload={priority} fetchPriority={priority ? "high" : undefined} loading={priority ? "eager" : "lazy"} style={position ? { objectPosition: position } : undefined} />
    </span>
  );
}

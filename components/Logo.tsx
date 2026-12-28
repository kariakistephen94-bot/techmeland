import Link from "next/link";
import { MARK, WORD } from "@/lib/brand";

/** The Techmel logo: lime leaf with a black wordmark, which turns white on dark backgrounds. */
export default function Logo({ inverse = false }: { inverse?: boolean }) {
  return (
    <Link href="/" className={`logo${inverse ? " logo--inverse" : ""}`} aria-label="Techmeland home">
      <svg viewBox="0 0 568 232" aria-hidden="true" focusable="false">
        <path className="logo__mark" fillRule="evenodd" d={MARK} />
        <path fill="currentColor" fillRule="evenodd" d={WORD} />
      </svg>
    </Link>
  );
}

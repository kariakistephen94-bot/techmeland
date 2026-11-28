import Link from "next/link";

/**
 * Techmeland wordmark. The mark is a "T" whose crossbar and stem form
 * one arm of a medical cross, with a teal node for the technology cue.
 */
export function LogoMark({ size = 30 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" focusable="false">
      <rect width="32" height="32" fill="var(--blue-700)" />
      <path d="M8 9h16v4.200h-5.900V24h-4.200V13.200H8V9Z" fill="#fff" />
      <rect x="20.800" y="19.800" width="4.200" height="4.200" fill="var(--teal)" />
    </svg>
  );
}

export default function Logo({ inverse = false }: { inverse?: boolean }) {
  return (
    <Link href="/" className={`logo${inverse ? " logo--inverse" : ""}`} aria-label="Techmeland — home">
      <LogoMark />
      <span className="logo__word">Techmeland</span>
    </Link>
  );
}

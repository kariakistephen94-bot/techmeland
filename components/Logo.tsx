import Link from "next/link";

/** The same mark as the Techmeland dashboard: a "T" with a node, on jade. */
export function LogoMark({ size = 32 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" focusable="false">
      <rect width="32" height="32" rx="8" fill="var(--primary)" />
      <path d="M8 9h16v4.2h-5.9V24h-4.2V13.200H8V9Z" fill="#fff" />
      <rect x="20.800" y="19.800" width="4.200" height="4.200" rx="1" fill="var(--mint)" />
    </svg>
  );
}

export default function Logo({ inverse = false }: { inverse?: boolean }) {
  return (
    <Link href="/" className={`logo${inverse ? " logo--inverse" : ""}`} aria-label="Techmeland home">
      <LogoMark />
      <span className="logo__word">Techmeland</span>
    </Link>
  );
}

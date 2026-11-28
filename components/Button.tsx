import Link from "next/link";
import type { ReactNode } from "react";
import Icon from "./Icon";

type Variant = "primary" | "secondary" | "light" | "outline-light";

/** Link styled as a button. Every CTA on the site goes through this. */
export function ButtonLink({
  href,
  children,
  variant = "primary",
  arrow = true,
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  arrow?: boolean;
  className?: string;
}) {
  return (
    <Link href={href} className={`btn btn--${variant} ${className}`}>
      <span>{children}</span>
      {arrow && <Icon name="arrow" size={18} className="btn__icon" />}
    </Link>
  );
}

/** Understated text link with a sliding arrow. */
export function TextLink({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  return (
    <Link href={href} className={`textlink ${className}`}>
      <span>{children}</span>
      <Icon name="arrow" size={16} />
    </Link>
  );
}

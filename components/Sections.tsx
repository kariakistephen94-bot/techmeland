import Link from "next/link";
import type { ReactNode } from "react";
import { ButtonLink } from "./Button";
import Reveal from "./Reveal";

/** Shared section heading: eyebrow, title and an optional aside. */
export function SectionHead({
  eyebrow,
  title,
  children,
  light = false,
}: {
  eyebrow: string;
  title: ReactNode;
  children?: ReactNode;
  light?: boolean;
}) {
  return (
    <Reveal className={`sechead${light ? " sechead--light" : ""}`}>
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="h2">{title}</h2>
      </div>
      {children && <div className="sechead__aside">{children}</div>}
    </Reveal>
  );
}

/** Title band used at the top of every inner page. */
export function PageHero({
  eyebrow,
  title,
  lead,
  crumbs,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  lead?: string;
  crumbs?: { label: string; href?: string }[];
  children?: ReactNode;
}) {
  return (
    <section className="pagehero">
      <div className="container">
        {crumbs && (
          <nav className="crumbs" aria-label="Breadcrumb">
            <ol>
              <li>
                <Link href="/">Home</Link>
              </li>
              {crumbs.map((c) => (
                <li key={c.label}>{c.href ? <Link href={c.href}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}</li>
              ))}
            </ol>
          </nav>
        )}
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="h1">{title}</h1>
        {lead && <p className="lead">{lead}</p>}
        {children}
      </div>
    </section>
  );
}

/** The closing call to action, reused on every page. */
export function CtaBand() {
  return (
    <section className="cta" aria-labelledby="cta-title">
      <div className="container">
        <Reveal className="cta__box">
          <div className="cta__grid" aria-hidden="true" />
          <div className="cta__copy">
            <p className="eyebrow eyebrow--light">Talk to us</p>
            <h2 id="cta-title" className="h2">
              Looking for the Right Medical Equipment?
            </h2>
          </div>
          <div className="cta__side">
            <p>Let Techmeland help you find reliable equipment for your healthcare facility.</p>
            <div className="cta__actions">
              <ButtonLink href="/contact" variant="light">
                Talk to Our Team
              </ButtonLink>
              <ButtonLink href="/quote" variant="outline-light" arrow={false}>
                Request a Quote
              </ButtonLink>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

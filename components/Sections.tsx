import Link from "next/link";
import type { ReactNode } from "react";
import type { Faq } from "@/lib/content";
import type { Crumb } from "@/lib/seo";
import { site } from "@/lib/site";
import { ButtonLink, TextLink } from "./Button";
import Icon from "./Icon";

export function SectionHead({ title, children, link }: { title: ReactNode; children?: ReactNode; link?: { href: string; label: string } }) {
  return (
    <div className="sechead">
      <div>
        <h2 className="h2">{title}</h2>
        {children && <p className="sechead__text">{children}</p>}
      </div>
      {link && <TextLink href={link.href}>{link.label}{link.label === "See all" && <span className="sr-only">: {title}</span>}</TextLink>}
    </div>
  );
}

export function Breadcrumbs({ crumbs }: { crumbs: Crumb[] }) {
  return (
    <nav className="crumbs" aria-label="Breadcrumb">
      <ol>
        <li><Link href="/">Home</Link></li>
        {crumbs.map((c) => <li key={c.label}>{c.href ? <Link href={c.href}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}</li>)}
      </ol>
    </nav>
  );
}

export function PageHero({ title, lead, crumbs, children }: { title: ReactNode; lead?: string; crumbs: Crumb[]; children?: ReactNode }) {
  return (
    <section className="pagehero">
      <div className="container">
        <Breadcrumbs crumbs={crumbs} />
        <h1 className="h1">{title}</h1>
        {lead && <p className="lead">{lead}</p>}
        {children}
      </div>
    </section>
  );
}

export function FaqList({ faqs }: { faqs: Faq[] }) {
  return (
    <div className="faq">
      {faqs.map((f, i) => (
        <details key={f.q} open={i === 0}>
          <summary><h3>{f.q}</h3><Icon name="chevron" size={20} /></summary>
          <p>{f.a}</p>
        </details>
      ))}
    </div>
  );
}

/** Opens a WhatsApp chat when a number is set in lib/site.ts. */
export function WhatsAppLink({ variant = "secondary" }: { variant?: string }) {
  if (!site.contact.whatsapp) return null;
  return (
    <a className={`btn btn--${variant}`} href={`https://wa.me/${site.contact.whatsapp}`} target="_blank" rel="noopener noreferrer">
      <Icon name="chat" size={18} /><span>Chat on WhatsApp</span>
    </a>
  );
}

export function CtaBand() {
  return (
    <section className="section cta">
      <div className="container">
        <div className="cta__box">
          <div>
            <h2 className="h2">Tell us what you need to equip.</h2>
            <p>One item or a whole facility. Send the list and we will reply with options and a written quotation.</p>
          </div>
          <div className="cta__actions">
            <ButtonLink href="/quote" variant="light">Request a quote</ButtonLink>
            <WhatsAppLink variant="outline-light" />
          </div>
        </div>
      </div>
    </section>
  );
}

import Link from "next/link";
import { categories } from "@/lib/data";
import { nav, site } from "@/lib/site";
import Icon from "./Icon";
import Logo from "./Logo";

/** The contact details that have been filled in. Empty ones are left out. */
export function contactItems() {
  const { phone, email, address, hours } = site.contact;
  return [
    phone && { icon: "phone", label: "Phone", value: phone, href: `tel:${phone.replace(/[^+\d]/g, "")}` },
    email && { icon: "mail", label: "Email", value: email, href: `mailto:${email}` },
    address && { icon: "pin", label: "Address", value: address },
    hours && { icon: "clock", label: "Opening hours", value: hours },
  ].filter(Boolean) as { icon: string; label: string; value: string; href?: string }[];
}

export default function Footer() {
  const contact = contactItems();
  const social = site.social.filter((s) => s.url);
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <Logo inverse />
            <p>{site.description}</p>
          </div>
          <nav aria-label="Categories">
            <h2>Equipment</h2>
            <ul>{categories.map((c) => <li key={c.slug}><Link href={`/categories/${c.slug}`}>{c.name}</Link></li>)}</ul>
          </nav>
          <nav aria-label="Company">
            <h2>Techmeland</h2>
            <ul>
              {nav.map((n) => <li key={n.href}><Link href={n.href}>{n.label}</Link></li>)}
              <li><Link href="/quote">Request a quote</Link></li>
            </ul>
          </nav>
          {(contact.length > 0 || social.length > 0) && (
            <div>
              <h2>Contact</h2>
              <ul>{contact.map((c) => <li key={c.label} className="footer__contact"><Icon name={c.icon} size={18} />{c.href ? <a href={c.href}>{c.value}</a> : <span>{c.value}</span>}</li>)}</ul>
              {social.length > 0 && <ul className="footer__social">{social.map((s) => <li key={s.name}><a href={s.url!} target="_blank" rel="noopener noreferrer">{s.name}</a></li>)}</ul>}
            </div>
          )}
        </div>
        <div className="footer__bottom">
          <p>© {new Date().getFullYear()} Techmeland</p>
          <p>Photos and 3D models are illustrative. The exact model is confirmed in your quotation.</p>
        </div>
      </div>
    </footer>
  );
}

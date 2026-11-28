import Link from "next/link";
import { categories } from "@/lib/data";
import { nav, site } from "@/lib/site";
import Icon from "./Icon";
import Logo from "./Logo";

/** Shows a configured value, or a clearly labelled placeholder. */
export function ContactValue({ value, label }: { value: string | null; label: string }) {
  return value ? <span>{value}</span> : <span className="placeholder">{label} — to be added</span>;
}

export default function Footer() {
  const { contact, social } = site;
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <Logo inverse />
            <p>
              Techmeland supplies quality medical equipment and technology to hospitals, diagnostic centres,
              laboratories, clinics and healthcare professionals.
            </p>
            <Link href="/quote" className="textlink textlink--light">
              <span>Request a quote</span>
              <Icon name="arrow" size={16} />
            </Link>
          </div>

          <nav aria-label="Footer — company">
            <h2 className="footer__title">Company</h2>
            <ul>
              {nav.map((n) => (
                <li key={n.href}>
                  <Link href={n.href}>{n.label}</Link>
                </li>
              ))}
              <li>
                <Link href="/quote">Request a Quote</Link>
              </li>
            </ul>
          </nav>

          <nav aria-label="Footer — categories">
            <h2 className="footer__title">Categories</h2>
            <ul>
              {categories.map((c) => (
                <li key={c.slug}>
                  <Link href={`/products?category=${c.slug}`}>{c.name}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="footer__title">Contact</h2>
            <ul className="footer__contact">
              <li>
                <Icon name="phone" size={18} />
                <ContactValue value={contact.phone} label="Phone" />
              </li>
              <li>
                <Icon name="mail" size={18} />
                <ContactValue value={contact.email} label="Email" />
              </li>
              <li>
                <Icon name="pin" size={18} />
                <ContactValue value={contact.address} label="Address" />
              </li>
            </ul>
            <ul className="footer__social" aria-label="Social media">
              {social.map((s) =>
                s.url ? (
                  <li key={s.name}>
                    <a href={s.url} target="_blank" rel="noopener noreferrer">
                      {s.name}
                    </a>
                  </li>
                ) : (
                  <li key={s.name}>
                    <span title={`${s.name} profile link to be added`}>{s.name}</span>
                  </li>
                )
              )}
            </ul>
            {social.some((s) => !s.url) && <p className="footer__note">Social profile links to be added.</p>}
          </div>
        </div>

        <div className="footer__bottom">
          <p>© {new Date().getFullYear()} Techmeland. All rights reserved.</p>
          <p>Product imagery is illustrative. Specifications are confirmed at quotation.</p>
        </div>
      </div>
    </footer>
  );
}

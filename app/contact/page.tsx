import { TextLink } from "@/components/Button";
import { contactItems } from "@/components/Footer";
import { ContactForm } from "@/components/Forms";
import Icon from "@/components/Icon";
import JsonLd from "@/components/JsonLd";
import { PageHero, WhatsAppLink } from "@/components/Sections";
import { breadcrumbLd, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: "Contact Techmeland: Medical Equipment Enquiries", description: "Ask about medical equipment, a planned project or an existing order. Send Techmeland a message, or request a price for a specific item.", path: "/contact" });

export default function ContactPage() {
  const crumbs = [{ label: "Contact" }], details = contactItems();
  return (
    <>
      <PageHero title="Contact us" lead="Ask about equipment, a project you are planning, or an order you have placed." crumbs={crumbs} />
      <section className="section section--tight">
        <div className="container enquiry enquiry--formfirst">
          <div className="stack">
            {details.length > 0 && <ul className="details">{details.map((d) => <li key={d.label}><Icon name={d.icon} size={20} /><div><span>{d.label}</span>{d.href ? <a href={d.href}>{d.value}</a> : <strong>{d.value}</strong>}</div></li>)}</ul>}
            <WhatsAppLink />
            <div className="callout">
              <h2 className="h3">Need a price?</h2>
              <p>The quote form asks for the details we need to answer accurately the first time.</p>
              <TextLink href="/quote">Request a quote</TextLink>
            </div>
          </div>
          <div className="panel"><h2 className="h3">Send a message</h2><ContactForm /></div>
        </div>
      </section>
      <JsonLd graph={[breadcrumbLd(crumbs, "/contact")]} />
    </>
  );
}

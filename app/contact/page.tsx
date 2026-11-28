import type { Metadata } from "next";
import { TextLink } from "@/components/Button";
import { ContactValue } from "@/components/Footer";
import { ContactForm } from "@/components/Forms";
import Icon from "@/components/Icon";
import Reveal from "@/components/Reveal";
import { PageHero } from "@/components/Sections";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Talk to the Techmeland team about medical equipment for your hospital, clinic, laboratory or diagnostic centre.",
};

export default function ContactPage() {
  const { contact } = site;
  const details = [
    { icon: "phone", label: "Phone", value: contact.phone },
    { icon: "mail", label: "Email", value: contact.email },
    { icon: "pin", label: "Address", value: contact.address },
    { icon: "clock", label: "Business hours", value: contact.hours },
  ];

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Talk to our team."
        lead="Questions about equipment, an upcoming project or an existing order? Send us a message and we will get back to you."
        crumbs={[{ label: "Contact" }]}
      />
      <section className="section section--tight">
        <div className="container enquiry">
          <Reveal className="enquiry__intro">
            <h2 className="h3">Contact details</h2>
            <ul className="details">
              {details.map((d) => (
                <li key={d.label}>
                  <Icon name={d.icon} size={20} />
                  <div>
                    <span className="details__label">{d.label}</span>
                    <ContactValue value={d.value} label={d.label} />
                  </div>
                </li>
              ))}
            </ul>
            <div className="callout">
              <h3>Need pricing for specific equipment?</h3>
              <p>The quote request form collects everything we need to respond with accurate options.</p>
              <TextLink href="/quote">Request a quote</TextLink>
            </div>
          </Reveal>
          <Reveal className="panel" delay={100}>
            <h2 className="h3">Send a message</h2>
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}

import type { Metadata } from "next";
import { ButtonLink } from "@/components/Button";
import Icon from "@/components/Icon";
import Reveal from "@/components/Reveal";
import { CtaBand, PageHero, SectionHead } from "@/components/Sections";
import SmartImage from "@/components/SmartImage";
import { environments, images } from "@/lib/data";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Techmeland is committed to making quality medical equipment accessible to healthcare providers, with reliable supply and professional support.",
};

const principles = [
  { icon: "quality", title: "Quality first", text: "We prioritise equipment that performs dependably in real clinical settings." },
  { icon: "supply", title: "Reliability in supply", text: "We aim to be a source you can plan around, with clear communication throughout." },
  { icon: "support", title: "Guidance, not just goods", text: "We help you compare options and choose equipment that fits how you work." },
  { icon: "customer", title: "Built around the customer", text: "Every recommendation starts with your facility, your patients and your priorities." },
];

const steps = [
  { title: "Tell us what you need", text: "Share the equipment, quantities and any constraints through a quote request or a conversation." },
  { title: "Review suitable options", text: "We respond with options that match your requirements, with the details you need to decide." },
  { title: "Confirm and receive", text: "Once you approve the quotation, we coordinate supply and keep you informed through to delivery." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Techmeland"
        title="Equipping Healthcare. Supporting Better Outcomes."
        lead="Techmeland supplies medical equipment and technology to the people and institutions who deliver care."
        crumbs={[{ label: "About Us" }]}
      />

      <section className="section section--tight">
        <div className="container about">
          <Reveal className="about__image">
            <SmartImage id={images.story} alt={images.storyAlt} sizes="(max-width: 900px) 92vw, 46vw" priority />
          </Reveal>
          <Reveal className="about__copy" delay={100}>
            <p className="eyebrow">Our purpose</p>
            <h2 className="h2">Making quality medical equipment accessible.</h2>
            <p className="story__lead">
              Good care depends on good equipment. Our role is to help healthcare providers obtain it with confidence.
            </p>
            <p>
              We specialise in the sale and supply of medical equipment across diagnostics, patient monitoring, surgery,
              laboratory work, imaging, respiratory care, hospital furniture and consumables. Our focus is simple:
              dependable products, a reliable supply relationship and support that respects the pressures clinical teams
              work under.
            </p>
            <ButtonLink href="/products">Explore Products</ButtonLink>
          </Reveal>
        </div>
      </section>

      <section className="section section--grey">
        <div className="container">
          <SectionHead eyebrow="What guides us" title="Principles behind every order." />
          <ul className="principles">
            {principles.map((p, i) => (
              <Reveal as="li" key={p.title} delay={i * 70}>
                <Icon name={p.icon} size={28} />
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead eyebrow="How we work" title="A straightforward path from enquiry to delivery.">
            <p>No complicated procurement journey. Three clear steps, from first enquiry to delivery.</p>
          </SectionHead>
          <ol className="steps">
            {steps.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 90}>
                <span className="steps__num">{String(i + 1).padStart(2, "0")}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="section why">
        <div className="container">
          <SectionHead eyebrow="Who we serve" title="Healthcare environments we support." light />
          <ul className="serve">
            {environments.map((e, i) => (
              <Reveal as="li" key={e.key} delay={i * 60}>
                <span>{String(i + 1).padStart(2, "0")}</span>
                <h3>{e.name}</h3>
                <p>{e.description}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </>
  );
}

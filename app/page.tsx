import { ButtonLink, TextLink } from "@/components/Button";
import { CategoryCard, ProductCard } from "@/components/Cards";
import Icon from "@/components/Icon";
import Reveal from "@/components/Reveal";
import { CtaBand, SectionHead } from "@/components/Sections";
import SmartImage from "@/components/SmartImage";
import Solutions from "@/components/Solutions";
import { categories, environments, featuredProducts, images } from "@/lib/data";

const strengths = [
  { icon: "quality", title: "Quality Medical Equipment", text: "Equipment selected for clinical performance and durability." },
  { icon: "supply", title: "Reliable Supply", text: "Dependable sourcing and delivery you can plan around." },
  { icon: "support", title: "Professional Support", text: "Knowledgeable guidance from enquiry through to handover." },
  { icon: "customer", title: "Customer-Focused Service", text: "Recommendations shaped around your facility’s needs." },
];

const reasons = [
  {
    icon: "quality",
    title: "Quality-focused equipment sourcing",
    text: "Every item we supply is chosen with clinical use in mind, so the equipment you receive is equipment you can rely on.",
  },
  {
    icon: "range",
    title: "Diverse medical equipment solutions",
    text: "From diagnostics and monitoring to theatre, laboratory and ward essentials, one partner covers the breadth of your requirements.",
  },
  {
    icon: "support",
    title: "Reliable customer support",
    text: "Clear communication and practical advice at every stage, from the first enquiry to delivery and beyond.",
  },
  {
    icon: "institution",
    title: "Solutions for healthcare institutions",
    text: "Whether you are equipping one room or an entire facility, we scope supply around your departments and priorities.",
  },
  {
    icon: "pulse",
    title: "Commitment to healthcare advancement",
    text: "We believe better equipment enables better care, and we work to make modern medical technology more accessible.",
  },
];

export default function HomePage() {
  const featured = featuredProducts();

  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="hero">
        <div className="container hero__grid">
          <div className="hero__copy">
            <p className="eyebrow hero__in" style={{ animationDelay: "60ms" }}>
              Medical equipment supply
            </p>
            <h1 className="display hero__in" style={{ animationDelay: "140ms" }}>
              Advanced Medical Equipment. <span>Better Healthcare Outcomes.</span>
            </h1>
            <p className="lead hero__in" style={{ animationDelay: "240ms" }}>
              Discover reliable, high-quality medical equipment and technology designed to support healthcare
              professionals and improve patient care.
            </p>
            <div className="hero__actions hero__in" style={{ animationDelay: "320ms" }}>
              <ButtonLink href="/products">Explore Products</ButtonLink>
              <ButtonLink href="/quote" variant="secondary" arrow={false}>
                Request a Quote
              </ButtonLink>
            </div>
            <ul className="hero__meta hero__in" style={{ animationDelay: "420ms" }}>
              <li>
                <strong>{String(categories.length).padStart(2, "0")}</strong>
                <span>Equipment categories</span>
              </li>
              <li>
                <strong>{String(environments.length).padStart(2, "0")}</strong>
                <span>Healthcare environments served</span>
              </li>
            </ul>
          </div>

          <div className="hero__visual hero__in" style={{ animationDelay: "200ms" }}>
            <div className="hero__block" aria-hidden="true" />
            <div className="hero__frame">
              <SmartImage id={images.hero} alt={images.heroAlt} sizes="(max-width: 960px) 100vw, 56vw" priority position="62% 50%" />
            </div>
            <aside className="hero__card">
              <p className="eyebrow">Product discovery</p>
              <p>Browse by category, then request a quote tailored to your facility.</p>
              <TextLink href="/categories">View categories</TextLink>
            </aside>
            <p className="hero__rail" aria-hidden="true">
              Diagnostic · Monitoring · Surgical · Imaging
            </p>
          </div>
        </div>
      </section>

      {/* ---------- Trust strip ---------- */}
      <section className="trust" aria-label="Why healthcare providers work with Techmeland">
        <div className="container">
          <ul className="trust__list">
            {strengths.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 70}>
                <Icon name={s.icon} size={26} />
                <div>
                  <h2>{s.title}</h2>
                  <p>{s.text}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- Categories ---------- */}
      <section className="section" id="categories">
        <div className="container">
          <SectionHead eyebrow="01 — Product categories" title="Equipment for every department.">
            <p>From the consulting room to the operating theatre, explore equipment organised the way your facility works.</p>
            <TextLink href="/categories">View all categories</TextLink>
          </SectionHead>
        </div>
        <div className="container container--bleed">
          <div className="catgrid">
            {categories.map((c, i) => (
              <Reveal key={c.slug} delay={(i % 4) * 70} className="catgrid__item">
                <CategoryCard category={c} index={i} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Featured products ---------- */}
      <section className="section section--grey">
        <div className="container">
          <SectionHead eyebrow="02 — Featured products" title="A closer look at our range.">
            <p>
              A representative selection from the catalogue. Models, specifications and availability are confirmed with
              every quotation.
            </p>
            <TextLink href="/products">Browse all products</TextLink>
          </SectionHead>
          <div className="pgrid">
            {featured.map((p, i) => (
              <Reveal key={p.slug} delay={(i % 3) * 80}>
                <ProductCard product={p} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Why Techmeland ---------- */}
      <section className="section why">
        <div className="container why__grid">
          <Reveal className="why__intro">
            <p className="eyebrow eyebrow--light">03 — Why choose Techmeland?</p>
            <h2 className="h2">A supply partner that understands clinical priorities.</h2>
            <p>
              Choosing equipment is a clinical decision as much as a purchasing one. We work to make it a confident one.
            </p>
            <ButtonLink href="/about" variant="outline-light">
              About Techmeland
            </ButtonLink>
          </Reveal>
          <ol className="why__list">
            {reasons.map((r, i) => (
              <Reveal as="li" key={r.title} delay={i * 60}>
                <span className="why__num">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{r.title}</h3>
                  <p>{r.text}</p>
                </div>
                <Icon name={r.icon} size={28} />
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------- Healthcare solutions ---------- */}
      <section className="section">
        <div className="container">
          <SectionHead eyebrow="04 — Healthcare solutions" title="Built around the places care happens.">
            <p>Different environments have different demands. See how Techmeland supports each one.</p>
          </SectionHead>
          <Reveal>
            <Solutions />
          </Reveal>
        </div>
      </section>

      {/* ---------- Brand story ---------- */}
      <section className="section story">
        <div className="container story__grid">
          <Reveal className="story__media">
            <div className="story__img story__img--main">
              <SmartImage id={images.story} alt={images.storyAlt} sizes="(max-width: 900px) 92vw, 40vw" />
            </div>
            <div className="story__img story__img--detail">
              <SmartImage id={images.storyDetail} alt={images.storyDetailAlt} sizes="(max-width: 900px) 50vw, 22vw" />
            </div>
          </Reveal>
          <Reveal className="story__copy" delay={120}>
            <p className="eyebrow">05 — Our story</p>
            <h2 className="h2">Equipping Healthcare. Supporting Better Outcomes.</h2>
            <p className="story__lead">
              Techmeland exists to make quality medical equipment accessible to the people and institutions who deliver
              care.
            </p>
            <p>
              Behind every diagnosis, procedure and recovery is equipment that has to work. We focus on sourcing
              dependable medical technology and getting it into the hands of healthcare providers, with the guidance
              they need to choose well.
            </p>
            <TextLink href="/about">Read more about us</TextLink>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}

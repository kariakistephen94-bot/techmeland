import Link from "next/link";
import { ButtonLink, TextLink } from "@/components/Button";
import { GuideCard, ProductCard } from "@/components/Cards";
import Hero3D from "@/components/Hero3D";
import Icon from "@/components/Icon";
import { CtaBand, FaqList, SectionHead, WhatsAppLink } from "@/components/Sections";
import SmartImage from "@/components/SmartImage";
import { getProducts } from "@/lib/catalogue";
import { homeFaqs } from "@/lib/content";
import { categories, environments, getCategory, showcase, showroom } from "@/lib/data";
import { guides } from "@/lib/guides";
import { pageMeta } from "@/lib/seo";
import { site, testimonials } from "@/lib/site";

export const metadata = pageMeta({ title: `Medical Equipment Supplier in ${site.country} | ${site.name}`, description: site.description, path: "/" });

const steps = [
  { title: "Send your list", text: "Name the equipment, the quantity and where it is going. One item or a whole ward." },
  { title: "Compare options", text: "We reply with suitable models, specifications, price and lead time in writing." },
  { title: "Approve and receive", text: "Once you approve the quotation, we arrange supply and keep you updated until delivery." },
];

export const revalidate = 300;

export default async function HomePage() {
  const products = await getProducts();
  const featured = showcase.flatMap((s) => products.find((p) => p.slug === s) ?? []);
  const in3d = showroom.flatMap((s) => products.find((p) => p.slug === s) ?? []).map(({ slug, name, category }) => ({ slug, name, icon: category }));
  return (
    <>
      <section className="hero">
        <div className="container hero__grid">
          <div className="hero__copy">
            <h1 className="display">Premium medical equipment</h1>
            <p className="lead">For hospitals, clinics and laboratories in {site.country}.</p>
            <div className="actions">
              <ButtonLink href="/products" arrow={false}>Browse equipment</ButtonLink>
              <ButtonLink href="/quote" variant="outline-light" arrow={false}>Request a quote</ButtonLink>
              <WhatsAppLink variant="outline-light" />
            </div>
          </div>
          {in3d.length > 0 && <Hero3D items={in3d} />}
        </div>
        <nav className="container" aria-label="Departments">
          <ul className="depts">
            {categories.map((c) => <li key={c.slug} className="dept"><Link href={`/categories/${c.slug}`}><Icon name={c.slug} size={38} />{c.short}</Link></li>)}
          </ul>
        </nav>
      </section>

      <section className="band">
        <div className="container">
          {testimonials.length > 0 ? (
            <>
              <h2 className="h2 section__title">What our customers say</h2>
              <div className="quotes">
                {testimonials.map((q) => <figure key={q.name}><blockquote>“{q.quote}”</blockquote><figcaption>{q.name}, {q.role}</figcaption></figure>)}
              </div>
            </>
          ) : (
            <>
              <h2 className="h2 section__title">From list to delivery</h2>
              <ol className="steps">{steps.map((s, i) => <li key={s.title}><span aria-hidden="true">{i + 1}</span><h3>{s.title}</h3><p>{s.text}</p></li>)}</ol>
            </>
          )}
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="h2 section__title">Featured products</h2>
          <div className="pgrid pgrid--three">{featured.map((p) => <ProductCard key={p.slug} product={p} cutout />)}</div>
          <div className="section__more"><TextLink href="/products">See all equipment</TextLink></div>
        </div>
      </section>

      <section className="section section--tint">
        <div className="container">
          <SectionHead title="Equipped for the way you work" />
          <div className="facilities">
            {environments.map((e) => (
              <article key={e.key} className="facility">
                <div className="facility__media"><SmartImage id={e.image} alt={e.imageAlt} sizes="(max-width: 700px) 92vw, 600px" /></div>
                <h3>{e.name}</h3>
                <p>{e.description}</p>
                <ul>{e.categories.map((c) => <li key={c}><Link href={`/categories/${c}`}>{getCategory(c)!.name}</Link></li>)}</ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead title="Buying guides" link={{ href: "/guides", label: "All guides" }} />
          <div className="pgrid">{guides.map((g) => <GuideCard key={g.slug} guide={g} />)}</div>
        </div>
      </section>

      <section className="section section--tint">
        <div className="container split">
          <h2 className="h2">Questions buyers ask</h2>
          <FaqList faqs={homeFaqs} />
        </div>
      </section>

      <CtaBand />
    </>
  );
}

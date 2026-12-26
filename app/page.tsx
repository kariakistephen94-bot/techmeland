import Link from "next/link";
import { ButtonLink } from "@/components/Button";
import { CategoryCard, GuideCard, ProductGrid } from "@/components/Cards";
import HeroSearch from "@/components/HeroSearch";
import { CtaBand, FaqList, SectionHead, WhatsAppLink } from "@/components/Sections";
import SmartImage from "@/components/SmartImage";
import { getProducts } from "@/lib/catalogue";
import { homeFaqs } from "@/lib/content";
import { categories, environments, getCategory, images, productImage, productsIn } from "@/lib/data";
import { guides } from "@/lib/guides";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMeta({ title: `Medical Equipment Supplier in ${site.country} | ${site.name}`, description: site.description, path: "/" });

const steps = [
  { title: "Send your list", text: "Name the equipment, the quantity and where it is going. One item or a whole ward." },
  { title: "Compare options", text: "We reply with suitable models, specifications, price and lead time in writing." },
  { title: "Approve and receive", text: "Once you approve the quotation, we arrange supply and keep you updated until delivery." },
];

export const revalidate = 300;

export default async function HomePage() {
  const products = await getProducts();
  const heroTiles = [["bedside-patient-monitor", "Patient monitor"], ["stereo-microscope", "Microscope"]].flatMap(([slug, label]) => {
    const product = products.find((p) => p.slug === slug);
    return product ? [{ ...product, label }] : [];
  });
  return (
    <>
      <section className="hero">
        <div className="container hero__grid">
          <div className="hero__copy">
            <h1 className="display">Medical equipment for hospitals, clinics and labs in {site.country}</h1>
            <p className="lead">Find what your department needs, see what to check before you buy, and get a written quotation.</p>
            <HeroSearch />
            <div className="actions">
              <ButtonLink href="/quote" variant="secondary">Request a quote</ButtonLink>
              <WhatsAppLink />
            </div>
          </div>
          <div className="hero__tiles">
            <Link href="/categories/imaging" className="tile tile--main">
              <SmartImage id={images.hero} alt={images.heroAlt} sizes="(max-width: 960px) 92vw, 600px" priority position="62% 50%" />
              <span>Imaging equipment</span>
            </Link>
            {heroTiles.map((p) => (
              <Link key={p.slug} href={`/products/${p.slug}`} className="tile">
                <SmartImage src={productImage(p)} alt={p.imageAlt} sizes="(max-width: 960px) 45vw, 290px" position={p.focus} priority />
                <span>{p.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="categories">
        <div className="container">
          <SectionHead title="Shop by department" link={{ href: "/products", label: "See all" }} />
          <div className="catgrid">{categories.map((c) => <CategoryCard key={c.slug} category={c} items={productsIn(c.slug, products)} />)}</div>
        </div>
      </section>

      <section className="section section--tint">
        <div className="container">
          <SectionHead title="Popular equipment" link={{ href: "/products", label: "See all" }} />
          <ProductGrid products={products.filter((p) => p.featured)} />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead title="Equipped for the way you work" />
          <div className="facilities">
            {environments.map((e) => (
              <article key={e.key} className="facility">
                <div className="facility__media"><SmartImage id={e.image} alt={e.imageAlt} sizes="(max-width: 700px) 112px, 600px" /></div>
                <div>
                  <h3>{e.name}</h3>
                  <p>{e.description}</p>
                  <ul>{e.categories.map((c) => <li key={c}><Link href={`/categories/${c}`}>{getCategory(c)!.short}</Link></li>)}</ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--deep">
        <div className="container">
          <SectionHead title="From list to delivery" />
          <ol className="steps">{steps.map((s, i) => <li key={s.title}><span aria-hidden="true">{i + 1}</span><h3>{s.title}</h3><p>{s.text}</p></li>)}</ol>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead title="Buying guides" link={{ href: "/guides", label: "See all" }} />
          <div className="pgrid guides">{guides.map((g) => <GuideCard key={g.slug} guide={g} />)}</div>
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

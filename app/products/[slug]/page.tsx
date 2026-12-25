import Link from "next/link";
import { notFound } from "next/navigation";
import { ButtonLink } from "@/components/Button";
import { ProductGrid } from "@/components/Cards";
import { QuoteForm } from "@/components/Forms";
import Icon from "@/components/Icon";
import JsonLd from "@/components/JsonLd";
import { Breadcrumbs, FaqList, SectionHead, WhatsAppLink } from "@/components/Sections";
import SmartImage from "@/components/SmartImage";
import { productCopy } from "@/lib/content";
import { getCategory, getProduct, productImage, products } from "@/lib/data";
import { guides } from "@/lib/guides";
import { breadcrumbLd, pageMeta, titleCase } from "@/lib/seo";
import { site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

// Unknown addresses return a real 404 instead of an empty page marked "OK".
export const dynamicParams = false;
export const generateStaticParams = () => products.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) return {};
  return pageMeta({
    title: `${titleCase(productCopy[slug].term)}: Price & Supply in ${site.country}`,
    description: `${p.summary} See what to check before you buy, what affects the price, and request a quote in ${site.country}.`,
    path: `/products/${slug}`,
    image: productImage(p),
  });
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();
  const category = getCategory(product.category)!;
  const copy = productCopy[slug];
  const guide = guides.find((g) => g.related.includes(slug));
  const related = [...products.filter((p) => p.category === product.category && p.slug !== slug), ...products.filter((p) => p.category !== product.category && p.featured && p.slug !== slug)].slice(0, 3);
  const crumbs = [{ label: "Products", href: "/products" }, { label: category.name, href: `/categories/${category.slug}` }, { label: product.name }];

  return (
    <>
      <section className="pdp">
        <div className="container">
          <Breadcrumbs crumbs={crumbs} />
          <div className="pdp__grid">
            <figure className="pdp__media">
              <div className="pdp__image"><SmartImage src={productImage(product)} alt={product.imageAlt} sizes="(max-width: 960px) 92vw, 640px" priority position={product.focus} /></div>
              <figcaption>Illustrative photo. The model supplied may look different.</figcaption>
            </figure>
            <div>
              <h1 className="h1">{product.name}</h1>
              <p className="lead">{product.description}</p>
              <div className="actions">
                <ButtonLink href="#enquiry">Get a price</ButtonLink>
                <WhatsAppLink />
              </div>
              <h2 className="label">Where it is used</h2>
              <ul className="tags">{product.applications.map((a) => <li key={a}>{a}</li>)}</ul>
              <h2 className="label">Your quotation will state</h2>
              <ul className="ticks">
                {["The exact model and its specifications", "Price, delivery cost and lead time", "Warranty, and installation or training if you need it"].map((t) => <li key={t}><Icon name="check" size={18} />{t}</li>)}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--tint">
        <div className="container advice">
          <div>
            <h2 className="h2">What to decide before you order</h2>
            <ol className="decide">{copy.decide.map((d) => <li key={d}>{d}</li>)}</ol>
          </div>
          <div className="advice__price">
            <h2 className="h3">What affects the price?</h2>
            <p>{copy.price}</p>
            {guide && <p>Read next: <Link href={`/guides/${guide.slug}`}>{guide.title}</Link></p>}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <h2 className="h2">Common questions</h2>
          <FaqList faqs={copy.faqs} />
        </div>
      </section>

      <section className="section section--tint" id="enquiry">
        <div className="container enquiry">
          <div>
            <h2 className="h2">Get a price</h2>
            <p className="lead">Tell us the quantity and where it is going. We will reply with suitable options and a written quotation.</p>
          </div>
          <div className="panel"><QuoteForm defaultProduct={slug} compact /></div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead title="Related equipment" link={{ href: `/categories/${category.slug}`, label: `All ${category.name.toLowerCase()}` }} />
          <ProductGrid products={related} />
        </div>
      </section>
      <JsonLd graph={[breadcrumbLd(crumbs, `/products/${slug}`)]} />
    </>
  );
}

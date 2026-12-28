import Link from "next/link";
import { notFound } from "next/navigation";
import { ButtonLink } from "@/components/Button";
import { ProductGrid } from "@/components/Cards";
import { QuoteForm } from "@/components/Forms";
import Gallery from "@/components/Gallery";
import Icon from "@/components/Icon";
import JsonLd from "@/components/JsonLd";
import StickyQuote from "@/components/StickyQuote";
import { Breadcrumbs, FaqList, SectionHead, WhatsAppLink } from "@/components/Sections";
import { findProduct, getProducts, hasPhoto } from "@/lib/catalogue";
import { copyFor } from "@/lib/content";
import { getCategory, naira, productImage, productImages } from "@/lib/data";
import { guides } from "@/lib/guides";
import { breadcrumbLd, pageMeta, productLd, titleCase } from "@/lib/seo";
import { site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

// Products added in the dashboard after the site was built get their page on the first visit. Unknown addresses are a real 404.
export const revalidate = 300;
export const generateStaticParams = async () => (await getProducts()).map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const p = await findProduct(slug);
  if (!p) return {};
  return pageMeta({
    title: `${titleCase(copyFor(slug, p.name).term)}: Price & Supply in ${site.country}`,
    description: `${p.summary} See what to check before you buy, what affects the price, and request a quote in ${site.country}.`,
    path: `/products/${slug}`,
    image: hasPhoto(p) ? productImage(p) : undefined,
  });
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const products = await getProducts(), product = products.find((p) => p.slug === slug);
  if (!product) notFound();
  const category = getCategory(product.category); // none when the dashboard uses a category the website doesn't have
  const copy = copyFor(slug, product.name), price = naira(product);
  const facts = [
    { label: "Brand", value: product.brand }, { label: "Model", value: product.model }, ...(product.specs ?? []),
    { label: "Warranty", value: product.warrantyMonths ? `${product.warrantyMonths} months` : "" },
  ].filter((f) => f.value);
  const guide = guides.find((g) => g.related.includes(slug));
  const related = [...products.filter((p) => p.category === product.category && p.slug !== slug), ...products.filter((p) => p.category !== product.category && p.featured && p.slug !== slug)].slice(0, 3);
  const crumbs = [{ label: "Products", href: "/products" }, ...(category ? [{ label: category.name, href: `/categories/${category.slug}` }] : []), { label: product.name }];

  return (
    <>
      <section className="pdp">
        <div className="container">
          <Breadcrumbs crumbs={crumbs} />
          <div className="pdp__grid">
            <figure className="pdp__media">
              <Gallery photos={productImages(product)} alt={product.imageAlt} position={product.focus} />
              <figcaption>{hasPhoto(product) ? "Illustrative photo. The model supplied may look different." : "Photo to follow."}</figcaption>
            </figure>
            <div>
              <h1 className="h1">{product.name}</h1>
              <p className="lead">{product.description}</p>
              {price && <><p className="h2" style={{ marginTop: 20 }}>{price}</p><p className="muted">Your quotation confirms the final price and the delivery cost.</p></>}
              <div className="actions">
                <ButtonLink href="#enquiry">{price ? "Request a quote" : "Get a price"}</ButtonLink>
                <WhatsAppLink />
              </div>
              {facts.length > 0 && (
                <>
                  <h2 className="label">Details</h2>
                  <ul className="details">{facts.map((f, i) => <li key={i}><div><span>{f.label}</span><strong>{f.value}</strong></div></li>)}</ul>
                </>
              )}
              {product.applications.length > 0 && (
                <>
                  <h2 className="label">Where it is used</h2>
                  <ul className="tags">{product.applications.map((a) => <li key={a}>{a}</li>)}</ul>
                </>
              )}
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
            <h2 className="h2">{price ? "Request a quote" : "Get a price"}</h2>
            <p className="lead">Tell us the quantity and where it is going. We will reply with suitable options and a written quotation.</p>
          </div>
          <div className="panel"><QuoteForm products={products.map(({ slug, name, category }) => ({ slug, name, category }))} defaultProduct={slug} compact /></div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead title="Related equipment" link={category ? { href: `/categories/${category.slug}`, label: `All ${category.name.toLowerCase()}` } : { href: "/products", label: "All equipment" }} />
          <ProductGrid products={related} />
        </div>
      </section>
      <StickyQuote name={product.name} label={price ? "Request a quote" : "Get a price"} />
      <JsonLd graph={[breadcrumbLd(crumbs, `/products/${slug}`), ...(price ? [productLd(product, `/products/${slug}`, category?.name)] : [])]} />
    </>
  );
}

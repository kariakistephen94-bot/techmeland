import { QuoteForm } from "@/components/Forms";
import Icon from "@/components/Icon";
import { PageHero } from "@/components/Sections";
import SmartImage from "@/components/SmartImage";
import { getProducts } from "@/lib/catalogue";
import { getCategory, productImage } from "@/lib/data";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMeta({ title: `Request a Medical Equipment Quote in ${site.country}`, description: "Tell us the equipment, quantity and location, and get a written quotation with model, price, lead time and warranty. No obligation to buy.", path: "/quote" });

type Props = { searchParams: Promise<{ product?: string | string[] }> };

export default async function QuotePage({ searchParams }: Props) {
  const { product: raw } = await searchParams;
  const slug = Array.isArray(raw) ? raw[0] : raw || "";
  const products = await getProducts(), product = products.find((p) => p.slug === slug);
  const preset = product ? product.slug : slug === "other" || slug === "multiple" ? slug : "";
  return (
    <>
      <PageHero title="Request a quote" lead="Tell us what you need and where it is going. We will reply with options and a written quotation." crumbs={[{ label: "Request a quote" }]} />
      <section className="section section--tight">
        <div className="container enquiry enquiry--formfirst">
          <div className="stack">
            {product && (
              <div className="selected">
                <div className="selected__img"><SmartImage src={productImage(product)} alt="" sizes="96px" /></div>
                <div><strong>{product.name}</strong><span>{getCategory(product.category)?.name}</span></div>
              </div>
            )}
            <h2 className="h3">For an accurate price, include</h2>
            <ul className="ticks">
              {["The intended use, or a model you already have in mind", "Quantity, and your delivery town or city", "The date you need it", "Installation or training, if you want it"].map((t) => <li key={t}><Icon name="check" size={18} />{t}</li>)}
            </ul>
            <p className="muted">Asking for a quote does not commit you to buy.</p>
          </div>
          <div className="panel"><QuoteForm products={products.map(({ slug, name, category }) => ({ slug, name, category }))} defaultProduct={preset} key={preset} /></div>
        </div>
      </section>
    </>
  );
}

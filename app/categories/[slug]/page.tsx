import { notFound } from "next/navigation";
import { ButtonLink } from "@/components/Button";
import { ProductGrid } from "@/components/Cards";
import Icon from "@/components/Icon";
import JsonLd from "@/components/JsonLd";
import { CategoryNav } from "@/components/ProductExplorer";
import { CtaBand, PageHero } from "@/components/Sections";
import { getProducts } from "@/lib/catalogue";
import { categoryCopy } from "@/lib/content";
import { categories, getCategory, productsIn } from "@/lib/data";
import { breadcrumbLd, itemListLd, pageMeta, titleCase } from "@/lib/seo";
import { site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const revalidate = 300;
export const generateStaticParams = () => categories.map((c) => ({ slug: c.slug }));

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const c = getCategory(slug);
  if (!c) return {};
  return pageMeta({ title: `${titleCase(categoryCopy[slug].term)} Supplier in ${site.country}`, description: `${c.description} See what to check before you buy and request a price in ${site.country}.`, path: `/categories/${slug}` });
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const c = getCategory(slug);
  if (!c) notFound();
  const items = productsIn(slug, await getProducts()), copy = categoryCopy[slug];
  const crumbs = [{ label: "Categories", href: "/categories" }, { label: c.name }];
  return (
    <>
      <PageHero title={copy.term} lead={c.description} crumbs={crumbs}><CategoryNav active={slug} /></PageHero>
      <section className="section section--tight"><div className="container">
        {items.length > 0 ? <ProductGrid products={items} heading="h2" /> : (
          <div className="empty">
            <h2 className="h3">Nothing is listed here at the moment</h2>
            <p>Tell us what you need and we will look for it.</p>
            <div className="actions"><ButtonLink href="/quote?product=other">Describe what you need</ButtonLink></div>
          </div>
        )}
      </div></section>
      <section className="section section--tint">
        <div className="container advice">
          <div>
            <h2 className="h2">How to choose {c.name.toLowerCase()}</h2>
            {copy.intro.map((t) => <p key={t} className="prose">{t}</p>)}
          </div>
          <div className="advice__price">
            <h2 className="h3">Check before you order</h2>
            <ul className="ticks">{copy.checks.map((t) => <li key={t}><Icon name="check" size={18} />{t}</li>)}</ul>
          </div>
        </div>
      </section>
      <CtaBand />
      <JsonLd graph={[breadcrumbLd(crumbs, `/categories/${slug}`), itemListLd(c.name, items.map((p) => ({ name: p.name, path: `/products/${p.slug}` })))]} />
    </>
  );
}

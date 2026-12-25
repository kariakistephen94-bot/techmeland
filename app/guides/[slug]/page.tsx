import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductGrid } from "@/components/Cards";
import JsonLd from "@/components/JsonLd";
import { CtaBand, PageHero, SectionHead } from "@/components/Sections";
import { getProducts } from "@/lib/catalogue";
import { getGuide, guides } from "@/lib/guides";
import { abs, breadcrumbLd, orgId, pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const revalidate = 300;
export const generateStaticParams = () => guides.map((g) => ({ slug: g.slug }));

export async function generateMetadata({ params }: Props) {
  const g = getGuide((await params).slug);
  return g ? pageMeta({ title: g.metaTitle, description: g.description, path: `/guides/${g.slug}`, image: `/images/products/${g.image}.jpg`, type: "article" }) : {};
}

const anchor = (h: string) => h.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export default async function GuidePage({ params }: Props) {
  const g = getGuide((await params).slug);
  if (!g) notFound();
  const products = await getProducts(), related = g.related.flatMap((s) => products.find((p) => p.slug === s) ?? []);
  const crumbs = [{ label: "Buying guides", href: "/guides" }, { label: g.title }];
  return (
    <>
      <PageHero title={g.title} lead={g.description} crumbs={crumbs} />
      <section className="section section--tight">
        <div className="container article">
          <nav className="toc" aria-label="On this page">
            <h2 className="label">On this page</h2>
            <ul>{g.blocks.filter((b) => b.h).map((b) => <li key={b.h}><a href={`#${anchor(b.h!)}`}>{b.h}</a></li>)}</ul>
          </nav>
          <article className="prose">
            {g.blocks.map((b, i) => (
              <section key={i} id={b.h && anchor(b.h)}>
                {b.h && <h2>{b.h}</h2>}
                {b.p && <p>{b.p}</p>}
                {b.list && <ul>{b.list.map((l) => <li key={l}>{l}</li>)}</ul>}
                {b.link && <p>{b.link.href.startsWith("/") ? <Link href={b.link.href}>{b.link.text}</Link> : <a href={b.link.href} target="_blank" rel="noopener noreferrer">{b.link.text}</a>}</p>}
              </section>
            ))}
            <p className="note">This is general buying guidance, not clinical advice. Follow the manufacturer&rsquo;s instructions and your own clinical policies.</p>
          </article>
        </div>
      </section>
      {related.length > 0 && <section className="section section--tint"><div className="container"><SectionHead title="Equipment in this guide" /><ProductGrid products={related} /></div></section>}
      <CtaBand />
      <JsonLd graph={[breadcrumbLd(crumbs, `/guides/${g.slug}`), { "@type": "Article", headline: g.title, description: g.description, image: abs(`/images/products/${g.image}.jpg`), datePublished: g.published, dateModified: g.published, author: { "@id": orgId }, publisher: { "@id": orgId }, mainEntityOfPage: abs(`/guides/${g.slug}`), inLanguage: "en-NG" }]} />
    </>
  );
}

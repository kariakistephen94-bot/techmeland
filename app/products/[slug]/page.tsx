import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ButtonLink, TextLink } from "@/components/Button";
import { ProductCard } from "@/components/Cards";
import { QuoteForm } from "@/components/Forms";
import Icon from "@/components/Icon";
import Reveal from "@/components/Reveal";
import { CtaBand, SectionHead } from "@/components/Sections";
import SmartImage from "@/components/SmartImage";
import { getCategory, getProduct, products } from "@/lib/data";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return { title: "Product not found" };
  return { title: product.name, description: product.summary };
}

const onRequest = [
  "Available models and configurations",
  "Technical specifications and documentation",
  "Pricing, lead time and delivery",
  "Installation, training and after-sales support",
];

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const category = getCategory(product.category)!;
  const related = [
    ...products.filter((p) => p.category === product.category && p.slug !== product.slug),
    ...products.filter((p) => p.category !== product.category && p.featured),
  ].slice(0, 3);

  return (
    <>
      <section className="pdp">
        <div className="container">
          <nav className="crumbs" aria-label="Breadcrumb">
            <ol>
              <li>
                <Link href="/">Home</Link>
              </li>
              <li>
                <Link href="/products">Products</Link>
              </li>
              <li>
                <Link href={`/products?category=${category.slug}`}>{category.short}</Link>
              </li>
              <li>
                <span aria-current="page">{product.name}</span>
              </li>
            </ol>
          </nav>

          <div className="pdp__grid">
            <div className="pdp__media">
              <div className="pdp__image">
                <SmartImage id={product.image} alt={product.imageAlt} sizes="(max-width: 960px) 100vw, 54vw" priority position={product.focus} />
              </div>
              <p className="pdp__caption">Illustrative image. The supplied model may differ in appearance.</p>
            </div>

            <div className="pdp__info">
              <Link href={`/products?category=${category.slug}`} className="pdp__cat">
                {category.name}
              </Link>
              <h1 className="h1">{product.name}</h1>
              <p className="lead">{product.description}</p>

              <div className="pdp__actions">
                <ButtonLink href={`/quote?product=${product.slug}`}>Request a Quote</ButtonLink>
                <ButtonLink href="#enquiry" variant="secondary" arrow={false}>
                  Ask a Question
                </ButtonLink>
              </div>

              <dl className="pdp__facts">
                <div>
                  <dt>Typical applications</dt>
                  <dd>
                    <ul>
                      {product.applications.map((a) => (
                        <li key={a}>{a}</li>
                      ))}
                    </ul>
                  </dd>
                </div>
                <div>
                  <dt>Confirmed with your quote</dt>
                  <dd>
                    <ul className="ticks">
                      {onRequest.map((a) => (
                        <li key={a}>
                          <Icon name="check" size={16} />
                          {a}
                        </li>
                      ))}
                    </ul>
                  </dd>
                </div>
              </dl>

              <p className="pdp__notice">
                <strong>Representative listing.</strong> Detailed specifications are not published here. Our team will
                share the options that match your requirements.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--grey" id="enquiry">
        <div className="container enquiry">
          <Reveal className="enquiry__intro">
            <p className="eyebrow">Product enquiry</p>
            <h2 className="h2">Enquire about this product.</h2>
            <p>
              Tell us what you need and how many. We will come back with suitable options, availability and a quotation
              for the {product.name.toLowerCase()}.
            </p>
            <TextLink href="/contact">Prefer to talk? Contact our team</TextLink>
          </Reveal>
          <Reveal className="panel" delay={100}>
            <QuoteForm defaultProduct={product.slug} compact />
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Keep exploring" title="Related equipment.">
            <TextLink href={`/products?category=${category.slug}`}>All {category.short.toLowerCase()} equipment</TextLink>
          </SectionHead>
          <div className="pgrid">
            {related.map((p, i) => (
              <Reveal key={p.slug} delay={i * 80}>
                <ProductCard product={p} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}

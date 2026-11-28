import type { Metadata } from "next";
import Link from "next/link";
import { TextLink } from "@/components/Button";
import Reveal from "@/components/Reveal";
import { CtaBand, PageHero } from "@/components/Sections";
import SmartImage from "@/components/SmartImage";
import { categories, productsIn } from "@/lib/data";

export const metadata: Metadata = {
  title: "Categories",
  description: "Explore Techmeland's medical equipment by category, from diagnostics and imaging to hospital furniture and consumables.",
};

export default function CategoriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Categories"
        title="Eight categories. One dependable source."
        lead="Each category brings together equipment for a specific area of care, so your team can find what it needs quickly."
        crumbs={[{ label: "Categories" }]}
      />
      <section className="section section--tight">
        <div className="container">
          <ul className="catrows">
            {categories.map((c, i) => {
              const items = productsIn(c.slug);
              return (
                <Reveal as="li" key={c.slug} className="catrow">
                  <Link href={`/products?category=${c.slug}`} className="catrow__media" tabIndex={-1} aria-hidden="true">
                    <SmartImage id={c.image} alt="" sizes="(max-width: 800px) 92vw, 42vw" position={c.focus} priority={i === 0} />
                  </Link>
                  <div className="catrow__body">
                    <span className="catrow__num">{String(i + 1).padStart(2, "0")}</span>
                    <h2 className="h3">
                      <Link href={`/products?category=${c.slug}`}>{c.name}</Link>
                    </h2>
                    <p>{c.description}</p>
                    <ul className="catrow__items">
                      {items.map((p) => (
                        <li key={p.slug}>
                          <Link href={`/products/${p.slug}`}>{p.name}</Link>
                        </li>
                      ))}
                    </ul>
                    <TextLink href={`/products?category=${c.slug}`}>Explore {c.short.toLowerCase()}</TextLink>
                  </div>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </section>
      <CtaBand />
    </>
  );
}

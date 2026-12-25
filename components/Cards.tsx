import Link from "next/link";
import { cutoutImage, getCategory, naira, productImage, type Category, type Product } from "@/lib/data";
import type { Guide } from "@/lib/guides";
import Icon from "./Icon";
import SmartImage from "./SmartImage";

export function CategoryCard({ category, items }: { category: Category; items: Product[] }) {
  return (
    <article className="catcard">
      <div className="catcard__media">
        <SmartImage id={category.image} alt={category.imageAlt} sizes="(max-width: 700px) 46vw, (max-width: 1100px) 46vw, 290px" position={category.focus} />
      </div>
      <h3>
        <Link href={`/categories/${category.slug}`} className="stretch">{category.name}</Link>
      </h3>
      <p>{items.map((p) => p.name).join(", ")}</p>
    </article>
  );
}

export function ProductCard({ product, priority = false, cutout = false, heading: H = "h3" }: { product: Product; priority?: boolean; cutout?: boolean; heading?: "h2" | "h3" }) {
  return (
    <article className={`pcard${cutout ? " pcard--cutout" : ""}`}>
      <div className="pcard__media">
        <SmartImage src={cutout ? cutoutImage(product.slug) : productImage(product)} alt={product.imageAlt} sizes="(max-width: 700px) 92vw, (max-width: 1100px) 46vw, 390px" position={cutout ? undefined : product.focus} priority={priority} />
      </div>
      <div className="pcard__body">
        <p className="pcard__cat">{getCategory(product.category)?.short}</p>
        <H className="pcard__title">
          <Link href={`/products/${product.slug}`} className="stretch">{product.name}</Link>
        </H>
        <p className="pcard__desc">{product.summary}</p>
        <Link href={`/quote?product=${product.slug}`} className="pcard__quote" rel="nofollow" aria-label={`Request a quote for ${product.name}`}>
          {naira(product) ? `${naira(product)} · Get a quote` : "Get a price"}
          <Icon name="arrow" size={16} />
        </Link>
      </div>
    </article>
  );
}

export function ProductGrid({ products, heading }: { products: Product[]; heading?: "h2" | "h3" }) {
  return (
    <div className="pgrid">
      {products.map((p, i) => (
        <ProductCard key={p.slug} product={p} heading={heading} priority={heading === "h2" && i < 3} />
      ))}
    </div>
  );
}

export function GuideCard({ guide, heading: H = "h3" }: { guide: Guide; heading?: "h2" | "h3" }) {
  return (
    <article className="gcard">
      <div className="gcard__media">
        <SmartImage src={`/images/products/${guide.image}.jpg`} alt="" sizes="(max-width: 900px) 92vw, 390px" />
      </div>
      <H>
        <Link href={`/guides/${guide.slug}`} className="stretch">{guide.title}</Link>
      </H>
      <p>{guide.description}</p>
    </article>
  );
}

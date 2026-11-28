import Link from "next/link";
import { getCategory, productsIn, type Category, type Product } from "@/lib/data";
import Icon from "./Icon";
import SmartImage from "./SmartImage";

export function CategoryCard({ category, index }: { category: Category; index: number }) {
  const count = productsIn(category.slug).length;
  return (
    <Link href={`/products?category=${category.slug}`} className="catcard">
      <SmartImage
        id={category.image}
        alt={category.imageAlt}
        sizes="(max-width: 700px) 78vw, (max-width: 1100px) 46vw, 24vw"
        position={category.focus}
      />
      <span className="catcard__shade" aria-hidden="true" />
      <span className="catcard__num">{String(index + 1).padStart(2, "0")}</span>
      <span className="catcard__body">
        <span className="catcard__title">{category.name}</span>
        <span className="catcard__desc">{category.description}</span>
        <span className="catcard__link">
          Explore {count} {count === 1 ? "product" : "products"}
          <Icon name="arrow" size={16} />
        </span>
      </span>
    </Link>
  );
}

export function ProductCard({ product, priority = false }: { product: Product; priority?: boolean }) {
  const category = getCategory(product.category);
  return (
    <article className="pcard">
      <Link href={`/products/${product.slug}`} className="pcard__media" tabIndex={-1} aria-hidden="true">
        <SmartImage
          id={product.image}
          alt=""
          sizes="(max-width: 700px) 92vw, (max-width: 1100px) 46vw, 30vw"
          position={product.focus}
          priority={priority}
        />
      </Link>
      <div className="pcard__body">
        <p className="pcard__cat">{category?.name}</p>
        <h3 className="pcard__title">
          <Link href={`/products/${product.slug}`}>{product.name}</Link>
        </h3>
        <p className="pcard__desc">{product.summary}</p>
      </div>
      <div className="pcard__actions">
        <Link href={`/products/${product.slug}`} className="pcard__view">
          View Product
          <Icon name="arrow" size={16} />
        </Link>
        <Link href={`/quote?product=${product.slug}`} className="pcard__quote">
          Request Quote
        </Link>
      </div>
    </article>
  );
}

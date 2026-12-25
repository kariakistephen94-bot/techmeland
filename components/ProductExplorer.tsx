"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { categories, type Product } from "@/lib/data";
import { searchProducts } from "@/lib/search";
import { ButtonLink } from "./Button";
import { ProductGrid } from "./Cards";
import Icon from "./Icon";

/** Links to each category's own page, so people and search engines can both reach them. */
export function CategoryNav({ active }: { active?: string }) {
  return (
    <nav className="chips" aria-label="Product categories">
      <Link href="/products" className={active ? "" : "is-active"} aria-current={active ? undefined : "page"}>All equipment</Link>
      {categories.map((c) => (
        <Link key={c.slug} href={`/categories/${c.slug}`} className={active === c.slug ? "is-active" : ""} aria-current={active === c.slug ? "page" : undefined}>{c.short}</Link>
      ))}
    </nav>
  );
}

/** Keyword search over the catalogue, mirrored in ?q=. */
export default function ProductExplorer({ products }: { products: Product[] }) {
  const router = useRouter();
  const urlQuery = useSearchParams().get("q") || "";
  const [query, setQuery] = useState(urlQuery);

  useEffect(() => setQuery((q) => (q.trim() === urlQuery ? q : urlQuery)), [urlQuery]);
  useEffect(() => {
    const q = query.trim();
    if (q === urlQuery) return;
    const t = setTimeout(() => router.replace(q ? `/products?q=${encodeURIComponent(q)}` : "/products", { scroll: false }), 300);
    return () => clearTimeout(t);
  }, [query, urlQuery, router]);

  const results = useMemo(() => searchProducts(products, query), [products, query]);

  return (
    <>
      <div className="explorer">
        <label className="searchbox">
          <span className="sr-only">Search products</span>
          <Icon name="search" />
          <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search by name or use, e.g. oxygen" autoComplete="off" />
          {query && <button type="button" onClick={() => setQuery("")} aria-label="Clear search"><Icon name="close" size={16} /></button>}
        </label>
        <p role="status">{results.length} {results.length === 1 ? "product" : "products"}</p>
      </div>
      {results.length > 0 ? <ProductGrid products={results} heading="h2" /> : (
        <div className="empty">
          <h2 className="h3">Nothing matches “{query.trim()}”</h2>
          <p>Try a broader word, or describe the item and we will look for it.</p>
          <div className="actions">
            <button type="button" className="btn btn--secondary" onClick={() => setQuery("")}>Clear search</button>
            <ButtonLink href="/quote?product=other">Describe what you need</ButtonLink>
          </div>
        </div>
      )}
    </>
  );
}

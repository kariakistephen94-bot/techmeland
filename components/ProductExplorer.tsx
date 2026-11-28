"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { categories, getCategory, products } from "@/lib/data";
import { searchProducts } from "@/lib/search";
import { ButtonLink } from "./Button";
import { ProductCard } from "./Cards";
import Icon from "./Icon";

/** Catalogue browser: category filter + keyword search, mirrored in the URL. */
export default function ProductExplorer() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();

  const urlCategory = getCategory(params.get("category") || "")?.slug || "";
  const urlQuery = params.get("q") || "";

  const [category, setCategory] = useState(urlCategory);
  const [query, setQuery] = useState(urlQuery);

  // Follow navigation that changes the URL from outside (header, footer, search).
  useEffect(() => {
    setCategory(urlCategory);
    setQuery((q) => (q.trim() === urlQuery ? q : urlQuery));
  }, [urlCategory, urlQuery]);

  // Keep the URL shareable without adding history entries per keystroke.
  useEffect(() => {
    const t = setTimeout(() => {
      const next = new URLSearchParams();
      if (category) next.set("category", category);
      if (query.trim()) next.set("q", query.trim());
      const qs = next.toString();
      if (qs !== params.toString()) router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    }, 250);
    return () => clearTimeout(t);
  }, [category, query, params, pathname, router]);

  const results = useMemo(() => {
    const inCategory = category ? products.filter((p) => p.category === category) : products;
    return searchProducts(inCategory, query);
  }, [category, query]);

  const active = getCategory(category);
  const reset = () => {
    setCategory("");
    setQuery("");
  };

  return (
    <div className="explorer">
      <div className="explorer__bar">
        <label className="explorer__search">
          <span className="sr-only">Search products</span>
          <Icon name="search" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by equipment name or use"
            autoComplete="off"
          />
          {query && (
            <button type="button" onClick={() => setQuery("")} aria-label="Clear search">
              <Icon name="close" size={16} />
            </button>
          )}
        </label>
        <p className="explorer__count" role="status" aria-live="polite">
          <strong>{results.length}</strong> {results.length === 1 ? "product" : "products"}
          {active ? ` in ${active.name}` : ""}
        </p>
      </div>

      <div className="explorer__chips" role="group" aria-label="Filter by category">
        <button type="button" className={!category ? "is-active" : ""} aria-pressed={!category} onClick={() => setCategory("")}>
          All equipment
        </button>
        {categories.map((c) => (
          <button
            key={c.slug}
            type="button"
            className={category === c.slug ? "is-active" : ""}
            aria-pressed={category === c.slug}
            onClick={() => setCategory(category === c.slug ? "" : c.slug)}
          >
            {c.short}
          </button>
        ))}
      </div>

      {active && <p className="explorer__desc">{active.description}</p>}

      {results.length > 0 ? (
        <div className="pgrid" key={`${category}|${query.trim()}`}>
          {results.map((p, i) => (
            <ProductCard key={p.slug} product={p} priority={i < 3} />
          ))}
        </div>
      ) : (
        <div className="empty">
          <h2 className="h3">No products match your search.</h2>
          <p>
            Try a broader term or a different category. If you need something specific, tell us and we will help you
            source it.
          </p>
          <div className="empty__actions">
            <button type="button" className="btn btn--secondary" onClick={reset}>
              <span>Clear filters</span>
            </button>
            <ButtonLink href="/quote?product=other">Request a Quote</ButtonLink>
          </div>
        </div>
      )}
    </div>
  );
}

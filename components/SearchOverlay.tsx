"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { categories, getCategory, productImage } from "@/lib/data";
import { searchProducts } from "@/lib/search";
import { useCatalogue } from "@/lib/useCatalogue";
import Icon from "./Icon";
import SmartImage from "./SmartImage";

export default function SearchOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const products = useCatalogue(open);

  useEffect(() => {
    if (!open) {
      setQuery("");
      return;
    }
    inputRef.current?.focus({ preventScroll: true });
    // Retry once in case the panel was not focusable on the first frame.
    const t = setTimeout(() => inputRef.current?.focus({ preventScroll: true }), 120);
    return () => clearTimeout(t);
  }, [open]);

  const results = useMemo(() => (query.trim() ? searchProducts(products, query).slice(0, 6) : []), [products, query]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    router.push(q ? `/products?q=${encodeURIComponent(q)}` : "/products");
    onClose();
  };

  return (
    <div className={`search${open ? " is-open" : ""}`} role="dialog" aria-modal="true" aria-label="Search products" aria-hidden={!open} inert={!open}>
      <button type="button" className="search__scrim" onClick={onClose} aria-label="Close search" tabIndex={-1} />
      <div className="search__panel">
        <div className="container">
          <form id="site-search" className="search__form" onSubmit={submit} role="search">
            <Icon name="search" size={24} />
            <input
              ref={inputRef}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search equipment, e.g. patient monitor"
              aria-label="Search equipment"
              autoComplete="off"
            />
            <button type="button" className="iconbtn" onClick={onClose} aria-label="Close search">
              <Icon name="close" />
            </button>
          </form>

          <div className="search__body" aria-live="polite">
            {!query.trim() && (
              <>
                <p className="label">Browse a category</p>
                <ul className="search__chips">
                  {categories.map((c) => (
                    <li key={c.slug}>
                      <Link href={`/categories/${c.slug}`} onClick={onClose}>
                        {c.short}
                      </Link>
                    </li>
                  ))}
                </ul>
              </>
            )}

            {query.trim() && results.length === 0 && (
              <p className="search__empty">
                No equipment matches “{query.trim()}”. Try a broader term, or{" "}
                <Link href="/quote" onClick={onClose}>
                  tell us what you need
                </Link>
                .
              </p>
            )}

            {results.length > 0 && (
              <>
                <p className="label">
                  {results.length} {results.length === 1 ? "result" : "results"}
                </p>
                <ul className="search__results">
                  {results.map((p) => (
                    <li key={p.slug}>
                      <Link href={`/products/${p.slug}`} onClick={onClose}>
                        <span className="search__thumb">
                          <SmartImage src={productImage(p)} alt="" sizes="72px" />
                        </span>
                        <span className="search__text">
                          <strong>{p.name}</strong>
                          <small>{getCategory(p.category)?.name}</small>
                        </span>
                        <Icon name="arrow" size={18} />
                      </Link>
                    </li>
                  ))}
                </ul>
                <button type="submit" form="site-search" className="textlink">
                  <span>See all results</span>
                  <Icon name="arrow" size={16} />
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

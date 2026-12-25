"use client";

import { useEffect, useState } from "react";
import { products as local, type Product } from "./data";

let loaded: Promise<Product[]> | undefined;
const load = () => (loaded ??= fetch("/api/catalogue").then((r) => (r.ok ? r.json() : Promise.reject(new Error(`${r.status}`)))).catch(() => { loaded = undefined; return local; }));

/** The live catalogue in browser components that no page can pass it to. The built-in list is used until it arrives. */
export function useCatalogue(wanted = true): Product[] {
  const [products, setProducts] = useState(local);
  useEffect(() => {
    if (!wanted) return;
    let current = true;
    load().then((p) => current && setProducts(p));
    return () => { current = false; };
  }, [wanted]);
  return products;
}

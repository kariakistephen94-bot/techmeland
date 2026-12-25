import { getCategory, type Product } from "./data";

/** Simple ranked keyword search over the catalogue. Every word must match. */
export function searchProducts(list: Product[], query: string): Product[] {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return list;

  return list
    .map((p) => {
      const name = p.name.toLowerCase();
      const category = (getCategory(p.category)?.name || "").toLowerCase();
      const rest = `${p.summary} ${p.description} ${p.applications.join(" ")}`.toLowerCase();
      let score = 0;
      for (const w of words) {
        if (name.includes(w)) score += 3;
        else if (category.includes(w)) score += 2;
        else if (rest.includes(w)) score += 1;
        else return { p, score: 0 };
      }
      return { p, score };
    })
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((r) => r.p);
}

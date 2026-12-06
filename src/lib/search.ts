import type { ProductCard } from "./types";

export const norm = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/(\d)\s*x\s*(\d)/g, "$1x$2")
    .trim();

function haystack(p: ProductCard): string {
  return norm(
    [p.name, p.code ?? "", p.category_name, p.short_description, ...p.colors, ...p.formats, ...p.weights, ...p.presentations, ...p.tags].join(" "),
  );
}

const cache = new WeakMap<ProductCard, string>();

/** Búsqueda por nombre, código, color, tamaño y características. Devuelve resultados ordenados por relevancia. */
export function searchProducts(list: ProductCard[], query: string): ProductCard[] {
  const q = norm(query);
  if (!q) return list;
  const tokens = q.split(/\s+/).filter(Boolean);
  const scored: { p: ProductCard; s: number }[] = [];
  for (const p of list) {
    let hay = cache.get(p);
    if (!hay) {
      hay = haystack(p);
      cache.set(p, hay);
    }
    if (!tokens.every((t) => hay!.includes(t))) continue;
    const name = norm(p.name);
    let s = 0;
    if (p.code && norm(p.code) === q) s += 100;
    if (name === q) s += 80;
    if (name.startsWith(q)) s += 40;
    for (const t of tokens) if (name.includes(t)) s += 10;
    if (p.featured) s += 2;
    scored.push({ p, s });
  }
  return scored.sort((a, b) => b.s - a.s).map((x) => x.p);
}

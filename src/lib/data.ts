import "server-only";
import { cache } from "react";
import fs from "node:fs";
import path from "node:path";
import { publicClient } from "./supabase/public";
import { FAMILIES, SEED_CATEGORIES, SEED_PRODUCTS } from "./catalog/seed";
import { DEFAULT_SETTINGS } from "./settings";
import { fixedSpecs } from "./product-utils";
import type { Category, Family, FamilySlug, Product, ProductCard, ProductVariant, SiteSettings } from "./types";

/* ------------------------------------------------------------------ */
/* Mapeo de filas de Supabase                                          */
/* ------------------------------------------------------------------ */

type Row = Record<string, unknown>;
const arr = <T,>(v: unknown, fallback: T[] = []): T[] => (Array.isArray(v) ? (v as T[]) : fallback);

export function rowToCategory(r: Row): Category {
  return {
    id: String(r.id),
    slug: String(r.slug),
    name: String(r.name),
    family: (r.family as FamilySlug) ?? "papeles",
    number: Number(r.number ?? r.position ?? 0),
    tagline: String(r.tagline ?? ""),
    description: String(r.description ?? ""),
    image: (r.image as string) || null,
    options_image: (r.options_image as string) || null,
    art: (r.art as Category["art"]) ?? "sheet",
    accent: String(r.accent ?? "#642C42"),
    position: Number(r.position ?? 0),
    active: Boolean(r.active),
  };
}

export function rowToProduct(r: Row, categorySlug: string): Product {
  return {
    id: String(r.id),
    category_id: String(r.category_id),
    category_slug: categorySlug,
    name: String(r.name),
    slug: String(r.slug),
    code: (r.code as string) || null,
    short_description: String(r.short_description ?? ""),
    description: String(r.description ?? ""),
    highlights: arr<string>(r.highlights),
    uses: arr<string>(r.uses),
    specifications: arr(r.specifications),
    options: arr(r.options),
    rules: arr(r.rules),
    swatch: (r.swatch as string) || null,
    palette: arr<string>(r.palette),
    art: (r.art as Product["art"]) ?? "sheet",
    image: (r.image as string) || null,
    gallery: arr<string>(r.gallery),
    tags: arr<string>(r.tags),
    group: (r.group_key as string) || null,
    featured: Boolean(r.featured),
    active: Boolean(r.active),
    position: Number(r.position ?? 0),
    variants: arr<Row>(r.product_variants).map(
      (v): ProductVariant => ({
        id: String(v.id),
        product_id: String(v.product_id),
        name: String(v.name ?? ""),
        attributes: (v.attributes as Record<string, string>) ?? {},
        price: v.price === null || v.price === undefined ? null : Number(v.price),
        stock: v.stock === null || v.stock === undefined ? null : Number(v.stock),
        active: Boolean(v.active),
      }),
    ),
    created_at: r.created_at as string | undefined,
  };
}

/* ------------------------------------------------------------------ */
/* Lecturas públicas                                                   */
/* ------------------------------------------------------------------ */

export const getFamilies = (): Family[] => FAMILIES;

/**
 * Busca en public/images/opciones las imágenes de cada categoría:
 * <slug>.webp (una sola) o <slug>-1.webp, <slug>-2.webp... (varias, en ese orden).
 */
function withOptionsImages(cats: Category[]): Category[] {
  const dir = path.join(process.cwd(), "public", "images", "opciones");
  let files: string[] = [];
  try {
    files = fs.readdirSync(dir);
  } catch {
    return cats;
  }
  return cats.map((c) => {
    const found = files
      .map((f) => {
        const m = f.match(/^(.+?)(?:-(\d+))?\.(?:jpe?g|png|webp|avif)$/i);
        return m && m[1].toLowerCase() === c.slug ? { f, n: Number(m[2] ?? 0) } : null;
      })
      .filter((x): x is { f: string; n: number } => x !== null)
      .sort((a, b) => a.n - b.n)
      .map((x) => `/images/opciones/${x.f}`);
    const images = found.length ? found : c.options_image ? [c.options_image] : [];
    return images.length ? { ...c, options_image: images[0], options_images: images } : c;
  });
}

export const getCategories = cache(async (): Promise<Category[]> => withOptionsImages(await loadCategories()));

const loadCategories = async (): Promise<Category[]> => {
  const sb = publicClient();
  if (!sb) return SEED_CATEGORIES;
  const { data, error } = await sb.from("categories").select("*").eq("active", true).order("position");
  if (error) {
    console.error("[data] categories:", error.message);
    return SEED_CATEGORIES;
  }
  return (data ?? []).map(rowToCategory);
};

export const getCategory = cache(async (slug: string) => {
  const cats = await getCategories();
  return cats.find((c) => c.slug === slug) ?? null;
});

export const getProducts = cache(async (): Promise<Product[]> => {
  const sb = publicClient();
  if (!sb) return SEED_PRODUCTS;
  const cats = await getCategories();
  const slugById = new Map(cats.map((c) => [c.id, c.slug]));
  const all: Row[] = [];
  // Supabase devuelve como máximo 1000 filas por consulta.
  for (let from = 0; ; from += 1000) {
    const { data, error } = await sb
      .from("products")
      .select("*, product_variants(*)")
      .eq("active", true)
      .order("position")
      .range(from, from + 999);
    if (error) {
      console.error("[data] products:", error.message);
      return SEED_PRODUCTS;
    }
    all.push(...(data ?? []));
    if (!data || data.length < 1000) break;
  }
  return all
    .filter((r) => slugById.has(String(r.category_id)))
    .map((r) => rowToProduct(r, slugById.get(String(r.category_id))!));
});

export const getProduct = cache(async (slug: string) => {
  const all = await getProducts();
  return all.find((p) => p.slug === slug) ?? null;
});

export async function getProductsByCategory(slug: string) {
  const all = await getProducts();
  return all.filter((p) => p.category_slug === slug).sort((a, b) => a.position - b.position);
}

export async function getFeaturedProducts(limit = 8) {
  const all = await getProducts();
  return all.filter((p) => p.featured).slice(0, limit);
}

export async function getRelatedProducts(p: Product, limit = 4) {
  const all = await getProducts();
  const same = all.filter((x) => x.id !== p.id && x.category_slug === p.category_slug);
  // Mezcla determinística para no mostrar siempre los primeros de la categoría
  const start = same.findIndex((x) => x.position > p.position);
  const rotated = start > 0 ? [...same.slice(start), ...same.slice(0, start)] : same;
  const picked = rotated.slice(0, limit);
  if (picked.length < limit) {
    picked.push(...all.filter((x) => x.featured && x.category_slug !== p.category_slug).slice(0, limit - picked.length));
  }
  return picked;
}

export const getSettings = cache(async (): Promise<SiteSettings> => {
  const sb = publicClient();
  const env: Partial<SiteSettings> = {
    whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "",
    site_url: process.env.NEXT_PUBLIC_SITE_URL ?? "",
  };
  const base = { ...DEFAULT_SETTINGS, ...Object.fromEntries(Object.entries(env).filter(([, v]) => v)) };
  if (!sb) return base;
  const { data, error } = await sb.from("site_settings").select("data").eq("id", 1).maybeSingle();
  if (error || !data) return base;
  const stored = (data.data ?? {}) as Partial<SiteSettings>;
  return { ...base, ...Object.fromEntries(Object.entries(stored).filter(([, v]) => v !== null && v !== "")) };
});

/* ------------------------------------------------------------------ */
/* Índice liviano para catálogo y buscador                             */
/* ------------------------------------------------------------------ */

const pick = (p: Product, names: string[]) =>
  p.options.filter((o) => names.includes(o.name.toLowerCase())).flatMap((o) => o.values);

function specValues(p: Product, label: string): string[] {
  const s = p.specifications.find((x) => x.label.toLowerCase().startsWith(label));
  return s ? s.value.split(" · ").map((v) => v.trim()) : [];
}

export function toCard(p: Product, cats: Category[]): ProductCard {
  const cat = cats.find((c) => c.slug === p.category_slug);
  const formats = [...pick(p, ["formato", "medida"]), ...(pick(p, ["formato", "medida"]).length ? [] : specValues(p, "formato"))];
  const weights = [...pick(p, ["gramaje", "material"]), ...(pick(p, ["gramaje", "material"]).length ? [] : specValues(p, "gramaje"))]
    .map((w) => (w.match(/\d+\s?g/) ? w.match(/\d+\s?g/)![0].replace(" ", " ") : w))
    .filter((w) => /\d+\s?g/.test(w));
  const colorSpec = p.specifications.find((s) => s.label === "Color" || s.label === "Colores");
  const colors = [
    ...pick(p, ["color"]).map((c) => c.replace(/^\d+\s/, "")),
    ...(colorSpec && !/\d+ colores/.test(colorSpec.value) ? colorSpec.value.split(" / ") : []),
  ];
  const presentations = pick(p, ["presentación"]);
  return {
    id: p.id,
    slug: p.slug,
    name: p.name,
    code: p.code,
    category_slug: p.category_slug,
    category_name: cat?.name ?? "",
    family: cat?.family ?? "papeles",
    short_description: p.short_description,
    presentation: p.specifications.find((s) => s.label.startsWith("Presentaci"))?.value ?? presentations.join(" · "),
    formats: [...new Set(formats.map(normalizeFormat))],
    weights: [...new Set(weights.map((w) => w.replace(/\s/g, " ")))],
    colors: [...new Set(colors)],
    presentations,
    tags: p.tags,
    swatch: p.swatch ?? null,
    palette: p.palette ?? [],
    art: p.art,
    image: p.image ?? null,
    featured: p.featured,
    position: p.position,
    options: p.options,
    rules: p.rules,
    fixed: fixedSpecs(p),
  };
}

/** Agrupa variantes de escritura de un mismo formato (p. ej. "A4 (210 x 297 mm)" → "A4"). */
function normalizeFormat(f: string): string {
  const m = f.match(/^(A3|A4)\b/);
  if (m) return m[1];
  return f.replace(/^(Tarjeta|Cotillón|Comercial|Retrato|Participación|Oficio Inglés)\s.*$/, "$1").trim();
}

export const getCatalogIndex = cache(async (): Promise<ProductCard[]> => {
  const [products, cats] = await Promise.all([getProducts(), getCategories()]);
  const order = new Map(cats.map((c) => [c.slug, c.position]));
  return products
    .filter((p) => order.has(p.category_slug))
    .sort((a, b) => order.get(a.category_slug)! - order.get(b.category_slug)! || a.position - b.position)
    .map((p) => toCard(p, cats));
});

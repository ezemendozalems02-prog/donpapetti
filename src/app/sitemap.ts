import type { MetadataRoute } from "next";
import { getCategories, getSettings } from "@/lib/data";
import { FAMILY_ROUTES } from "@/lib/catalog/families";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [settings, categories] = await Promise.all([getSettings(), getCategories()]);
  const base = (settings.site_url || process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");
  const now = new Date();
  const statics = ["", "/nosotros", "/catalogo", "/mayoristas", "/como-comprar", "/contacto", "/preguntas-frecuentes", "/politicas-comerciales", "/terminos-y-condiciones", "/politica-de-privacidad"];
  const families = Object.values(FAMILY_ROUTES).filter((r) => !categories.some((c) => c.slug === r));
  return [
    ...statics.map((p) => ({ url: `${base}${p}`, lastModified: now, changeFrequency: "weekly" as const, priority: p === "" ? 1 : 0.7 })),
    ...families.map((f) => ({ url: `${base}/catalogo/${f}`, lastModified: now, priority: 0.7 })),
    ...categories.map((c) => ({ url: `${base}/catalogo/${c.slug}`, lastModified: now, changeFrequency: "weekly" as const, priority: 0.8 })),
  ];
}

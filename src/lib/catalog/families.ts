import type { Family, FamilySlug } from "../types";

export const FAMILIES: Family[] = [
  { slug: "regalo", name: "Papeles de regalo", description: "Diseños para envolver, presentar y sorprender." },
  { slug: "papeles", name: "Papeles", description: "Afiche, kraft, preimpresos, metalizados, forrar y resmas." },
  { slug: "cartulinas", name: "Cartulinas", description: "Lisas, bicolor y bifaz estampadas." },
  { slug: "sobres", name: "Sobres", description: "Blancos, multicolor, bolsa, estampados y NAT." },
  { slug: "etiquetas", name: "Etiquetas", description: "Autoadhesivas A4 para inkjet y láser." },
];

/** Ruta de la página de familia (agrupa varias categorías). */
export const FAMILY_ROUTES: Record<FamilySlug, string> = {
  regalo: "papeles-de-regalo",
  papeles: "papeles",
  cartulinas: "cartulinas",
  sobres: "sobres",
  etiquetas: "etiquetas",
};

export const familyFromRoute = (route: string): FamilySlug | null =>
  (Object.entries(FAMILY_ROUTES).find(([, r]) => r === route)?.[0] as FamilySlug) ?? null;

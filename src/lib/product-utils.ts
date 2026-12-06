import type { Product, Spec } from "./types";

const FIXED_LABELS = ["Color", "Colores", "Formato", "Medida", "Gramaje", "Material", "Modelo", "Diseño", "Trama", "Textura"];

/** Especificaciones de valor único que conviene incluir en el pedido (las que no se eligen como variante). */
export function fixedSpecs(p: Pick<Product, "specifications" | "options">): Spec[] {
  const chosen = new Set(p.options.map((o) => o.name.toLowerCase()));
  return p.specifications.filter(
    (s) => FIXED_LABELS.includes(s.label) && !chosen.has(s.label.toLowerCase()) && !s.value.includes(" · ") && s.value !== "Consultar",
  );
}

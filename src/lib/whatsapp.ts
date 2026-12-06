import type { CartItem } from "./cart-types";

export function waLink(number: string, text: string): string {
  const n = (number || "").replace(/\D/g, "");
  const base = n ? `https://wa.me/${n}` : "https://wa.me/";
  return `${base}?text=${encodeURIComponent(text)}`;
}

export function buildOrderMessage(items: CartItem[], notes: string, customer?: { name?: string; business?: string }): string {
  const lines: string[] = ["Hola Don Papetti, quisiera realizar una consulta por los siguientes productos:", ""];
  items.forEach((it, i) => {
    lines.push(`${i + 1}. ${it.name}`);
    if (it.code) lines.push(`Código: ${it.code}`);
    for (const [k, v] of Object.entries(it.variant)) lines.push(`${k}: ${v}`);
    for (const s of it.fixedSpecs ?? []) {
      if (!(s.label in it.variant)) lines.push(`${s.label}: ${s.value}`);
    }
    lines.push(`Cantidad: ${it.quantity}`);
    lines.push("");
  });
  if (notes.trim()) {
    lines.push(`Observaciones: ${notes.trim()}`, "");
  }
  if (customer?.name || customer?.business) {
    lines.push(`Mis datos: ${[customer.name, customer.business].filter(Boolean).join(" — ")}`, "");
  }
  lines.push("Quisiera recibir información sobre precios y disponibilidad.", "", "¡Muchas gracias!");
  return lines.join("\n");
}

export function buildProductMessage(name: string, code: string | null, variant: Record<string, string>, qty: number): string {
  const parts = [`Hola Don Papetti, quisiera consultar por: ${name}`];
  if (code) parts.push(`Código: ${code}`);
  for (const [k, v] of Object.entries(variant)) parts.push(`${k}: ${v}`);
  parts.push(`Cantidad: ${qty}`, "", "¿Me podrían informar precio y disponibilidad? ¡Gracias!");
  return parts.join("\n");
}

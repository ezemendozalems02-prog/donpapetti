/**
 * Valores aproximados para mostrar muestras de color en pantalla.
 * Son referencias visuales: el tono real puede variar según el lote y la pantalla.
 */
const COLORS: Record<string, string> = {
  blanco: "#FBFAF7",
  crema: "#F3E8CF",
  "crema pastel": "#F5ECD6",
  piel: "#F2D4BC",
  "piel pastel": "#F5DCC8",
  amarillo: "#F6D23B",
  amapola: "#F08A24",
  naranja: "#EE7A2F",
  "rosa bebé": "#F6CAD6",
  "rosa bebé pastel": "#F7D3DD",
  rosa: "#EE9BB7",
  fucsia: "#D2307A",
  coral: "#F0776A",
  rojo: "#C8232C",
  lila: "#BBA2D6",
  violeta: "#6E3E9C",
  azul: "#20449A",
  cyan: "#11A3D8",
  celeste: "#8CC8EC",
  turquesa: "#22B2AE",
  aqua: "#9ED9D3",
  "aqua pastel": "#A9DED7",
  manzana: "#8CC63F",
  verde: "#2E8B45",
  "verde inglés": "#1E5631",
  "verde marino": "#1E6A5A",
  "azul marino": "#1C2C5B",
  bordó: "#6D1F33",
  negro: "#1E1C1B",
  marrón: "#6B4428",
  gris: "#9C9A98",
  "marrón claro": "#B08A64",
  durazno: "#F7C3A0",
  "durazno pastel": "#F8CBAA",
  malva: "#C9A2B8",
  "malva pastel": "#D2AEC1",
  menta: "#A8DEC6",
  "verde menta pastel": "#B2E2CC",
  lima: "#D5E86C",
  "verde lima pastel": "#DDEB8D",
  cielo: "#B5DDF2",
  "cielo pastel": "#BEE1F2",
  pistacho: "#BFD69B",
  oro: "#C9A54C",
  plata: "#BFC3C7",
  "oro viejo": "#A88A4A",
  uva: "#6B2D5C",
  lavanda: "#C4B5E0",
  "verde agua": "#7FCDBB",
  oliva: "#8A8A4E",
  salmón: "#F4A28C",
  nat: "#D9C6A3",
  natural: "#D9C6A3",
  kraft: "#B98B5E",
  manila: "#E3C98F",
};

export function colorHex(name: string): string | null {
  const key = name.trim().toLowerCase();
  if (COLORS[key]) return COLORS[key];
  if (key.includes("bandera")) return "#74ACDF";
  const first = key.split(/[\/\s]/)[0];
  return COLORS[first] ?? null;
}

/** Devuelve true si el color es oscuro (para elegir el color de contraste). */
export function isDark(hex: string): boolean {
  const h = hex.replace("#", "");
  const r = parseInt(h.slice(0, 2), 16);
  const g = parseInt(h.slice(2, 4), 16);
  const b = parseInt(h.slice(4, 6), 16);
  return (r * 299 + g * 587 + b * 114) / 1000 < 140;
}

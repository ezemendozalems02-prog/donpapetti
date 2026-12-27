import { ZH } from "./zh";

export type Lang = "es" | "zh";
export type Vars = Record<string, string | number>;

const LOWER = new Map(Object.entries(ZH).map(([k, v]) => [k.toLowerCase(), v]));

function lookup(text: string): string | undefined {
  const exact = ZH[text] ?? LOWER.get(text.toLowerCase());
  if (exact !== undefined) return exact;
  // Textos con cantidades: "16 categorías" usa la clave "{n} categorías".
  const numbers = text.match(/\d+/g);
  if (!numbers) return undefined;
  const pattern = ZH[text.replace(/\d+/g, "{n}")];
  let i = 0;
  return pattern?.replace(/\{n\}/g, () => numbers[i++] ?? "");
}

const fill = (text: string, vars: Vars, map: (v: string) => string) =>
  text.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? map(String(vars[k])) : m));

/** Si falta una traducción se muestra el texto original en español. */
export function translate(lang: Lang, text: string, vars: Vars = {}): string {
  if (lang === "es") return fill(text, vars, (v) => v);
  const key = text.trim();
  return fill(lookup(key) ?? text, vars, (v) => lookup(v) ?? v);
}

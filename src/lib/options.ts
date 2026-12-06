import type { OptionGroup, OptionRule } from "./types";

export type Selection = Record<string, string>;

/** Valores permitidos para un grupo dada la selección actual de los demás grupos. */
export function allowedValues(group: OptionGroup, rules: OptionRule[], selection: Selection): string[] {
  let allowed = group.values;
  for (const rule of rules) {
    const limit = rule.then[group.name];
    if (!limit) continue;
    const matches = Object.entries(rule.if).every(([g, vals]) => g !== group.name && selection[g] && vals.includes(selection[g]));
    if (matches) allowed = allowed.filter((v) => limit.includes(v));
  }
  return allowed;
}

/** Selección inicial válida: primer valor permitido de cada grupo. */
export function initialSelection(groups: OptionGroup[], rules: OptionRule[]): Selection {
  return fixSelection(groups, rules, {});
}

/** Corrige una selección para que cumpla las reglas, conservando lo elegido cuando es posible. */
export function fixSelection(groups: OptionGroup[], rules: OptionRule[], sel: Selection): Selection {
  const out: Selection = { ...sel };
  for (let pass = 0; pass < 3; pass++) {
    for (const g of groups) {
      const allowed = allowedValues(g, rules, out);
      if (!out[g.name] || !allowed.includes(out[g.name])) out[g.name] = allowed[0] ?? g.values[0];
    }
  }
  return out;
}

export function variantKey(sel: Selection): string {
  return Object.keys(sel)
    .sort()
    .map((k) => `${k}=${sel[k]}`)
    .join("|");
}

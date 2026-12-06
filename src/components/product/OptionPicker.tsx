"use client";

import type { OptionGroup, OptionRule } from "@/lib/types";
import { allowedValues, fixSelection, type Selection } from "@/lib/options";
import { colorHex, isDark } from "@/lib/catalog/colors";
import { Check } from "lucide-react";

export function OptionPicker({ groups, rules, value, onChange, size = "md" }: { groups: OptionGroup[]; rules: OptionRule[]; value: Selection; onChange: (s: Selection) => void; size?: "sm" | "md" }) {
  return (
    <div className={size === "sm" ? "space-y-3" : "space-y-6"}>
      {groups.map((g) => {
        const allowed = allowedValues(g, rules, value);
        const isColor = g.type === "color";
        return (
          <fieldset key={g.name}>
            <legend className={`label ${size === "sm" ? "!mb-1.5 !text-[0.6rem]" : ""}`}>
              {g.name}
              {isColor && value[g.name] && <span className="ml-2 normal-case tracking-normal text-tinta">— {value[g.name].replace(/^\d+\s/, "")}</span>}
            </legend>
            <div className="flex flex-wrap gap-2">
              {g.values.map((v) => {
                const enabled = allowed.includes(v);
                const selected = value[g.name] === v;
                const pick = () => onChange(fixSelection(groups, rules, { ...value, [g.name]: v }));
                if (isColor) {
                  const name = v.replace(/^\d+\s/, "");
                  const hex = colorHex(name) ?? "#ddd";
                  return (
                    <button
                      key={v}
                      type="button"
                      onClick={pick}
                      disabled={!enabled}
                      aria-pressed={selected}
                      aria-label={v}
                      title={v}
                      className={`relative grid place-items-center rounded-full transition-all duration-300 ${size === "sm" ? "size-7" : "size-9"} ${selected ? "ring-2 ring-bordo ring-offset-2 ring-offset-white" : "ring-1 ring-black/10 hover:scale-110"} disabled:opacity-25`}
                      style={{ background: /oro|plata/i.test(name) ? `linear-gradient(135deg, ${hex}, #fff 55%, ${hex})` : hex }}
                    >
                      {selected && <Check size={size === "sm" ? 12 : 15} className={isDark(hex) ? "text-white" : "text-tinta"} />}
                    </button>
                  );
                }
                return (
                  <button
                    key={v}
                    type="button"
                    onClick={pick}
                    disabled={!enabled}
                    aria-pressed={selected}
                    className={`border transition-all duration-300 ${size === "sm" ? "px-2.5 py-1.5 text-[0.72rem]" : "px-3.5 py-2.5 text-sm"} ${selected ? "border-bordo bg-bordo text-crema" : "border-linea bg-white text-tinta hover:border-bordo/60"} disabled:border-dashed disabled:bg-transparent disabled:text-tinta-soft/40 disabled:line-through`}
                  >
                    {v}
                  </button>
                );
              })}
            </div>
          </fieldset>
        );
      })}
    </div>
  );
}

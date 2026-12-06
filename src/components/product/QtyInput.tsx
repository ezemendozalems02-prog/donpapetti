"use client";

import { Minus, Plus } from "lucide-react";

export function QtyInput({ value, onChange, size = "md", label = "Cantidad" }: { value: number; onChange: (n: number) => void; size?: "sm" | "md"; label?: string }) {
  const h = size === "sm" ? "h-9" : "h-12";
  return (
    <div className={`inline-flex items-stretch border border-linea bg-white ${h}`}>
      <button type="button" onClick={() => onChange(Math.max(1, value - 1))} aria-label="Restar uno" className="grid w-9 place-items-center text-tinta hover:bg-crema disabled:opacity-30" disabled={value <= 1}>
        <Minus size={14} />
      </button>
      <input
        type="number"
        inputMode="numeric"
        min={1}
        max={9999}
        aria-label={label}
        value={value}
        onChange={(e) => onChange(Math.max(1, Math.min(9999, Number(e.target.value) || 1)))}
        className="w-12 border-x border-linea text-center text-sm font-semibold [appearance:textfield] focus:outline-none [&::-webkit-inner-spin-button]:appearance-none"
      />
      <button type="button" onClick={() => onChange(Math.min(9999, value + 1))} aria-label="Sumar uno" className="grid w-9 place-items-center text-tinta hover:bg-crema">
        <Plus size={14} />
      </button>
    </div>
  );
}

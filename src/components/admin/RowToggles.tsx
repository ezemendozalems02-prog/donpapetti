"use client";

import { useTransition } from "react";
import { ArrowDown, ArrowUp, Star } from "lucide-react";
import { moveCategory, toggleCategory, toggleProduct } from "@/app/admin/actions";

export function ProductToggles({ id, active, featured }: { id: string; active: boolean; featured: boolean }) {
  const [pending, start] = useTransition();
  return (
    <div className={`flex items-center gap-3 ${pending ? "opacity-50" : ""}`}>
      <button type="button" title={featured ? "Quitar de destacados" : "Destacar"} onClick={() => start(() => toggleProduct(id, "featured", !featured))} className={featured ? "text-amber-600" : "text-tinta-soft/40 hover:text-amber-600"}>
        <Star size={16} fill={featured ? "currentColor" : "none"} />
      </button>
      <button type="button" onClick={() => start(() => toggleProduct(id, "active", !active))} className={`px-2 py-0.5 text-[0.68rem] font-bold uppercase ${active ? "bg-salvia-100 text-tinta" : "bg-crema-200 text-tinta-soft"}`}>
        {active ? "Activo" : "Inactivo"}
      </button>
    </div>
  );
}

export function CategoryToggles({ id, active, first, last }: { id: string; active: boolean; first: boolean; last: boolean }) {
  const [pending, start] = useTransition();
  return (
    <div className={`flex items-center gap-2 ${pending ? "opacity-50" : ""}`}>
      <button type="button" disabled={first} aria-label="Subir" onClick={() => start(() => moveCategory(id, -1))} className="p-1 text-tinta-soft hover:text-bordo disabled:opacity-20"><ArrowUp size={15} /></button>
      <button type="button" disabled={last} aria-label="Bajar" onClick={() => start(() => moveCategory(id, 1))} className="p-1 text-tinta-soft hover:text-bordo disabled:opacity-20"><ArrowDown size={15} /></button>
      <button type="button" onClick={() => start(() => toggleCategory(id, !active))} className={`px-2 py-0.5 text-[0.68rem] font-bold uppercase ${active ? "bg-salvia-100 text-tinta" : "bg-crema-200 text-tinta-soft"}`}>
        {active ? "Activa" : "Inactiva"}
      </button>
    </div>
  );
}

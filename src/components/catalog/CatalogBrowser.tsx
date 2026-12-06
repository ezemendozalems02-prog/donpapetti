"use client";

import { useEffect, useMemo, useState, useTransition } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Search, SlidersHorizontal, X, ChevronDown, PackageSearch } from "lucide-react";
import type { ProductCard as Card } from "@/lib/types";
import { searchProducts } from "@/lib/search";
import { colorHex } from "@/lib/catalog/colors";
import { ProductCard } from "../product/ProductCard";

type Facet = "cat" | "formato" | "gramaje" | "color" | "presentacion";
const FACETS: { key: Facet; label: string; get: (p: Card) => string[] }[] = [
  { key: "cat", label: "Categoría", get: (p) => [p.category_name] },
  { key: "formato", label: "Formato / medida", get: (p) => p.formats },
  { key: "gramaje", label: "Gramaje", get: (p) => p.weights },
  { key: "color", label: "Color", get: (p) => p.colors },
  { key: "presentacion", label: "Presentación", get: (p) => p.presentations },
];

const PAGE = 24;
const SORTS = [
  { v: "relevancia", l: "Destacados primero" },
  { v: "az", l: "Alfabético A–Z" },
  { v: "za", l: "Alfabético Z–A" },
  { v: "codigo", l: "Por código" },
];

function sortWeights(a: string, b: string) {
  return parseInt(a) - parseInt(b);
}

export function CatalogBrowser({ products, hideCategory = false }: { products: Card[]; hideCategory?: boolean }) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const [, startTransition] = useTransition();
  const [drawer, setDrawer] = useState(false);
  const [q, setQ] = useState(params.get("q") ?? "");
  const [limit, setLimit] = useState(PAGE);

  const selected = useMemo(() => {
    const out = {} as Record<Facet, string[]>;
    for (const f of FACETS) out[f.key] = params.getAll(f.key);
    return out;
  }, [params]);
  const sort = params.get("orden") ?? "relevancia";
  const onlyFeatured = params.get("destacados") === "1";
  const urlQ = params.get("q") ?? "";

  // Sincroniza el input cuando cambia la URL (p. ej. desde el buscador del header)
  const [lastUrlQ, setLastUrlQ] = useState(urlQ);
  if (urlQ !== lastUrlQ) {
    setLastUrlQ(urlQ);
    setQ(urlQ);
    setLimit(PAGE);
  }

  const update = (mut: (sp: URLSearchParams) => void) => {
    const sp = new URLSearchParams(params.toString());
    mut(sp);
    setLimit(PAGE);
    startTransition(() => router.replace(`${pathname}${sp.toString() ? `?${sp}` : ""}`, { scroll: false }));
  };

  // Búsqueda con debounce hacia la URL
  useEffect(() => {
    if (q === urlQ) return;
    const t = setTimeout(() => update((sp) => (q.trim() ? sp.set("q", q.trim()) : sp.delete("q"))), 280);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q]);

  const toggle = (facet: Facet, value: string) =>
    update((sp) => {
      const cur = sp.getAll(facet);
      sp.delete(facet);
      (cur.includes(value) ? cur.filter((v) => v !== value) : [...cur, value]).forEach((v) => sp.append(facet, v));
    });

  const clearAll = () => {
    setQ("");
    update((sp) => {
      FACETS.forEach((f) => sp.delete(f.key));
      sp.delete("q");
      sp.delete("destacados");
    });
  };

  // Aplica búsqueda + filtros
  const base = useMemo(() => {
    const searched = urlQ ? searchProducts(products, urlQ) : products;
    return onlyFeatured ? searched.filter((p) => p.featured) : searched;
  }, [products, urlQ, onlyFeatured]);

  const passes = (p: Card, except?: Facet) =>
    FACETS.every((f) => f.key === except || !selected[f.key].length || f.get(p).some((v) => selected[f.key].includes(v)));

  const results = useMemo(() => {
    const list = base.filter((p) => passes(p));
    const byName = (a: Card, b: Card) => a.name.localeCompare(b.name, "es", { numeric: true });
    if (sort === "az") return [...list].sort(byName);
    if (sort === "za") return [...list].sort((a, b) => byName(b, a));
    if (sort === "codigo") return [...list].sort((a, b) => (a.code ?? "zzz").localeCompare(b.code ?? "zzz", "es", { numeric: true }));
    if (!urlQ) return [...list].sort((a, b) => Number(b.featured) - Number(a.featured));
    return list;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [base, selected, sort, urlQ]);

  // Opciones de cada faceta con conteo (considerando el resto de los filtros)
  const facetOptions = useMemo(() => {
    const out = {} as Record<Facet, { v: string; n: number }[]>;
    for (const f of FACETS) {
      const counts = new Map<string, number>();
      for (const p of base) {
        if (!passes(p, f.key)) continue;
        for (const v of new Set(f.get(p))) counts.set(v, (counts.get(v) ?? 0) + 1);
      }
      for (const v of selected[f.key]) if (!counts.has(v)) counts.set(v, 0);
      let list = [...counts.entries()].map(([v, n]) => ({ v, n }));
      if (f.key === "gramaje") list = list.sort((a, b) => sortWeights(a.v, b.v));
      else if (f.key === "cat") {
        const order = new Map(products.map((p, i) => [p.category_name, i]));
        list = list.sort((a, b) => (order.get(a.v) ?? 0) - (order.get(b.v) ?? 0));
      } else list = list.sort((a, b) => b.n - a.n || a.v.localeCompare(b.v, "es", { numeric: true }));
      out[f.key] = list;
    }
    return out;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [base, selected, products]);

  const activeChips = FACETS.flatMap((f) => selected[f.key].map((v) => ({ f: f.key, v })));
  const visibleFacets = FACETS.filter((f) => !(hideCategory && f.key === "cat") && facetOptions[f.key].length > (f.key === "cat" ? 1 : 0));

  const filters = (
    <div className="divide-y divide-linea">
      <label className="flex cursor-pointer items-center justify-between gap-3 py-4 text-sm font-semibold text-tinta">
        Solo destacados
        <input type="checkbox" checked={onlyFeatured} onChange={() => update((sp) => (onlyFeatured ? sp.delete("destacados") : sp.set("destacados", "1")))} className="size-4 accent-[var(--color-bordo)]" />
      </label>
      {visibleFacets.map((f) => (
        <FacetGroup key={f.key} label={f.label} facet={f.key} options={facetOptions[f.key]} selected={selected[f.key]} onToggle={(v) => toggle(f.key, v)} />
      ))}
    </div>
  );

  return (
    <div className="grid gap-10 lg:grid-cols-[17rem_1fr]">
      {/* Filtros escritorio */}
      <aside className="hidden lg:block" aria-label="Filtros">
        <div className="sticky top-28 max-h-[calc(100vh-8rem)] overflow-y-auto pr-2 no-scrollbar">
          <div className="flex items-center justify-between">
            <p className="eyebrow">Filtrar</p>
            {(activeChips.length > 0 || onlyFeatured || urlQ) && (
              <button type="button" onClick={clearAll} className="text-xs font-semibold text-bordo underline">Limpiar todo</button>
            )}
          </div>
          <div className="mt-3">{filters}</div>
        </div>
      </aside>

      <div>
        {/* Barra superior */}
        <div className="flex flex-col gap-3 md:flex-row md:items-center">
          <div className="relative flex-1">
            <Search size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-tinta-soft" aria-hidden />
            <label htmlFor="catalog-q" className="sr-only">Buscar en el catálogo</label>
            <input
              id="catalog-q"
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Buscar por nombre, código, color, medida…"
              className="field !py-3.5 !pl-11"
            />
          </div>
          <div className="flex gap-3">
            <button type="button" onClick={() => setDrawer(true)} className="btn btn-outline flex-1 !min-h-[3.1rem] lg:hidden">
              <SlidersHorizontal size={15} /> Filtros {activeChips.length > 0 && `(${activeChips.length})`}
            </button>
            <label className="relative flex-1 md:flex-none">
              <span className="sr-only">Ordenar</span>
              <select value={sort} onChange={(e) => update((sp) => (e.target.value === "relevancia" ? sp.delete("orden") : sp.set("orden", e.target.value)))} className="field !min-h-[3.1rem] appearance-none !pr-10 text-sm md:w-56">
                {SORTS.map((s) => (
                  <option key={s.v} value={s.v}>{s.l}</option>
                ))}
              </select>
              <ChevronDown size={16} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-tinta-soft" />
            </label>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-2">
          <p className="mr-2 text-sm text-tinta-soft" aria-live="polite">
            <strong className="font-semibold text-tinta">{results.length}</strong> {results.length === 1 ? "producto" : "productos"}
            {urlQ && <> para “{urlQ}”</>}
          </p>
          {activeChips.map((c) => (
            <button key={`${c.f}-${c.v}`} type="button" onClick={() => toggle(c.f, c.v)} className="inline-flex items-center gap-1.5 border border-bordo/30 bg-rosa-100 px-2.5 py-1 text-xs font-semibold text-bordo hover:border-bordo">
              {c.v} <X size={12} />
            </button>
          ))}
        </div>

        {results.length === 0 ? (
          <div className="mt-10 flex flex-col items-center border border-dashed border-linea bg-white px-6 py-20 text-center">
            <PackageSearch size={40} strokeWidth={1.1} className="text-ciruela" />
            <h3 className="mt-5 font-serif text-3xl text-bordo">No encontramos productos</h3>
            <p className="mt-2 max-w-md text-sm text-tinta-soft">Probá con otra búsqueda o quitá algunos filtros. Si no encontrás lo que buscás, escribinos: te ayudamos a encontrarlo.</p>
            <button type="button" onClick={clearAll} className="btn btn-outline btn-sm mt-6">Limpiar filtros</button>
          </div>
        ) : (
          <>
            <div className="mt-6 grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 md:gap-5 xl:grid-cols-3">
              {results.slice(0, limit).map((p, i) => (
                <ProductCard key={p.id} p={p} priority={i < 3} />
              ))}
            </div>
            <div className="mt-12 flex flex-col items-center gap-4">
              <p className="text-xs text-tinta-soft">
                Mostrando {Math.min(limit, results.length)} de {results.length}
              </p>
              <div className="h-px w-48 bg-linea">
                <div className="h-px bg-bordo transition-all duration-700" style={{ width: `${(Math.min(limit, results.length) / results.length) * 100}%` }} />
              </div>
              {limit < results.length && (
                <button type="button" onClick={() => setLimit((l) => l + PAGE)} className="btn btn-outline">
                  Cargar más productos
                </button>
              )}
            </div>
          </>
        )}
      </div>

      {/* Filtros móvil */}
      <AnimatePresence>
        {drawer && (
          <motion.div className="fixed inset-0 z-[60] lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="absolute inset-0 bg-tinta/40" onClick={() => setDrawer(false)} />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Filtros"
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-x-0 bottom-0 flex max-h-[88vh] flex-col bg-crema"
            >
              <div className="flex items-center justify-between border-b border-linea px-5 py-4">
                <p className="font-serif text-2xl text-bordo">Filtros</p>
                <button type="button" onClick={() => setDrawer(false)} aria-label="Cerrar filtros" className="grid size-10 place-items-center">
                  <X size={20} />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto px-5">{filters}</div>
              <div className="grid grid-cols-2 gap-3 border-t border-linea p-4">
                <button type="button" onClick={clearAll} className="btn btn-outline">Limpiar</button>
                <button type="button" onClick={() => setDrawer(false)} className="btn btn-primary">Ver {results.length}</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function FacetGroup({ label, facet, options, selected, onToggle }: { label: string; facet: Facet; options: { v: string; n: number }[]; selected: string[]; onToggle: (v: string) => void }) {
  const [open, setOpen] = useState(selected.length > 0 || facet === "cat");
  const [all, setAll] = useState(false);
  const shown = all ? options : options.slice(0, 8);
  return (
    <div className="py-4">
      <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} className="flex w-full items-center justify-between text-left text-sm font-semibold text-tinta">
        {label}
        <span className="flex items-center gap-2">
          {selected.length > 0 && <span className="grid size-5 place-items-center rounded-full bg-bordo text-[0.6rem] text-crema">{selected.length}</span>}
          <ChevronDown size={15} className={`text-tinta-soft transition-transform ${open ? "rotate-180" : ""}`} />
        </span>
      </button>
      {open && (
        <div className="mt-3">
          {facet === "color" ? (
            <div className="flex flex-wrap gap-2">
              {shown.map(({ v, n }) => {
                const hex = colorHex(v) ?? "#ddd";
                const on = selected.includes(v);
                return (
                  <button
                    key={v}
                    type="button"
                    onClick={() => onToggle(v)}
                    aria-pressed={on}
                    title={`${v} (${n})`}
                    aria-label={`${v}, ${n} productos`}
                    disabled={n === 0 && !on}
                    className={`size-7 rounded-full transition-transform ${on ? "ring-2 ring-bordo ring-offset-2 ring-offset-crema" : "ring-1 ring-black/10 hover:scale-110"} disabled:opacity-25`}
                    style={{ background: /oro|plata/i.test(v) ? `linear-gradient(135deg, ${hex}, #fff 55%, ${hex})` : hex }}
                  />
                );
              })}
            </div>
          ) : (
            <ul className="space-y-1.5">
              {shown.map(({ v, n }) => (
                <li key={v}>
                  <label className={`flex cursor-pointer items-center gap-2.5 text-[0.85rem] ${n === 0 && !selected.includes(v) ? "opacity-40" : ""}`}>
                    <input type="checkbox" checked={selected.includes(v)} onChange={() => onToggle(v)} className="size-3.5 accent-[var(--color-bordo)]" />
                    <span className="flex-1 text-tinta">{v}</span>
                    <span className="text-xs text-tinta-soft">{n}</span>
                  </label>
                </li>
              ))}
            </ul>
          )}
          {options.length > 8 && (
            <button type="button" onClick={() => setAll((a) => !a)} className="mt-3 text-xs font-semibold text-bordo underline">
              {all ? "Ver menos" : `Ver ${options.length - 8} más`}
            </button>
          )}
        </div>
      )}
    </div>
  );
}

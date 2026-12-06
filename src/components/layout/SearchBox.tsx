"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useId, useMemo, useState } from "react";
import { Search, ArrowRight, Loader2 } from "lucide-react";
import type { ProductCard } from "@/lib/types";
import { searchProducts } from "@/lib/search";
import { ProductArt } from "../product/ProductArt";
import Image from "next/image";

let indexPromise: Promise<ProductCard[]> | null = null;
export function loadIndex(): Promise<ProductCard[]> {
  indexPromise ??= fetch("/api/catalog-index")
    .then((r) => (r.ok ? r.json() : []))
    .catch(() => {
      indexPromise = null;
      return [];
    });
  return indexPromise;
}

export function SearchBox({ autoFocus, compact, onNavigate }: { autoFocus?: boolean; compact?: boolean; onNavigate?: () => void }) {
  const router = useRouter();
  const id = useId();
  const [q, setQ] = useState("");
  const [index, setIndex] = useState<ProductCard[] | null>(null);
  const [active, setActive] = useState(-1);

  useEffect(() => {
    if (autoFocus) loadIndex().then(setIndex);
  }, [autoFocus]);

  const results = useMemo(() => (index && q.trim().length >= 2 ? searchProducts(index, q).slice(0, compact ? 5 : 8) : []), [index, q, compact]);
  const loading = q.trim().length >= 2 && !index;

  const go = (href: string) => {
    onNavigate?.();
    router.push(href);
  };

  return (
    <div className="relative">
      <form
        role="search"
        onSubmit={(e) => {
          e.preventDefault();
          if (active >= 0 && results[active]) go(`/producto/${results[active].slug}`);
          else if (q.trim()) go(`/catalogo?q=${encodeURIComponent(q.trim())}`);
        }}
        className="flex items-center gap-3 border-b-2 border-bordo/80 pb-2"
      >
        <Search size={compact ? 18 : 22} strokeWidth={1.6} className="text-bordo" aria-hidden />
        <label htmlFor={id} className="sr-only">Buscar productos</label>
        <input
          id={id}
          type="search"
          autoFocus={autoFocus}
          autoComplete="off"
          value={q}
          onFocus={() => !index && loadIndex().then(setIndex)}
          onChange={(e) => {
            setQ(e.target.value);
            setActive(-1);
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") {
              e.preventDefault();
              setActive((a) => Math.min(results.length - 1, a + 1));
            } else if (e.key === "ArrowUp") {
              e.preventDefault();
              setActive((a) => Math.max(-1, a - 1));
            }
          }}
          placeholder={compact ? "Buscar productos…" : "Buscá por nombre, código, color o medida — p. ej. “sobre comercial 90 g”"}
          className={`w-full bg-transparent ${compact ? "text-base" : "font-serif text-2xl md:text-3xl"} text-tinta placeholder:text-tinta-soft/60 focus:outline-none`}
          role="combobox"
          aria-expanded={results.length > 0}
          aria-controls={`${id}-list`}
          aria-activedescendant={active >= 0 ? `${id}-${active}` : undefined}
        />
        {loading && <Loader2 size={18} className="animate-spin text-tinta-soft" />}
      </form>

      {q.trim().length >= 2 && index && (
        <div className={compact ? "mt-3" : "mt-5"}>
          {results.length === 0 ? (
            <p className="py-4 text-sm text-tinta-soft">No encontramos productos para “{q}”. Probá con otra palabra o explorá el <Link href="/catalogo" onClick={onNavigate} className="text-bordo underline">catálogo</Link>.</p>
          ) : (
            <>
              <ul id={`${id}-list`} role="listbox" className={`grid gap-2 ${compact ? "" : "sm:grid-cols-2 lg:grid-cols-4"}`}>
                {results.map((p, i) => (
                  <li key={p.id} id={`${id}-${i}`} role="option" aria-selected={active === i}>
                    <Link href={`/producto/${p.slug}`} onClick={onNavigate} className={`flex items-center gap-3 p-2 transition-colors hover:bg-crema ${active === i ? "bg-crema" : ""}`}>
                      <div className="relative size-14 shrink-0 overflow-hidden">
                        {p.image ? <Image src={p.image} alt="" fill sizes="56px" className="object-cover" /> : <ProductArt kind={p.art} seed={p.slug} swatch={p.swatch} palette={p.palette} className="size-14" />}
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-tinta">{p.name}</p>
                        <p className="truncate text-xs text-tinta-soft">{p.code ? `Cód. ${p.code} · ` : ""}{p.category_name}</p>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
              <Link href={`/catalogo?q=${encodeURIComponent(q.trim())}`} onClick={onNavigate} className="mt-4 inline-flex items-center gap-2 text-xs font-bold tracking-[0.16em] text-bordo uppercase link-underline">
                Ver todos los resultados <ArrowRight size={14} />
              </Link>
            </>
          )}
        </div>
      )}
    </div>
  );
}

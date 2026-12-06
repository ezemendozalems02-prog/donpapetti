"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, ShoppingBag, X } from "lucide-react";
import type { ProductCard as Card } from "@/lib/types";
import { ProductImage } from "./ProductImage";
import { OptionPicker } from "./OptionPicker";
import { QtyInput } from "./QtyInput";
import { useCart } from "../cart/CartProvider";
import { useToast } from "../ui/Toaster";
import { initialSelection, variantKey, type Selection } from "@/lib/options";

export function ProductCard({ p, priority = false, variant = "default" }: { p: Card; priority?: boolean; variant?: "default" | "editorial" }) {
  const { add } = useCart();
  const toast = useToast();
  const [quick, setQuick] = useState(false);
  const [sel, setSel] = useState<Selection>(() => initialSelection(p.options, p.rules));
  const [qty, setQty] = useState(1);
  const needsChoice = p.options.some((o) => o.values.length > 1);

  const commit = (selection: Selection, quantity: number) => {
    add({
      key: `${p.id}::${variantKey(selection)}`,
      productId: p.id,
      slug: p.slug,
      name: p.name,
      code: p.code,
      category: p.category_name,
      variant: selection,
      fixedSpecs: p.fixed,
      quantity,
      price: null,
      image: p.image,
      art: p.art,
      swatch: p.swatch,
      palette: p.palette,
    });
    const v = Object.values(selection).join(" · ");
    toast({ title: "Agregado al carrito", body: v ? `${p.name} — ${v}` : p.name });
    setQuick(false);
    setQty(1);
  };

  return (
    <article className="group relative flex h-full flex-col bg-white transition-shadow duration-500 hover:shadow-[var(--shadow-lift)]">
      <div className="relative">
        <Link href={`/producto/${p.slug}`} aria-label={`Ver ${p.name}`} className="block">
          <ProductImage
            src={p.image}
            alt={p.name}
            seed={p.slug}
            kind={p.art}
            swatch={p.swatch}
            palette={p.palette}
            priority={priority}
            className={`aspect-square transition-transform duration-[900ms] ease-[var(--ease-paper)] group-hover:scale-[1.03] ${variant === "editorial" ? "aspect-[4/5]" : ""}`}
          />
        </Link>
        {p.code && (
          <span className="pointer-events-none absolute left-3 top-3 bg-white/90 px-2 py-1 text-[0.62rem] font-bold tracking-[0.14em] text-bordo uppercase">Cód. {p.code}</span>
        )}
        {!p.image && (
          <span className="pointer-events-none absolute bottom-3 right-3 text-[0.55rem] font-semibold tracking-[0.14em] text-tinta-soft/70 uppercase">Ilustrativa</span>
        )}

        <AnimatePresence>
          {quick && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0 z-10 flex flex-col overflow-y-auto bg-white/97 p-4 backdrop-blur-sm"
            >
              <div className="mb-3 flex items-start justify-between gap-2">
                <p className="text-xs font-bold tracking-[0.14em] text-bordo uppercase">Elegí la variante</p>
                <button type="button" onClick={() => setQuick(false)} aria-label="Cerrar" className="-m-1 p-1 text-tinta-soft hover:text-bordo">
                  <X size={16} />
                </button>
              </div>
              <OptionPicker groups={p.options} rules={p.rules} value={sel} onChange={setSel} size="sm" />
              <div className="mt-auto flex items-center gap-2 pt-4">
                <QtyInput value={qty} onChange={setQty} size="sm" />
                <button type="button" onClick={() => commit(sel, qty)} className="btn btn-primary btn-sm flex-1 !min-h-9 !px-3">
                  Agregar
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="flex flex-1 flex-col p-4 md:p-5">
        <p className="text-[0.62rem] font-bold tracking-[0.16em] text-ciruela uppercase">{p.category_name}</p>
        <h3 className="mt-1.5 font-serif text-[1.3rem] leading-[1.15] text-tinta">
          <Link href={`/producto/${p.slug}`} className="transition-colors hover:text-bordo">
            {p.name}
          </Link>
        </h3>
        {p.presentation && <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-tinta-soft">{p.presentation}</p>}
        <p className="mt-2 text-xs font-semibold text-tinta">Consultar precio</p>
        <div className="mt-auto flex items-center gap-2 pt-4">
          <Link href={`/producto/${p.slug}`} className="btn btn-outline btn-sm flex-1 !px-3">
            Ver producto <ArrowUpRight size={13} />
          </Link>
          <button
            type="button"
            onClick={() => (needsChoice ? setQuick(true) : commit(sel, 1))}
            aria-label={`Agregar ${p.name} al carrito`}
            className="btn btn-primary btn-sm !px-3"
            title="Agregar al carrito"
          >
            <ShoppingBag size={15} />
          </button>
        </div>
      </div>
    </article>
  );
}

export function ProductCardSkeleton() {
  return (
    <div className="bg-white">
      <div className="skeleton aspect-square" />
      <div className="space-y-2 p-5">
        <div className="skeleton h-2.5 w-1/3" />
        <div className="skeleton h-5 w-3/4" />
        <div className="skeleton h-3 w-1/2" />
        <div className="skeleton mt-4 h-10 w-full" />
      </div>
    </div>
  );
}

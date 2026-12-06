"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ShoppingBag, MessageCircle, Check, Info } from "lucide-react";
import type { OptionGroup, OptionRule, ProductVariant, Spec, ArtKind } from "@/lib/types";
import { initialSelection, variantKey, type Selection } from "@/lib/options";
import { OptionPicker } from "./OptionPicker";
import { QtyInput } from "./QtyInput";
import { useCart } from "../cart/CartProvider";
import { useToast } from "../ui/Toaster";
import { buildProductMessage, waLink } from "@/lib/whatsapp";
import { formatPrice } from "@/lib/format";

type Props = {
  product: {
    id: string;
    slug: string;
    name: string;
    code: string | null;
    category: string;
    options: OptionGroup[];
    rules: OptionRule[];
    variants: ProductVariant[];
    fixed: Spec[];
    image: string | null;
    art: ArtKind;
    swatch: string | null;
    palette: string[];
  };
  whatsapp: string;
};

export function ProductPurchase({ product: p, whatsapp }: Props) {
  const { add } = useCart();
  const toast = useToast();
  const [sel, setSel] = useState<Selection>(() => initialSelection(p.options, p.rules));
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  // Variante configurada (precio / stock) que coincide con la selección
  const variant = useMemo(
    () => p.variants.find((v) => v.active && Object.entries(v.attributes).every(([k, val]) => sel[k] === val)),
    [p.variants, sel],
  );
  const price = variant?.price ?? null;
  const fullVariant = { ...Object.fromEntries(p.fixed.map((s) => [s.label, s.value])), ...sel };

  const onAdd = () => {
    add({
      key: `${p.id}::${variantKey(sel)}`,
      productId: p.id,
      slug: p.slug,
      name: p.name,
      code: p.code,
      category: p.category,
      variant: sel,
      fixedSpecs: p.fixed,
      quantity: qty,
      price,
      image: p.image,
      art: p.art,
      swatch: p.swatch,
      palette: p.palette,
    });
    toast({ title: "Agregado al carrito", body: `${qty} × ${p.name}${Object.values(sel).length ? ` — ${Object.values(sel).join(" · ")}` : ""}` });
    setAdded(true);
    setTimeout(() => setAdded(false), 2200);
  };

  return (
    <div>
      {p.options.length > 0 && (
        <div className="border-t border-linea pt-6">
          <OptionPicker groups={p.options} rules={p.rules} value={sel} onChange={setSel} />
        </div>
      )}

      <div className="mt-6 flex items-baseline justify-between gap-4 border-t border-linea pt-6">
        <div>
          <p className="text-[0.62rem] font-bold tracking-[0.16em] text-tinta-soft uppercase">Precio</p>
          <p className="mt-1 font-serif text-3xl text-bordo">{price !== null ? formatPrice(price) : "Consultar precio"}</p>
        </div>
        <p className="flex items-center gap-1.5 text-right text-xs text-tinta-soft">
          <Info size={13} /> {variant?.stock != null && variant.stock > 0 ? "Disponible" : "Disponibilidad a confirmar"}
        </p>
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <QtyInput value={qty} onChange={setQty} />
        <button type="button" onClick={onAdd} className="btn btn-primary flex-1">
          {added ? (
            <>
              <Check size={16} /> Agregado
            </>
          ) : (
            <>
              <ShoppingBag size={16} /> Agregar al carrito
            </>
          )}
        </button>
      </div>
      <a href={waLink(whatsapp, buildProductMessage(p.name, p.code, fullVariant, qty))} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp mt-3 w-full">
        <MessageCircle size={16} /> Consultar por WhatsApp
      </a>
      {added && (
        <p className="mt-3 text-center text-sm text-tinta-soft">
          <Link href="/carrito" className="font-semibold text-bordo underline">Ver carrito y enviar pedido →</Link>
        </p>
      )}
    </div>
  );
}

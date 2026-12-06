"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Trash2, MessageCircle, ShoppingBag, ArrowLeft } from "lucide-react";
import { useCart } from "./CartProvider";
import { QtyInput } from "../product/QtyInput";
import { ProductArt } from "../product/ProductArt";
import { useToast } from "../ui/Toaster";
import { buildOrderMessage, waLink } from "@/lib/whatsapp";
import { formatPrice } from "@/lib/format";
import { submitInquiry } from "@/app/actions";

export function CartView({ whatsapp }: { whatsapp: string }) {
  const { items, ready, setQty, remove, clear } = useCart();
  const toast = useToast();
  const [notes, setNotes] = useState("");
  const [name, setName] = useState("");
  const [business, setBusiness] = useState("");
  const [sending, setSending] = useState(false);

  if (!ready) {
    return (
      <div className="grid gap-8 lg:grid-cols-[1fr_24rem]">
        <div className="space-y-3">
          {[0, 1, 2].map((i) => (
            <div key={i} className="skeleton h-32 w-full" />
          ))}
        </div>
        <div className="skeleton h-80 w-full" />
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center border border-dashed border-linea bg-white px-6 py-20 text-center">
        <div className="grid size-20 place-items-center rounded-full bg-rosa-100 text-bordo">
          <ShoppingBag size={32} strokeWidth={1.2} />
        </div>
        <h2 className="mt-6 font-serif text-3xl text-bordo">Tu carrito está vacío</h2>
        <p className="mt-2 max-w-md text-tinta-soft">Explorá el catálogo, elegí productos y variantes, y agregalos para armar tu consulta.</p>
        <Link href="/catalogo" className="btn btn-primary mt-8">Explorar catálogo</Link>
      </div>
    );
  }

  const allPriced = items.every((i) => i.price !== null);
  const total = allPriced ? items.reduce((s, i) => s + (i.price ?? 0) * i.quantity, 0) : null;

  const send = async () => {
    setSending(true);
    const message = buildOrderMessage(items, notes, { name, business });
    // Abrimos la ventana antes del await para que el navegador no la bloquee
    // (sin "noopener" en features: con esa opción window.open siempre devuelve null)
    const win = window.open(waLink(whatsapp, message), "_blank");
    if (win) win.opener = null;
    try {
      await submitInquiry({
        type: "pedido",
        customer_name: name,
        business_name: business,
        message: notes,
        products: items.map((i) => ({ name: i.name, code: i.code, variant: { ...Object.fromEntries((i.fixedSpecs ?? []).map((s) => [s.label, s.value])), ...i.variant }, quantity: i.quantity })),
      });
    } catch {
      /* el registro es opcional: el pedido ya se abrió en WhatsApp */
    }
    if (!win) window.location.href = waLink(whatsapp, message);
    toast({ title: "Abrimos WhatsApp con tu pedido", body: "Revisá el mensaje y envialo." });
    setSending(false);
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_24rem] lg:gap-12">
      <div>
        <div className="hidden grid-cols-[1fr_8.5rem_6rem_2.5rem] gap-4 border-b border-linea pb-3 text-[0.62rem] font-bold tracking-[0.16em] text-tinta-soft uppercase md:grid">
          <span>Producto</span>
          <span>Cantidad</span>
          <span className="text-right">Precio</span>
          <span />
        </div>
        <ul className="divide-y divide-linea">
          <AnimatePresence initial={false}>
            {items.map((it) => (
              <motion.li key={it.key} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.3 }} className="overflow-hidden">
                <div className="grid grid-cols-[5rem_1fr] gap-4 py-5 md:grid-cols-[6rem_1fr_8.5rem_6rem_2.5rem] md:items-center">
                  <Link href={`/producto/${it.slug}`} className="relative block aspect-square overflow-hidden bg-white">
                    {it.image ? <Image src={it.image} alt="" fill sizes="96px" className="object-cover" /> : <ProductArt kind={it.art} seed={it.slug} swatch={it.swatch} palette={it.palette} className="size-full" />}
                  </Link>
                  <div className="min-w-0">
                    <p className="text-[0.6rem] font-bold tracking-[0.16em] text-ciruela uppercase">{it.category}</p>
                    <Link href={`/producto/${it.slug}`} className="mt-1 block font-serif text-xl leading-tight text-tinta hover:text-bordo">{it.name}</Link>
                    <p className="mt-1 text-xs text-tinta-soft">
                      {it.code && <>Código {it.code}</>}
                      {it.code && Object.keys(it.variant).length > 0 && " · "}
                      {Object.entries(it.variant).map(([k, v]) => `${k}: ${v}`).join(" · ")}
                    </p>
                    <div className="mt-3 flex items-center gap-3 md:hidden">
                      <QtyInput size="sm" value={it.quantity} onChange={(n) => setQty(it.key, n)} />
                      <span className="text-xs text-tinta-soft">{it.price !== null ? formatPrice(it.price * it.quantity) : "Precio a consultar"}</span>
                      <button type="button" onClick={() => remove(it.key)} aria-label={`Eliminar ${it.name}`} className="ml-auto grid size-9 place-items-center text-tinta-soft hover:text-bordo">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                  <div className="hidden md:block">
                    <QtyInput size="sm" value={it.quantity} onChange={(n) => setQty(it.key, n)} />
                  </div>
                  <div className="hidden text-right text-sm md:block">
                    {it.price !== null ? (
                      <>
                        <p className="font-semibold text-tinta">{formatPrice(it.price * it.quantity)}</p>
                        <p className="text-xs text-tinta-soft">{formatPrice(it.price)} c/u</p>
                      </>
                    ) : (
                      <p className="text-xs text-tinta-soft">Precio a consultar</p>
                    )}
                  </div>
                  <button type="button" onClick={() => remove(it.key)} aria-label={`Eliminar ${it.name}`} className="hidden size-10 place-items-center text-tinta-soft transition-colors hover:text-bordo md:grid">
                    <Trash2 size={17} />
                  </button>
                </div>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
        <div className="mt-4 flex items-center justify-between border-t border-linea pt-5">
          <Link href="/catalogo" className="inline-flex items-center gap-2 text-sm font-semibold text-bordo link-underline">
            <ArrowLeft size={15} /> Seguir explorando
          </Link>
          <button
            type="button"
            onClick={() => {
              if (confirm("¿Vaciar el carrito?")) clear();
            }}
            className="text-sm text-tinta-soft underline hover:text-bordo"
          >
            Vaciar carrito
          </button>
        </div>
      </div>

      <aside className="h-fit bg-white p-6 shadow-[var(--shadow-paper)] md:p-8 lg:sticky lg:top-28">
        <h2 className="font-serif text-2xl text-bordo">Resumen</h2>
        <dl className="mt-5 space-y-2 border-b border-linea pb-5 text-sm">
          <div className="flex justify-between"><dt className="text-tinta-soft">Productos distintos</dt><dd className="font-semibold">{items.length}</dd></div>
          <div className="flex justify-between"><dt className="text-tinta-soft">Unidades / packs</dt><dd className="font-semibold">{items.reduce((s, i) => s + i.quantity, 0)}</dd></div>
          <div className="flex justify-between"><dt className="text-tinta-soft">Total</dt><dd className="font-semibold">{total !== null ? formatPrice(total) : "Precio a consultar"}</dd></div>
        </dl>

        <div className="mt-5 space-y-4">
          <div>
            <label htmlFor="cart-name" className="label">Tu nombre <span className="normal-case tracking-normal">(opcional)</span></label>
            <input id="cart-name" className="field" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
          </div>
          <div>
            <label htmlFor="cart-biz" className="label">Comercio <span className="normal-case tracking-normal">(opcional)</span></label>
            <input id="cart-biz" className="field" value={business} onChange={(e) => setBusiness(e.target.value)} autoComplete="organization" />
          </div>
          <div>
            <label htmlFor="cart-notes" className="label">Observaciones</label>
            <textarea id="cart-notes" rows={4} className="field resize-none" value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Localidad, forma de entrega, combinaciones, etc." maxLength={1500} />
          </div>
        </div>

        <button type="button" onClick={send} disabled={sending} className="btn btn-whatsapp mt-6 w-full">
          <MessageCircle size={16} /> Enviar pedido por WhatsApp
        </button>
        <p className="mt-4 text-xs leading-relaxed text-tinta-soft">
          Se abrirá WhatsApp con el detalle de tu pedido listo para enviar. El envío de la consulta no implica una compra: te confirmamos precios, disponibilidad y condiciones.
        </p>
        {!whatsapp && (
          <p className="mt-3 border-l-2 border-ciruela bg-rosa-100 p-3 text-xs text-tinta">
            El número de WhatsApp todavía no está configurado: podrás elegir el contacto al abrir la aplicación.
          </p>
        )}
      </aside>
    </div>
  );
}

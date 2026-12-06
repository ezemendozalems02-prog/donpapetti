import type { Metadata } from "next";
import Link from "next/link";
import { Search, SlidersHorizontal, ShoppingBag, MessageCircle, BadgeCheck, Truck } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Cómo comprar",
  description: "Explorá el catálogo, elegí productos y variantes, agregalos al carrito y envianos tu pedido por WhatsApp.",
  alternates: { canonical: "/como-comprar" },
};

const STEPS = [
  { icon: Search, t: "Explorá el catálogo", d: "Recorré las 16 categorías o usá el buscador por nombre, código, color o medida." },
  { icon: SlidersHorizontal, t: "Elegí los productos y sus variantes", d: "En cada ficha seleccioná formato, gramaje, color y presentación." },
  { icon: ShoppingBag, t: "Agregalos al carrito", d: "Sumá todos los productos que necesites. El carrito se guarda aunque cierres la página." },
  { icon: MessageCircle, t: "Enviá tu pedido por WhatsApp", d: "Con un clic generamos un mensaje con el detalle completo de tu pedido." },
  { icon: BadgeCheck, t: "Te confirmamos precios y disponibilidad", d: "Nuestro equipo responde con precios, disponibilidad y condiciones comerciales." },
  { icon: Truck, t: "Coordiná el pago y la entrega", d: "Acordamos juntos la forma de pago y la entrega de tu pedido." },
];

export default function HowToBuyPage() {
  return (
    <>
      <PageHero eyebrow="Cómo comprar" title="Tu pedido, en seis pasos." text="Un proceso simple y personal: vos elegís, nosotros te asesoramos y confirmamos cada detalle." crumbs={[{ label: "Inicio", href: "/" }, { label: "Cómo comprar" }]} />
      <section className="bg-white py-16 md:py-24">
        <div className="container-dp">
          <ol className="grid gap-px bg-linea md:grid-cols-2 lg:grid-cols-3">
            {STEPS.map((s, i) => (
              <Reveal key={s.t} delay={(i % 3) * 0.08} className="group relative bg-white p-8 md:p-10">
                <li className="list-none">
                  <span className="font-serif text-6xl italic text-rosa transition-colors duration-500 group-hover:text-ciruela">{String(i + 1).padStart(2, "0")}</span>
                  <s.icon size={26} strokeWidth={1.2} className="absolute right-8 top-10 text-ciruela md:right-10" />
                  <h2 className="mt-6 font-serif text-2xl leading-tight text-tinta">{s.t}</h2>
                  <p className="mt-3 text-sm leading-relaxed text-tinta-soft">{s.d}</p>
                </li>
              </Reveal>
            ))}
          </ol>
          <Reveal className="mt-14 flex flex-col items-center gap-4 text-center">
            <p className="font-serif text-3xl text-bordo">¿Listo para empezar?</p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link href="/catalogo" className="btn btn-primary">Explorar catálogo</Link>
              <Link href="/preguntas-frecuentes" className="btn btn-outline">Preguntas frecuentes</Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

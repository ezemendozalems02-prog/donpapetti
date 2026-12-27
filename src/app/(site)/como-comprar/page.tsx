import { T } from "@/components/i18n/T";
import type { Metadata } from "next";
import Link from "next/link";
import { Search, Images, ListChecks, MessageCircle, BadgeCheck, Truck } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Cómo comprar",
  description: "Elegí una categoría, mirá todas sus opciones y envianos tu pedido por WhatsApp.",
  alternates: { canonical: "/como-comprar" },
};

const STEPS = [
  { icon: Search, t: "Explorá el catálogo", d: "Recorré las categorías: papeles de regalo, cartulinas, afiches, sobres, papeles texturizados y más." },
  { icon: Images, t: "Mirá todas las opciones", d: "Al entrar en cada categoría vas a ver en una sola imagen todos los modelos, colores y presentaciones." },
  { icon: ListChecks, t: "Anotá lo que necesitás", d: "Tomá nota de los códigos, colores y cantidades que te interesan." },
  { icon: MessageCircle, t: "Enviá tu pedido por WhatsApp", d: "Escribinos con el detalle de tu pedido desde el botón de WhatsApp de cada categoría." },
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
                  <h2 className="mt-6 font-serif text-2xl leading-tight text-tinta"><T>{s.t}</T></h2>
                  <p className="mt-3 text-sm leading-relaxed text-tinta-soft"><T>{s.d}</T></p>
                </li>
              </Reveal>
            ))}
          </ol>
          <Reveal className="mt-14 flex flex-col items-center gap-4 text-center">
            <p className="font-serif text-3xl text-bordo"><T>{"¿Listo para empezar?"}</T></p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link href="/catalogo" className="btn btn-primary"><T>{"Explorar catálogo"}</T></Link>
              <Link href="/preguntas-frecuentes" className="btn btn-outline"><T>{"Preguntas frecuentes"}</T></Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

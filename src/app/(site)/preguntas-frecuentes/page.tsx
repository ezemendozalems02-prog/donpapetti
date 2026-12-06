import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";

export const metadata: Metadata = {
  title: "Preguntas frecuentes",
  description: "Respuestas sobre cómo consultar, armar pedidos, precios, variantes y el carrito de Don Papetti.",
  alternates: { canonical: "/preguntas-frecuentes" },
};

const FAQ: { q: string; a: string }[] = [
  { q: "¿Cómo hago un pedido?", a: "Elegí los productos en el catálogo, seleccioná las variantes (formato, gramaje, color, presentación) y agregalos al carrito. Desde el carrito, el botón “Enviar pedido por WhatsApp” genera un mensaje con todo el detalle para que lo envíes." },
  { q: "¿Por qué no se muestran precios?", a: "Los precios se informan al responder cada consulta, para darte siempre valores vigentes y adecuados al volumen de tu pedido." },
  { q: "¿Enviar el pedido implica una compra?", a: "No. El mensaje es una consulta. Te respondemos con precios, disponibilidad y condiciones, y recién después se coordina la compra." },
  { q: "¿Se guarda mi carrito?", a: "Sí. El carrito se guarda en tu navegador: se mantiene al navegar y al recargar la página, en el mismo dispositivo." },
  { q: "¿Las imágenes muestran el diseño real?", a: "Cuando un producto todavía no tiene fotografía, mostramos una imagen ilustrativa identificada como tal. El diseño real puede confirmarse al consultar." },
  { q: "¿Venden por mayor?", a: "Sí, trabajamos con librerías, papelerías, regalerías, distribuidores, comercios, revendedores y profesionales gráficos. Podés solicitar una cotización desde la sección Mayoristas." },
  { q: "¿Cómo se coordinan el pago y la entrega?", a: "Una vez confirmado el pedido, acordamos con vos la forma de pago y la entrega." },
  { q: "¿Cómo encuentro un producto por código?", a: "Escribí el código en el buscador (por ejemplo “001” o “N10”) y te mostramos el producto correspondiente." },
];

export default function FaqPage() {
  const ld = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) };
  return (
    <>
      <PageHero eyebrow="Ayuda" title="Preguntas frecuentes" crumbs={[{ label: "Inicio", href: "/" }, { label: "Preguntas frecuentes" }]} />
      <section className="bg-white py-16 md:py-24">
        <div className="container-dp max-w-3xl">
          <div className="divide-y divide-linea border-y border-linea">
            {FAQ.map((f) => (
              <details key={f.q} className="group py-2">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-4 font-serif text-xl text-tinta marker:hidden md:text-2xl [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span className="grid size-8 shrink-0 place-items-center rounded-full border border-linea text-bordo transition-transform duration-300 group-open:rotate-45">+</span>
                </summary>
                <p className="pb-5 pr-12 leading-relaxed text-tinta-soft">{f.a}</p>
              </details>
            ))}
          </div>
          <p className="mt-10 text-center text-tinta-soft">¿No encontrás tu respuesta? <Link href="/contacto" className="font-semibold text-bordo underline">Escribinos</Link>.</p>
        </div>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </>
  );
}

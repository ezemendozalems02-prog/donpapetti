import { T } from "@/components/i18n/T";
import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";

export const metadata: Metadata = {
  title: "Preguntas frecuentes",
  description: "Respuestas sobre cómo consultar, armar pedidos, precios y venta mayorista en Don Armando.",
  alternates: { canonical: "/preguntas-frecuentes" },
};

const FAQ: { q: string; a: string }[] = [
  { q: "¿Cómo hago un pedido?", a: "Entrá en la categoría que te interesa: ahí vas a ver en una imagen todas las opciones (modelos, colores y presentaciones). Después escribinos por WhatsApp con lo que necesitás y las cantidades." },
  { q: "¿Por qué no se muestran precios?", a: "Los precios se informan al responder cada consulta, para darte siempre valores vigentes y adecuados al volumen de tu pedido." },
  { q: "¿Enviar el pedido implica una compra?", a: "No. El mensaje es una consulta. Te respondemos con precios, disponibilidad y condiciones, y recién después se coordina la compra." },
  { q: "¿Las imágenes muestran el diseño real?", a: "Sí, las imágenes de cada categoría muestran las opciones disponibles. Los colores pueden variar levemente según la pantalla; ante cualquier duda, consultanos." },
  { q: "¿Venden por mayor?", a: "Sí, trabajamos con librerías, papelerías, regalerías, distribuidores, comercios, revendedores y profesionales gráficos. Podés solicitar una cotización desde la sección Mayoristas." },
  { q: "¿Cómo se coordinan el pago y la entrega?", a: "Una vez confirmado el pedido, acordamos con vos la forma de pago y la entrega." },
  { q: "¿Cómo encuentro un producto por código?", a: "Cada opción figura con su código en la imagen de la categoría. Mencionalo en tu consulta por WhatsApp y te respondemos con precio y disponibilidad." },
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
                  <T>{f.q}</T>
                  <span className="grid size-8 shrink-0 place-items-center rounded-full border border-linea text-bordo transition-transform duration-300 group-open:rotate-45">+</span>
                </summary>
                <p className="pb-5 pr-12 leading-relaxed text-tinta-soft"><T>{f.a}</T></p>
              </details>
            ))}
          </div>
          <p className="mt-10 text-center text-tinta-soft"><T>{"¿No encontrás tu respuesta? "}</T><Link href="/contacto" className="font-semibold text-bordo underline"><T>{"Escribinos"}</T></Link>.</p>
        </div>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </>
  );
}

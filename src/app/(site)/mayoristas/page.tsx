import { T } from "@/components/i18n/T";
import type { Metadata } from "next";
import Link from "next/link";
import { BookOpen, Boxes, Headphones, FileText, MessageCircle, ArrowRight } from "lucide-react";
import { getSettings } from "@/lib/data";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { InquiryForm } from "@/components/forms/InquiryForm";
import { waLink } from "@/lib/whatsapp";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Ventas mayoristas",
  description: "Papelería y regalería mayorista para librerías, papelerías, regalerías, distribuidores y comercios. Solicitá tu cotización.",
  alternates: { canonical: "/mayoristas" },
};

export default async function WholesalePage() {
  const settings = await getSettings();
  return (
    <>
      <PageHero
        eyebrow="Distribución y ventas mayoristas"
        title={<><T>{"Tu negocio merece "}</T><em className="italic text-ciruela"><T>{"más posibilidades."}</T></em></>}
        text="Encontrá una amplia variedad de productos para abastecer tu comercio y desarrollar nuevas oportunidades de venta."
        crumbs={[{ label: "Inicio", href: "/" }, { label: "Mayoristas" }]}
      >
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a href="#cotizacion" className="btn btn-primary"><T>{"Solicitar cotización"}</T></a>
          <Link href="/catalogo" className="btn btn-outline"><T>{"Ver catálogo"}</T></Link>
        </div>
      </PageHero>

      <section className="bg-white py-16 md:py-24">
        <div className="container-dp">
          <Reveal className="max-w-2xl">
            <p className="eyebrow"><T>{"Para quiénes"}</T></p>
            <h2 className="mt-3 text-3xl text-bordo md:text-4xl"><T>{"Librerías, papelerías, regalerías, distribuidores, comercios, revendedores y profesionales gráficos."}</T></h2>
          </Reveal>
          <div className="mt-12 grid gap-px bg-linea sm:grid-cols-2 lg:grid-cols-5">
            {[
              { icon: BookOpen, t: "Acceso al catálogo", d: "Todas las categorías con sus modelos, colores y presentaciones.", href: "/catalogo" },
              { icon: Boxes, t: "Consultas por volumen", d: "Contanos qué cantidades necesitás y armamos una propuesta." },
              { icon: Headphones, t: "Atención comercial", d: "Un contacto directo para resolver tus dudas." },
              { icon: FileText, t: "Solicitud de cotización", d: "Completá el formulario y te respondemos.", href: "#cotizacion" },
              { icon: MessageCircle, t: "Contacto por WhatsApp", d: "Consultas y pedidos en un mensaje.", wa: true },
            ].map((f, i) => (
              <Reveal key={f.t} delay={i * 0.06} className="flex flex-col bg-white p-7">
                <f.icon size={28} strokeWidth={1.2} className="text-ciruela" />
                <h3 className="mt-5 font-serif text-xl text-tinta"><T>{f.t}</T></h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-tinta-soft"><T>{f.d}</T></p>
                {f.href && <Link href={f.href} className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.14em] text-bordo uppercase link-underline w-fit"><T>{"Ir "}</T><ArrowRight size={13} /></Link>}
                {f.wa && <a href={waLink(settings.whatsapp, "Hola Don Armando, quisiera hacer una consulta mayorista.")} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex w-fit items-center gap-1.5 text-xs font-bold tracking-[0.14em] text-bordo uppercase link-underline"><T>{"Escribir "}</T><ArrowRight size={13} /></a>}
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="cotizacion" className="paper-texture scroll-mt-28 py-16 md:py-24">
        <div className="container-dp grid gap-12 lg:grid-cols-[1fr_1.5fr]">
          <Reveal>
            <p className="eyebrow"><T>{"Consulta mayorista"}</T></p>
            <h2 className="mt-3 text-4xl leading-tight text-bordo md:text-5xl"><T>{"Solicitá tu cotización"}</T></h2>
            <p className="mt-5 text-tinta-soft"><T>{"Completá tus datos y contanos qué productos te interesan. Nuestro equipo comercial se va a comunicar con vos para confirmar precios, disponibilidad y condiciones."}</T></p>
            <div className="mt-8 border-l-2 border-bordo pl-5 text-sm text-tinta-soft"><T>{"¿Ya sabés qué necesitás? Mirá las opciones de cada categoría en el "}</T><Link href="/catalogo" className="font-semibold text-bordo underline"><T>{"catálogo"}</T></Link><T>{" y escribinos por WhatsApp."}</T></div>
          </Reveal>
          <Reveal delay={0.1} className="bg-white p-6 shadow-[var(--shadow-paper)] md:p-10">
            <InquiryForm kind="mayorista" whatsapp={settings.whatsapp} />
          </Reveal>
        </div>
      </section>
    </>
  );
}

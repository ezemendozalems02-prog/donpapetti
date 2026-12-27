import { T } from "@/components/i18n/T";
import type { Metadata } from "next";
import { Mail, MapPin, Phone, Clock, MessageCircle } from "lucide-react";
import { getSettings } from "@/lib/data";
import { PageHero } from "@/components/ui/PageHero";
import { InquiryForm } from "@/components/forms/InquiryForm";
import { SocialLinks } from "@/components/layout/SocialLinks";
import { waLink } from "@/lib/whatsapp";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Contacto",
  description: "Escribinos por WhatsApp o completá el formulario de contacto. Te respondemos a la brevedad.",
  alternates: { canonical: "/contacto" },
};

export default async function ContactPage() {
  const s = await getSettings();
  const rows = [
    s.phone && { icon: Phone, label: "Teléfono", value: s.phone, href: `tel:${s.phone.replace(/[^\d+]/g, "")}` },
    s.email && { icon: Mail, label: "Email", value: s.email, href: `mailto:${s.email}` },
    s.address && { icon: MapPin, label: "Dirección", value: s.address },
    s.hours && { icon: Clock, label: "Horarios", value: s.hours },
  ].filter(Boolean) as { icon: typeof Phone; label: string; value: string; href?: string }[];

  return (
    <>
      <PageHero eyebrow="Contacto" title="Hablemos." text="Estamos para ayudarte a encontrar los productos ideales para tu comercio." crumbs={[{ label: "Inicio", href: "/" }, { label: "Contacto" }]} />
      <section className="bg-white py-16 md:py-24">
        <div className="container-dp grid gap-12 lg:grid-cols-[1fr_1.5fr]">
          <div>
            <div className="bg-bordo p-8 text-crema md:p-10">
              <p className="eyebrow !text-rosa"><T>{"La forma más rápida"}</T></p>
              <p className="mt-3 font-serif text-3xl leading-tight"><T>{"Escribinos por WhatsApp"}</T></p>
              <p className="mt-3 text-sm text-crema/80"><T>{"Consultas, pedidos y cotizaciones en un mensaje."}</T></p>
              <a href={waLink(s.whatsapp, "Hola Don Armando, quisiera hacer una consulta.")} target="_blank" rel="noopener noreferrer" className="btn btn-light mt-7">
                <MessageCircle size={16} /> {s.whatsapp ? `+${s.whatsapp}` : <T>{"Abrir WhatsApp"}</T>}
              </a>
            </div>
            {rows.length > 0 && (
              <ul className="mt-8 divide-y divide-linea border-y border-linea">
                {rows.map((r) => (
                  <li key={r.label} className="flex items-start gap-4 py-5">
                    <r.icon size={20} strokeWidth={1.4} className="mt-0.5 shrink-0 text-ciruela" />
                    <div>
                      <p className="text-[0.62rem] font-bold tracking-[0.16em] text-tinta-soft uppercase"><T>{r.label}</T></p>
                      {r.href ? <a href={r.href} className="mt-1 block break-all text-tinta hover:text-bordo">{r.value}</a> : <p className="mt-1 whitespace-pre-line text-tinta">{r.value}</p>}
                    </div>
                  </li>
                ))}
              </ul>
            )}
            <SocialLinks settings={s} dark className="mt-8" />
          </div>
          <div className="paper-texture p-6 md:p-10">
            <h2 className="font-serif text-3xl text-bordo"><T>{"Formulario de contacto"}</T></h2>
            <p className="mt-2 mb-8 text-sm text-tinta-soft"><T>{"Dejanos tu mensaje y te respondemos a la brevedad."}</T></p>
            <InquiryForm kind="contacto" whatsapp={s.whatsapp} />
          </div>
        </div>
      </section>
    </>
  );
}

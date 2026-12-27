import { T } from "@/components/i18n/T";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Gift, Mail, Palette, Sparkles, Store, BookOpen, Printer, Truck, Users } from "lucide-react";
import { getCategories, getSettings } from "@/lib/data";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { ProductArt } from "@/components/product/ProductArt";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Nuestra empresa",
  description: "Don Armando acerca soluciones de papelería, regalería y productos especiales a comercios, profesionales y distribuidores.",
  alternates: { canonical: "/nosotros" },
};

export default async function AboutPage() {
  const [settings, categories] = await Promise.all([getSettings(), getCategories()]);
  return (
    <>
      <PageHero
        tone="bordo"
        eyebrow="Nuestra empresa"
        title={<><T>{"Más que productos, "}</T><em className="italic text-rosa"><T>{"creamos posibilidades."}</T></em></>}
        text="En Don Armando trabajamos para acercar soluciones de papelería, regalería y productos especiales a comercios y profesionales que valoran la calidad, la variedad y los detalles."
        crumbs={[{ label: "Inicio", href: "/" }, { label: "Nosotros" }]}
      />

      {/* Quiénes somos */}
      <section className="bg-white py-20 md:py-28">
        <div className="container-dp grid items-center gap-14 lg:grid-cols-2">
          <Reveal className="relative">
            <div className="absolute -inset-4 -rotate-2 bg-rosa-100" aria-hidden />
            <div className="relative aspect-[4/5] overflow-hidden bg-crema-200">
              <Image src={settings.about_image || "/images/resmas-cartulina.jpg"} alt="Resmas de cartulinas de colores" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="eyebrow"><T>{"Quiénes somos"}</T></p>
            <h2 className="mt-4 text-4xl leading-tight text-bordo md:text-5xl"><T>{"Una comercializadora dedicada al universo del papel."}</T></h2>
            <div className="prose-dp mt-6 text-[1.05rem] text-tinta-soft">
              <p><T>{"Don Armando reúne en un mismo catálogo papeles de regalo, sobres, cartulinas, papel afiche, papeles texturizados, metalizados y etiquetas. Nuestro trabajo es acercar esa variedad a quienes la necesitan para vender, presentar y crear."}</T></p>
              <p><T>{"Comercializamos y distribuimos productos para librerías, papelerías, regalerías, distribuidores y profesionales gráficos, con una atención cercana y un proceso de pedido simple."}</T></p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Galería */}
      <section className="bg-white pb-20 md:pb-28">
        <div className="container-dp grid gap-3 sm:grid-cols-3 md:gap-4">
          {[
            { src: "/images/cartulinas-colores.jpg", alt: "Cartulinas de colores", t: "Cartulinas" },
            { src: "/images/hojas-de-colores.jpg", alt: "Papel afiche de colores", t: "Afiches" },
            { src: "/images/papel-crepe.jpg", alt: "Papeles de colores", t: "Papeles" },
          ].map((p, i) => (
            <Reveal key={p.src} delay={i * 0.08} className="group relative aspect-[4/3] overflow-hidden bg-crema-200">
              <Image src={p.src} alt={p.alt} fill sizes="(min-width:640px) 33vw, 100vw" className="object-cover transition-transform duration-[1200ms] group-hover:scale-105" />
              <span className="absolute bottom-0 left-0 bg-white/90 px-4 py-2 font-serif text-lg text-bordo"><T>{p.t}</T></span>
            </Reveal>
          ))}
        </div>
        <p className="container-dp mt-4 text-[0.68rem] text-tinta-soft/70"><T>{"Fotos: “Colorful Construction Paper” (Image Catalog, CC0), “colored paper” (Dean Hochman, CC BY 2.0), “118/365: Cardstock” (Genevieve719, CC BY 2.0) y “crepe paper” (frankieleon, CC BY 2.0), vía Flickr."}</T></p>
      </section>

      {/* Nuestra propuesta */}
      <section className="paper-texture py-20 md:py-28">
        <div className="container-dp">
          <Reveal className="max-w-2xl">
            <p className="eyebrow"><T>{"Nuestra propuesta"}</T></p>
            <h2 className="mt-4 text-4xl text-bordo md:text-5xl"><T>{"Variedad, criterio y atención en cada consulta."}</T></h2>
          </Reveal>
          <div className="mt-14 grid gap-px bg-linea md:grid-cols-3">
            {[
              { icon: Palette, t: "Variedad con criterio", d: "Una selección amplia de diseños, colores, formatos y gramajes, organizada para encontrar rápido lo que tu comercio necesita." },
              { icon: Sparkles, t: "El valor del detalle", d: "Creemos que una buena presentación hace la diferencia. Por eso cuidamos cada línea y cada diseño del catálogo." },
              { icon: Users, t: "Atención personalizada", d: "Respondemos cada consulta de forma directa, con información clara sobre productos, precios y disponibilidad." },
            ].map((f, i) => (
              <Reveal key={f.t} delay={i * 0.08} className="bg-crema p-8 md:p-10">
                <f.icon size={30} strokeWidth={1.2} className="text-ciruela" />
                <h3 className="mt-6 font-serif text-2xl text-tinta"><T>{f.t}</T></h3>
                <p className="mt-3 text-sm leading-relaxed text-tinta-soft"><T>{f.d}</T></p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Qué ofrecemos */}
      <section className="bg-white py-20 md:py-28">
        <div className="container-dp">
          <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="eyebrow"><T>{"Qué ofrecemos"}</T></p>
              <h2 className="mt-4 text-4xl text-bordo md:text-5xl">{categories.length}<T>{" familias comerciales"}</T></h2>
            </div>
            <Link href="/catalogo" className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.16em] text-bordo uppercase link-underline"><T>{"Ver catálogo "}</T><ArrowRight size={14} /></Link>
          </Reveal>
          <ul className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
            {categories.map((c, i) => (
              <Reveal key={c.slug} delay={(i % 8) * 0.04}>
                <Link href={`/catalogo/${c.slug}`} className="group block">
                  <ProductArt kind={c.art} seed={c.slug} swatch={null} palette={[c.accent, "#F8F4EE", "#D9B7BE"]} className="aspect-square transition-transform duration-700 group-hover:-translate-y-1" />
                  <p className="mt-2 text-sm leading-tight text-tinta group-hover:text-bordo"><T>{c.name}</T></p>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* A quiénes acompañamos */}
      <section className="bg-bordo py-20 text-crema md:py-28">
        <div className="container-dp">
          <Reveal className="max-w-2xl">
            <p className="eyebrow !text-rosa"><T>{"A quiénes acompañamos"}</T></p>
            <h2 className="mt-4 text-4xl md:text-5xl"><T>{"Para cada tipo de negocio."}</T></h2>
          </Reveal>
          <div className="mt-14 grid grid-cols-2 gap-px bg-crema/15 md:grid-cols-3 lg:grid-cols-6">
            {[
              { icon: BookOpen, t: "Librerías" },
              { icon: Mail, t: "Papelerías" },
              { icon: Gift, t: "Regalerías" },
              { icon: Truck, t: "Distribuidores" },
              { icon: Store, t: "Comercios y revendedores" },
              { icon: Printer, t: "Profesionales gráficos" },
            ].map((x, i) => (
              <Reveal key={x.t} delay={i * 0.05} className="bg-bordo p-6 md:p-8">
                <x.icon size={26} strokeWidth={1.2} className="text-rosa" />
                <p className="mt-5 font-serif text-xl leading-tight"><T>{x.t}</T></p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Compromiso */}
      <section className="paper-texture py-20 md:py-28">
        <div className="container-dp grid gap-12 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <p className="eyebrow"><T>{"Nuestro compromiso comercial"}</T></p>
            <h2 className="mt-4 text-4xl leading-tight text-bordo md:text-5xl"><T>{"Información clara y una relación de confianza."}</T></h2>
          </Reveal>
          <Reveal delay={0.1}>
            <ul className="prose-dp text-[1.05rem] text-tinta">
              <li><T>{"Responder cada consulta con información concreta sobre productos, presentaciones y disponibilidad."}</T></li>
              <li><T>{"Confirmar precios y condiciones antes de cada pedido, sin sorpresas."}</T></li>
              <li><T>{"Mantener el catálogo actualizado para que encuentres siempre la información vigente."}</T></li>
              <li><T>{"Acompañar a cada comercio en la elección de las opciones más adecuadas para su público."}</T></li>
            </ul>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/mayoristas" className="btn btn-primary"><T>{"Ventas mayoristas"}</T></Link>
              <Link href="/contacto" className="btn btn-outline"><T>{"Contacto"}</T></Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

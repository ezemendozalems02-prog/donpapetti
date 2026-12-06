import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Layers, Handshake, Store, MessageCircle } from "lucide-react";
import { getCatalogIndex, getCategories, getSettings } from "@/lib/data";
import { HeroArt } from "@/components/home/HeroArt";
import { CategoryTile } from "@/components/catalog/CategoryTile";
import { ProductCard } from "@/components/product/ProductCard";
import { Reveal } from "@/components/ui/Reveal";
import { BowMark } from "@/components/layout/Logo";
import { waLink } from "@/lib/whatsapp";

export const revalidate = 300;

const HOME_CATEGORIES = ["papel-regalo", "sobres-blancos", "cartulina-lisa", "papel-afiche", "preimpresos", "kraft", "metalizados", "etiquetas"];
const HOME_COPY: Record<string, { name: string; text: string }> = {
  "papel-regalo": { name: "Papeles de regalo", text: "Más de 100 diseños para todo el año y para Navidad." },
  "sobres-blancos": { name: "Sobres", text: "Blancos, multicolor, bolsa, estampados y NAT." },
  "cartulina-lisa": { name: "Cartulinas", text: "Lisas, bicolor y bifaz, en una carta de colores amplia." },
  "papel-afiche": { name: "Papel afiche", text: "32 colores en 70 x 100 cm, pack x25." },
  preimpresos: { name: "Papeles especiales", text: "Tramas y texturados para invitaciones y diplomas." },
  kraft: { name: "Papeles kraft", text: "Sobres, papel y tarjetas de tono natural." },
  metalizados: { name: "Metalizados", text: "Papeles, opalinas y sobres en 19 colores." },
  etiquetas: { name: "Etiquetas autoadhesivas", text: "Hojas A4 para inkjet y láser." },
};

export default async function HomePage() {
  const [settings, categories, index] = await Promise.all([getSettings(), getCategories(), getCatalogIndex()]);
  const featured = index.filter((p) => p.featured).slice(0, 8);
  const homeCats = HOME_CATEGORIES.map((s) => categories.find((c) => c.slug === s)).filter(Boolean) as typeof categories;
  const title = settings.hero_title;

  return (
    <>
      {/* 1 — Hero */}
      <section className="paper-texture relative overflow-hidden">
        <div className="container-dp grid items-center gap-10 pb-16 pt-10 md:pb-24 md:pt-16 lg:grid-cols-[1.05fr_1fr] lg:gap-6">
          <div className="relative z-10 animate-fade-up">
            <p className="eyebrow flex items-center gap-3">
              <span className="h-px w-10 bg-ciruela" /> Papelería · Regalería · Papeles especiales
            </p>
            <h1 className="mt-6 text-[3.3rem] leading-[0.95] text-bordo sm:text-[4.5rem] lg:text-[5.6rem] xl:text-[6.4rem]">
              {title.includes("detalle") ? (
                <>
                  {title.split("detalle")[0]}
                  <em className="font-serif italic text-ciruela">detalle</em>
                  {title.split("detalle")[1]}
                </>
              ) : (
                title
              )}
            </h1>
            <p className="mt-7 max-w-lg text-lg leading-relaxed text-tinta-soft">{settings.hero_subtitle}</p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Link href="/catalogo" className="btn btn-primary">
                Explorar catálogo <ArrowRight size={15} />
              </Link>
              <Link href="/nosotros" className="btn btn-outline">
                Conocé Don Papetti
              </Link>
            </div>
            <dl className="mt-14 grid max-w-md grid-cols-3 gap-6 border-t border-linea pt-6">
              <div><dt className="text-[0.62rem] font-bold tracking-[0.16em] text-tinta-soft uppercase">Familias</dt><dd className="mt-1 font-serif text-3xl text-bordo">16</dd></div>
              <div><dt className="text-[0.62rem] font-bold tracking-[0.16em] text-tinta-soft uppercase">Productos</dt><dd className="mt-1 font-serif text-3xl text-bordo">{index.length}+</dd></div>
              <div><dt className="text-[0.62rem] font-bold tracking-[0.16em] text-tinta-soft uppercase">Pedidos</dt><dd className="mt-1 font-serif text-3xl text-bordo">WhatsApp</dd></div>
            </dl>
          </div>
          <div className="relative">
            <div className="absolute -inset-6 -z-0 rotate-2 bg-rosa-100" aria-hidden />
            <div className="relative aspect-square overflow-hidden bg-crema-200 shadow-[var(--shadow-lift)]">
              {settings.hero_image ? (
                <Image src={settings.hero_image} alt="Papelería y regalería Don Papetti" fill priority sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
              ) : (
                <HeroArt />
              )}
            </div>
            <div className="absolute -bottom-5 -left-3 hidden bg-white px-5 py-4 shadow-[var(--shadow-paper)] md:block">
              <p className="font-serif text-lg italic text-bordo">“Cada detalle cuenta.”</p>
            </div>
          </div>
        </div>
      </section>

      {/* 2 — Categorías destacadas */}
      <section className="bg-white py-20 md:py-28">
        <div className="container-dp">
          <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="eyebrow">Nuestras líneas</p>
              <h2 className="mt-3 max-w-xl text-4xl leading-tight text-bordo md:text-5xl">Un universo de papeles, sobres y detalles.</h2>
            </div>
            <Link href="/catalogo" className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.16em] text-bordo uppercase link-underline">
              Ver las 16 categorías <ArrowRight size={14} />
            </Link>
          </Reveal>
          <div className="mt-12 grid gap-px bg-linea sm:grid-cols-2 lg:grid-cols-4">
            {homeCats.map((c, i) => (
              <Reveal key={c.slug} delay={(i % 4) * 0.08} className="bg-white">
                <CategoryTile c={{ ...c, name: HOME_COPY[c.slug]?.name ?? c.name, tagline: HOME_COPY[c.slug]?.text ?? c.tagline }} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3 — Presentación institucional */}
      <section className="paper-texture relative overflow-hidden py-20 md:py-32">
        <div className="container-dp grid items-center gap-14 lg:grid-cols-2">
          <Reveal className="relative order-2 lg:order-1">
            <div className="grid grid-cols-6 grid-rows-6 gap-3 md:gap-4">
              <div className="col-span-4 row-span-4 bg-bordo p-8 text-crema">
                <BowMark className="h-10 w-14 text-rosa" />
                <p className="mt-10 font-serif text-3xl leading-tight md:text-4xl">Papel, color y textura para cada ocasión.</p>
              </div>
              <div className="col-span-2 row-span-3 dots-pattern bg-rosa text-crema" />
              <div className="col-span-2 row-span-3 bg-salvia" />
              <div className="col-span-3 row-span-2 lines-pattern bg-crema-200 text-ciruela/25" />
              <div className="col-span-3 row-span-2 flex items-center justify-center bg-white font-serif text-xl italic text-ciruela">desde el papel</div>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="order-1 lg:order-2">
            <p className="eyebrow">Don Papetti</p>
            <h2 className="mt-4 text-4xl leading-[1.05] text-bordo md:text-6xl">Todo lo que imaginás, empieza con el papel.</h2>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-tinta-soft">{settings.company_intro}</p>
            <Link href="/nosotros" className="btn btn-primary mt-10">
              Conocé nuestra historia <ArrowRight size={15} />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* 4 — Productos destacados */}
      {featured.length > 0 && (
        <section className="bg-crema-200/60 py-20 md:py-28">
          <div className="container-dp">
            <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="eyebrow">Selección</p>
                <h2 className="mt-3 text-4xl text-bordo md:text-5xl">Productos destacados</h2>
              </div>
              <Link href="/catalogo?destacados=1" className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.16em] text-bordo uppercase link-underline">
                Ver todos los destacados <ArrowRight size={14} />
              </Link>
            </Reveal>
            <div className="mt-12 grid grid-cols-2 gap-3 md:gap-5 lg:grid-cols-4">
              {featured.map((p, i) => (
                <Reveal key={p.id} delay={(i % 4) * 0.06}>
                  <ProductCard p={p} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 5 — Banner institucional */}
      <section className="relative overflow-hidden bg-bordo text-crema">
        <div className="lines-pattern pointer-events-none absolute inset-0 text-crema/[0.05]" aria-hidden />
        <div className="pointer-events-none absolute -right-20 top-1/2 hidden size-[34rem] -translate-y-1/2 rounded-full border border-crema/15 lg:block" aria-hidden />
        <div className="pointer-events-none absolute -right-4 top-1/2 hidden size-[24rem] -translate-y-1/2 rounded-full border border-crema/10 lg:block" aria-hidden />
        <div className="container-dp relative grid gap-10 py-20 md:py-28 lg:grid-cols-[1.4fr_1fr] lg:items-center">
          <Reveal>
            <p className="eyebrow !text-rosa">Catálogo</p>
            <h2 className="mt-4 text-4xl leading-[1.05] md:text-6xl">
              Un mundo de posibilidades <em className="italic text-rosa">en cada hoja.</em>
            </h2>
            <p className="mt-6 max-w-lg text-lg text-crema/80">Explorá nuestra variedad de productos y encontrá todo lo que necesitás para tu negocio.</p>
          </Reveal>
          <Reveal delay={0.1} className="lg:justify-self-end">
            <Link href="/catalogo" className="btn btn-light">
              Explorar catálogo <ArrowRight size={15} />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* 6 — Ventajas */}
      <section className="bg-white py-20 md:py-28">
        <div className="container-dp">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">Por qué Don Papetti</p>
            <h2 className="mt-3 text-4xl text-bordo md:text-5xl">Pensado para tu comercio</h2>
          </Reveal>
          <div className="mt-14 grid gap-px bg-linea sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: Layers, t: "Gran variedad de productos", d: "16 familias comerciales: papeles de regalo, sobres, cartulinas, papeles especiales, metalizados y etiquetas." },
              { icon: Handshake, t: "Atención personalizada", d: "Te ayudamos a encontrar las opciones que mejor se adaptan a tu negocio y a tus clientes." },
              { icon: Store, t: "Soluciones para comercios y distribuidores", d: "Librerías, papelerías, regalerías, imprentas y revendedores encuentran todo en un solo lugar." },
              { icon: MessageCircle, t: "Consultas y pedidos por WhatsApp", d: "Armá tu pedido en el carrito y envialo en un mensaje. Te respondemos con precios y disponibilidad." },
            ].map((f, i) => (
              <Reveal key={f.t} delay={i * 0.08} className="bg-white p-8 md:p-10">
                <f.icon size={30} strokeWidth={1.2} className="text-ciruela" />
                <h3 className="mt-6 font-serif text-2xl leading-tight text-tinta">{f.t}</h3>
                <p className="mt-3 text-sm leading-relaxed text-tinta-soft">{f.d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7 — CTA final */}
      <section className="paper-texture py-20 md:py-28">
        <div className="container-dp">
          <Reveal className="relative mx-auto max-w-4xl overflow-hidden border border-linea bg-white px-6 py-14 text-center md:px-16 md:py-20">
            <div className="dots-pattern pointer-events-none absolute -left-10 -top-10 size-40 rounded-full text-rosa/50" aria-hidden />
            <div className="dots-pattern pointer-events-none absolute -bottom-10 -right-10 size-40 rounded-full text-salvia/60" aria-hidden />
            <BowMark className="relative mx-auto h-9 w-12 text-ciruela" />
            <h2 className="relative mt-6 text-4xl text-bordo md:text-5xl">¿Buscás productos para tu negocio?</h2>
            <p className="relative mx-auto mt-4 max-w-xl text-lg text-tinta-soft">Estamos para ayudarte a encontrar las opciones ideales para tu comercio.</p>
            <a href={waLink(settings.whatsapp, "Hola Don Papetti, quisiera consultar por productos para mi negocio.")} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp relative mt-10">
              <MessageCircle size={16} /> Contactar por WhatsApp
            </a>
          </Reveal>
        </div>
      </section>
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, MessageCircle, ImageIcon, Maximize2 } from "lucide-react";
import { getCategories, getCategory, getFamilies, getProductsByCategory, getSettings } from "@/lib/data";
import { familyFromRoute, FAMILY_ROUTES } from "@/lib/catalog/families";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { CategoryTile } from "@/components/catalog/CategoryTile";
import { PageHero } from "@/components/ui/PageHero";
import { isDark } from "@/lib/catalog/colors";
import { waLink } from "@/lib/whatsapp";

export const revalidate = 300;

export async function generateStaticParams() {
  const cats = await getCategories();
  return [...cats.map((c) => ({ slug: c.slug })), ...Object.values(FAMILY_ROUTES).filter((r) => !cats.some((c) => c.slug === r)).map((slug) => ({ slug }))];
}

export async function generateMetadata({ params }: PageProps<"/catalogo/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const cat = await getCategory(slug);
  if (cat) {
    return {
      title: `${cat.name} — mayorista`,
      description: cat.description.slice(0, 158),
      alternates: { canonical: `/catalogo/${cat.slug}` },
      openGraph: { title: `${cat.name} | Don Armando`, description: cat.description.slice(0, 158) },
    };
  }
  const fam = familyFromRoute(slug);
  const f = getFamilies().find((x) => x.slug === fam);
  if (!f) return {};
  return { title: `${f.name} — mayorista`, description: `${f.name}: ${f.description} Catálogo mayorista de Don Armando.`, alternates: { canonical: `/catalogo/${slug}` } };
}

export default async function CategoryPage({ params }: PageProps<"/catalogo/[slug]">) {
  const { slug } = await params;
  const cat = await getCategory(slug);
  if (!cat) return <FamilyPage route={slug} />;

  const [products, categories, settings] = await Promise.all([getProductsByCategory(slug), getCategories(), getSettings()]);
  const swatches = products.filter((p) => p.swatch && (p.art === "sheet" || p.art === "envelope" || p.art === "card-duo"));
  const siblings = categories.filter((c) => c.family === cat.family && c.slug !== cat.slug);
  const consult = waLink(settings.whatsapp, `Hola Don Armando, quisiera consultar por ${cat.name}.`);

  return (
    <>
      <section className="paper-texture relative overflow-hidden">
        <div className="container-dp py-12 md:py-16">
          <Breadcrumbs items={[{ label: "Inicio", href: "/" }, { label: "Catálogo", href: "/catalogo" }, { label: cat.name }]} />
          <div className="mt-8 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="eyebrow">Categoría {String(cat.number).padStart(2, "0")}</p>
              <h1 className="mt-3 text-[2.8rem] leading-[1] text-bordo md:text-[4.4rem]">{cat.name}</h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-tinta-soft md:text-lg">{cat.description}</p>
            </div>
            <a href={consult} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp shrink-0">
              <MessageCircle size={16} /> Consultar por WhatsApp
            </a>
          </div>
        </div>
      </section>

      <section className="bg-white py-12 md:py-16">
        <div className="container-dp">
          {cat.options_image ? (
            <figure>
              <a href={cat.options_image} target="_blank" rel="noopener noreferrer" className="group relative block overflow-hidden border border-linea bg-crema-200/40">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={cat.options_image} alt={`Todas las opciones de ${cat.name}`} className="mx-auto h-auto w-full" />
                <span className="absolute right-3 top-3 inline-flex items-center gap-1.5 bg-white/90 px-3 py-1.5 text-[0.7rem] font-bold tracking-[0.12em] text-bordo uppercase opacity-0 shadow transition-opacity group-hover:opacity-100">
                  <Maximize2 size={13} /> Ver en grande
                </span>
              </a>
              <figcaption className="mt-3 text-center text-xs text-tinta-soft">Tocá la imagen para verla en tamaño completo. Los colores pueden variar levemente según la pantalla.</figcaption>
            </figure>
          ) : swatches.length >= 8 ? (
            <div>
              <div className="flex items-baseline justify-between gap-4">
                <h2 className="font-serif text-2xl text-bordo">Carta de colores</h2>
                <p className="hidden text-xs text-tinta-soft sm:block">Referencia visual aproximada. El tono real puede variar.</p>
              </div>
              <ul className="mt-6 grid grid-cols-4 gap-2 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-12">
                {swatches.map((p) => (
                  <li key={p.id} title={p.name}>
                    <span
                      className="block aspect-[4/5] ring-1 ring-black/5"
                      style={{ background: /oro|plata/i.test(p.name) ? `linear-gradient(135deg, ${p.swatch}, #fff 55%, ${p.swatch})` : p.swatch! }}
                    >
                      {p.code && <span className={`block p-1.5 text-[0.6rem] font-bold ${isDark(p.swatch!) ? "text-white/80" : "text-tinta/60"}`}>{p.code}</span>}
                    </span>
                    <span className="mt-1.5 block truncate text-[0.7rem] text-tinta-soft">{p.name.replace(/^(Papel afiche|Cartulina lisa|Sobre multicolor|Cartulina bifaz \w+)\s/, "")}</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-4 border border-dashed border-linea bg-crema-200/40 px-6 py-20 text-center">
              <ImageIcon size={34} strokeWidth={1.2} className="text-ciruela" />
              <p className="font-serif text-2xl text-bordo">Muy pronto vas a ver acá todas las opciones.</p>
              <p className="max-w-md text-sm text-tinta-soft">Mientras tanto, escribinos y te enviamos los modelos, colores y presentaciones disponibles.</p>
              <a href={consult} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp mt-2">
                <MessageCircle size={16} /> Pedir opciones por WhatsApp
              </a>
            </div>
          )}
        </div>
      </section>

      {siblings.length > 0 && (
        <section className="bg-crema-200/50 py-16 md:py-20">
          <div className="container-dp">
            <div className="flex items-end justify-between gap-4">
              <h2 className="text-3xl text-bordo md:text-4xl">También en {getFamilies().find((f) => f.slug === cat.family)?.name.toLowerCase()}</h2>
              <Link href="/catalogo" className="hidden items-center gap-2 text-xs font-bold tracking-[0.16em] text-bordo uppercase link-underline sm:inline-flex">
                Todo el catálogo <ArrowRight size={14} />
              </Link>
            </div>
            <div className="mt-8 grid gap-px bg-linea sm:grid-cols-2 lg:grid-cols-4">
              {siblings.slice(0, 4).map((c) => (
                <div key={c.slug} className="bg-white"><CategoryTile c={c} /></div>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}

async function FamilyPage({ route }: { route: string }) {
  const fam = familyFromRoute(route);
  const family = getFamilies().find((f) => f.slug === fam);
  if (!family) notFound();
  const categories = await getCategories();
  const cats = categories.filter((c) => c.family === family.slug);
  return (
    <>
      <PageHero
        eyebrow={`${cats.length} categorías`}
        title={family.name}
        text={family.description}
        crumbs={[{ label: "Inicio", href: "/" }, { label: "Catálogo", href: "/catalogo" }, { label: family.name }]}
      />
      <section className="bg-white py-12 md:py-16">
        <div className="container-dp grid gap-px bg-linea sm:grid-cols-2 lg:grid-cols-4">
          {cats.map((c) => (
            <div key={c.slug} className="bg-white"><CategoryTile c={c} /></div>
          ))}
        </div>
      </section>
    </>
  );
}

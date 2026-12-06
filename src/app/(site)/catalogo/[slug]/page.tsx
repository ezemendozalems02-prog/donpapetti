import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowRight } from "lucide-react";
import { getCatalogIndex, getCategories, getCategory, getFamilies, getProductsByCategory } from "@/lib/data";
import { familyFromRoute, FAMILY_ROUTES } from "@/lib/catalog/families";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { CatalogBrowser } from "@/components/catalog/CatalogBrowser";
import { CatalogSkeleton } from "@/components/catalog/CatalogSkeleton";
import { CategoryTile } from "@/components/catalog/CategoryTile";
import { PageHero } from "@/components/ui/PageHero";
import { ProductArt } from "@/components/product/ProductArt";
import { isDark } from "@/lib/catalog/colors";
import type { Product } from "@/lib/types";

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
      openGraph: { title: `${cat.name} | Don Papetti`, description: cat.description.slice(0, 158) },
    };
  }
  const fam = familyFromRoute(slug);
  const f = getFamilies().find((x) => x.slug === fam);
  if (!f) return {};
  return { title: `${f.name} — mayorista`, description: `${f.name}: ${f.description} Catálogo mayorista de Don Papetti.`, alternates: { canonical: `/catalogo/${slug}` } };
}

/** Especificaciones compartidas por todos los productos de la categoría. */
function sharedSpecs(products: Product[]) {
  if (!products.length) return [];
  const [first, ...rest] = products;
  return first.specifications.filter((s) => rest.every((p) => p.specifications.some((x) => x.label === s.label && x.value === s.value)));
}

export default async function CategoryPage({ params }: PageProps<"/catalogo/[slug]">) {
  const { slug } = await params;
  const cat = await getCategory(slug);
  if (!cat) return <FamilyPage route={slug} />;

  const [products, index, categories] = await Promise.all([getProductsByCategory(slug), getCatalogIndex(), getCategories()]);
  const cards = index.filter((p) => p.category_slug === slug);
  const shared = sharedSpecs(products.filter((p) => !p.slug.startsWith("cartulina-bicolor")));
  const swatches = products.filter((p) => p.swatch && (p.art === "sheet" || p.art === "envelope" || p.art === "card-duo"));
  const showChart = swatches.length >= 8;
  const siblings = categories.filter((c) => c.family === cat.family && c.slug !== cat.slug);

  const itemList = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: cat.name,
    numberOfItems: cards.length,
    itemListElement: cards.slice(0, 50).map((p, i) => ({ "@type": "ListItem", position: i + 1, url: `/producto/${p.slug}`, name: p.name })),
  };

  return (
    <>
      <section className="paper-texture relative overflow-hidden">
        <div className="container-dp grid gap-10 py-12 md:py-16 lg:grid-cols-[1.3fr_1fr] lg:items-center">
          <div>
            <Breadcrumbs items={[{ label: "Inicio", href: "/" }, { label: "Catálogo", href: "/catalogo" }, { label: cat.name }]} />
            <p className="eyebrow mt-8">Categoría {String(cat.number).padStart(2, "0")} · {cards.length} productos</p>
            <h1 className="mt-3 text-[2.8rem] leading-[1] text-bordo md:text-[4.4rem]">{cat.name}</h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-tinta-soft md:text-lg">{cat.description}</p>
            {shared.length > 0 && (
              <dl className="mt-8 grid max-w-2xl grid-cols-2 gap-x-8 gap-y-4 border-t border-linea pt-6 sm:grid-cols-3">
                {shared.slice(0, 6).map((s) => (
                  <div key={s.label}>
                    <dt className="text-[0.62rem] font-bold tracking-[0.16em] text-tinta-soft uppercase">{s.label}</dt>
                    <dd className="mt-1 text-sm font-semibold text-tinta">{s.value}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
          <div className="relative hidden lg:block">
            <div className="absolute -inset-4 rotate-2 bg-rosa-100" aria-hidden />
            {cat.image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={cat.image} alt={cat.name} className="relative aspect-[4/3] w-full object-cover" />
            ) : (
              <ProductArt kind={cat.art} seed={`${cat.slug}-hero`} swatch={products[0]?.swatch} palette={products[0]?.palette} className="relative aspect-[4/3] w-full" label />
            )}
          </div>
        </div>
      </section>

      {showChart && (
        <section className="border-y border-linea bg-white py-10">
          <div className="container-dp">
            <div className="flex items-baseline justify-between gap-4">
              <h2 className="font-serif text-2xl text-bordo">Carta de colores</h2>
              <p className="hidden text-xs text-tinta-soft sm:block">Referencia visual aproximada. El tono real puede variar.</p>
            </div>
            <ul className="mt-6 grid grid-cols-4 gap-2 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-12">
              {swatches.map((p) => (
                <li key={p.id}>
                  <Link href={`/producto/${p.slug}`} className="group block" title={p.name}>
                    <span
                      className="block aspect-[4/5] ring-1 ring-black/5 transition-transform duration-500 group-hover:-translate-y-1 group-hover:shadow-[var(--shadow-paper)]"
                      style={{ background: /oro|plata/i.test(p.name) ? `linear-gradient(135deg, ${p.swatch}, #fff 55%, ${p.swatch})` : p.swatch! }}
                    >
                      {p.code && <span className={`block p-1.5 text-[0.6rem] font-bold ${isDark(p.swatch!) ? "text-white/80" : "text-tinta/60"}`}>{p.code}</span>}
                    </span>
                    <span className="mt-1.5 block truncate text-[0.7rem] text-tinta-soft group-hover:text-bordo">{p.name.replace(/^(Papel afiche|Cartulina lisa|Sobre multicolor|Cartulina bifaz \w+)\s/, "")}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="bg-crema-200/50 py-12 md:py-16">
        <div className="container-dp">
          <Suspense fallback={<CatalogSkeleton />}>
            <CatalogBrowser products={cards} hideCategory />
          </Suspense>
        </div>
      </section>

      {siblings.length > 0 && (
        <section className="bg-white py-16 md:py-20">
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemList) }} />
    </>
  );
}

async function FamilyPage({ route }: { route: string }) {
  const fam = familyFromRoute(route);
  const family = getFamilies().find((f) => f.slug === fam);
  if (!family) notFound();
  const [categories, index] = await Promise.all([getCategories(), getCatalogIndex()]);
  const cats = categories.filter((c) => c.family === family.slug);
  const cards = index.filter((p) => p.family === family.slug);
  const counts = new Map<string, number>();
  cards.forEach((p) => counts.set(p.category_slug, (counts.get(p.category_slug) ?? 0) + 1));
  return (
    <>
      <PageHero
        eyebrow={`${cats.length} categorías · ${cards.length} productos`}
        title={family.name}
        text={family.description}
        crumbs={[{ label: "Inicio", href: "/" }, { label: "Catálogo", href: "/catalogo" }, { label: family.name }]}
      />
      <section className="bg-white py-12">
        <div className="container-dp grid gap-px bg-linea sm:grid-cols-2 lg:grid-cols-4">
          {cats.map((c) => (
            <div key={c.slug} className="bg-white"><CategoryTile c={c} count={counts.get(c.slug)} /></div>
          ))}
        </div>
      </section>
      <section className="bg-crema-200/50 py-12 md:py-16">
        <div className="container-dp">
          <Suspense fallback={<CatalogSkeleton />}>
            <CatalogBrowser products={cards} hideCategory={cats.length < 2} />
          </Suspense>
        </div>
      </section>
    </>
  );
}

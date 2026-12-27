import { T } from "@/components/i18n/T";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getCategories, getFamilies } from "@/lib/data";
import { PageHero } from "@/components/ui/PageHero";
import { CategoryTile } from "@/components/catalog/CategoryTile";
import { Reveal } from "@/components/ui/Reveal";
import { FAMILY_ROUTES } from "@/lib/catalog/families";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Catálogo de papeles mayoristas",
  description:
    "Catálogo de Don Armando: papeles de regalo, sobres, cartulinas, papel afiche, papeles texturizados, kraft, metalizados y etiquetas. Elegí una categoría y mirá todas sus opciones.",
  alternates: { canonical: "/catalogo" },
};

export default async function CatalogPage() {
  const categories = await getCategories();
  const families = getFamilies()
    .map((f) => ({ ...f, cats: categories.filter((c) => c.family === f.slug) }))
    .filter((f) => f.cats.length);

  return (
    <>
      <PageHero
        eyebrow={`${categories.length} categorías`}
        title="Nuestro catálogo"
        text="Elegí una categoría para ver todas sus opciones: modelos, colores y presentaciones."
        crumbs={[{ label: "Inicio", href: "/" }, { label: "Catálogo" }]}
      />
      {families.map((f, i) => (
        <section key={f.slug} className={i % 2 ? "bg-crema-200/50 py-14 md:py-20" : "bg-white py-14 md:py-20"}>
          <div className="container-dp">
            <Reveal className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="eyebrow">{f.cats.length} <T>{f.cats.length === 1 ? "categoría" : "categorías"}</T></p>
                <h2 className="mt-3 text-3xl text-bordo md:text-4xl"><T>{f.name}</T></h2>
                <p className="mt-2 text-tinta-soft"><T>{f.description}</T></p>
              </div>
              {f.cats.length > 1 && (
                <Link href={`/catalogo/${FAMILY_ROUTES[f.slug]}`} className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.16em] text-bordo uppercase link-underline"><T v={{ x: f.name.toLowerCase() }}>{"Ver {x}"}</T> <ArrowRight size={14} />
                </Link>
              )}
            </Reveal>
            <div className="mt-8 grid gap-px bg-linea sm:grid-cols-2 lg:grid-cols-4">
              {f.cats.map((c, j) => (
                <Reveal key={c.slug} delay={(j % 4) * 0.06} className="bg-white">
                  <CategoryTile c={c} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      ))}
    </>
  );
}

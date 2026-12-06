import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { getCatalogIndex, getCategories, getFamilies } from "@/lib/data";
import { PageHero } from "@/components/ui/PageHero";
import { CatalogBrowser } from "@/components/catalog/CatalogBrowser";
import { CatalogSkeleton } from "@/components/catalog/CatalogSkeleton";
import { FAMILY_ROUTES } from "@/lib/catalog/families";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Catálogo de papelería y regalería",
  description:
    "Catálogo completo de Don Papetti: papeles de regalo, sobres, cartulinas, papel afiche, preimpresos, kraft, metalizados y etiquetas. Filtrá por formato, gramaje, color y presentación.",
  alternates: { canonical: "/catalogo" },
};

export default async function CatalogPage() {
  const [index, categories] = await Promise.all([getCatalogIndex(), getCategories()]);
  const families = getFamilies();
  const counts = new Map<string, number>();
  index.forEach((p) => counts.set(p.category_slug, (counts.get(p.category_slug) ?? 0) + 1));

  return (
    <>
      <PageHero
        eyebrow={`${categories.length} categorías · ${index.length} productos`}
        title="Nuestro catálogo"
        text="Descubrí todas nuestras líneas de papelería, regalería y productos especiales."
        crumbs={[{ label: "Inicio", href: "/" }, { label: "Catálogo" }]}
      >
        <div className="mt-10 grid gap-x-10 gap-y-6 border-t border-linea pt-8 sm:grid-cols-2 lg:grid-cols-5">
          {families.map((f) => (
            <div key={f.slug}>
              <Link href={`/catalogo/${FAMILY_ROUTES[f.slug]}`} className="eyebrow link-underline">{f.name}</Link>
              <ul className="mt-3 space-y-1.5">
                {categories
                  .filter((c) => c.family === f.slug)
                  .map((c) => (
                    <li key={c.slug}>
                      <Link href={`/catalogo/${c.slug}`} className="group flex items-baseline justify-between gap-2 text-sm text-tinta hover:text-bordo">
                        <span className="link-underline">{c.name}</span>
                        <span className="text-xs text-tinta-soft">{counts.get(c.slug) ?? 0}</span>
                      </Link>
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </div>
      </PageHero>
      <section className="bg-crema-200/50 py-12 md:py-16">
        <div className="container-dp">
          <Suspense fallback={<CatalogSkeleton />}>
            <CatalogBrowser products={index} />
          </Suspense>
        </div>
      </section>
    </>
  );
}

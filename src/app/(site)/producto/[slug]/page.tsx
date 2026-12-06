import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { getCatalogIndex, getCategories, getCategory, getProduct, getProducts, getRelatedProducts, getSettings, toCard } from "@/lib/data";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ProductGallery } from "@/components/product/ProductGallery";
import { ProductPurchase } from "@/components/product/ProductPurchase";
import { ProductCard } from "@/components/product/ProductCard";
import { Reveal } from "@/components/ui/Reveal";
import { fixedSpecs } from "@/lib/product-utils";
import { isDark } from "@/lib/catalog/colors";

export const revalidate = 300;

export async function generateStaticParams() {
  const products = await getProducts();
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/producto/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = await getProduct(slug);
  if (!p) return { title: "Producto no encontrado" };
  const title = p.code ? `${p.name} (${p.code})` : p.name;
  return {
    title,
    description: p.short_description.slice(0, 158),
    alternates: { canonical: `/producto/${p.slug}` },
    openGraph: { title: `${title} | Don Papetti`, description: p.short_description, type: "website", ...(p.image ? { images: [p.image] } : {}) },
  };
}

export default async function ProductPage({ params }: PageProps<"/producto/[slug]">) {
  const { slug } = await params;
  const p = await getProduct(slug);
  if (!p) notFound();
  const [cat, settings, related, all, categories] = await Promise.all([getCategory(p.category_slug), getSettings(), getRelatedProducts(p, 4), getProducts(), getCategories()]);
  const index = await getCatalogIndex();
  const siblings = p.group ? all.filter((x) => x.group === p.group) : [];
  const presentations = p.options.find((o) => o.name === "Presentación")?.values ?? p.specifications.filter((s) => s.label.startsWith("Presentaci")).map((s) => s.value);
  const relatedCards = related.map((r) => index.find((c) => c.id === r.id) ?? toCard(r, categories));

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.name,
    description: p.description,
    sku: p.code ?? undefined,
    category: cat?.name,
    brand: { "@type": "Brand", name: "Don Papetti" },
    ...(p.image ? { image: [p.image, ...p.gallery] } : {}),
    additionalProperty: p.specifications.map((s) => ({ "@type": "PropertyValue", name: s.label, value: s.value })),
  };

  return (
    <>
      <section className="paper-texture">
        <div className="container-dp py-8 md:py-12">
          <Breadcrumbs
            items={[
              { label: "Inicio", href: "/" },
              { label: "Catálogo", href: "/catalogo" },
              ...(cat ? [{ label: cat.name, href: `/catalogo/${cat.slug}` }] : []),
              { label: p.name },
            ]}
          />
          <div className="mt-8 grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <ProductGallery name={p.name} slug={p.slug} images={[p.image, ...p.gallery].filter(Boolean) as string[]} art={p.art} swatch={p.swatch ?? null} palette={p.palette ?? []} />
            </div>

            <div>
              <div className="flex flex-wrap items-center gap-3">
                {cat && (
                  <Link href={`/catalogo/${cat.slug}`} className="eyebrow link-underline">
                    {cat.name}
                  </Link>
                )}
                {p.code && <span className="border border-bordo/30 px-2 py-0.5 text-[0.66rem] font-bold tracking-[0.14em] text-bordo uppercase">Código {p.code}</span>}
              </div>
              <h1 className="mt-4 text-[2.4rem] leading-[1.02] text-bordo md:text-[3.4rem]">{p.name}</h1>
              <p className="mt-5 text-lg leading-relaxed text-tinta-soft">{p.short_description}</p>

              {siblings.length > 1 && (
                <div className="mt-7">
                  <p className="label">{siblings.every((s) => s.swatch) ? "Otros colores de la línea" : "Otros modelos de la línea"} <span className="normal-case tracking-normal text-tinta-soft">({siblings.length})</span></p>
                  <ul className="flex flex-wrap gap-2">
                    {siblings.map((s) => {
                      const on = s.id === p.id;
                      return (
                        <li key={s.id}>
                          {s.swatch ? (
                            <Link
                              href={`/producto/${s.slug}`}
                              title={s.name}
                              aria-label={s.name}
                              aria-current={on ? "page" : undefined}
                              className={`grid size-8 place-items-center rounded-full transition-transform ${on ? "ring-2 ring-bordo ring-offset-2 ring-offset-crema" : "ring-1 ring-black/10 hover:scale-110"}`}
                              style={{ background: /oro|plata/i.test(s.name) ? `linear-gradient(135deg, ${s.swatch}, #fff 55%, ${s.swatch})` : s.swatch }}
                            >
                              {on && <Check size={13} className={isDark(s.swatch) ? "text-white" : "text-tinta"} />}
                            </Link>
                          ) : (
                            <Link href={`/producto/${s.slug}`} aria-current={on ? "page" : undefined} className={`block border px-3 py-1.5 text-xs transition-colors ${on ? "border-bordo bg-bordo text-crema" : "border-linea bg-white text-tinta hover:border-bordo"}`}>
                              {s.code ?? s.name.replace(/^(Preimpreso (trama|texturado)|Sobres? (blanco|bolsa estampados grupo)|Resma color)\s/i, "")}
                            </Link>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}

              <div className="mt-8">
                <ProductPurchase
                  whatsapp={settings.whatsapp}
                  product={{
                    id: p.id,
                    slug: p.slug,
                    name: p.name,
                    code: p.code,
                    category: cat?.name ?? "",
                    options: p.options,
                    rules: p.rules,
                    variants: p.variants,
                    fixed: fixedSpecs(p),
                    image: p.image ?? null,
                    art: p.art,
                    swatch: p.swatch ?? null,
                    palette: p.palette ?? [],
                  }}
                />
              </div>

              <dl className="mt-10 divide-y divide-linea border-y border-linea">
                {p.specifications.map((s) => (
                  <div key={s.label} className="grid grid-cols-[9rem_1fr] gap-4 py-3 text-sm">
                    <dt className="font-semibold text-tinta-soft">{s.label}</dt>
                    <dd className="text-tinta">{s.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 md:py-24">
        <div className="container-dp grid gap-14 lg:grid-cols-[1.3fr_1fr]">
          <Reveal>
            <p className="eyebrow">Descripción</p>
            <h2 className="mt-3 text-3xl text-bordo md:text-4xl">Sobre este producto</h2>
            <div className="prose-dp mt-6 max-w-2xl text-[1.02rem] text-tinta">
              <p>{p.description}</p>
            </div>
            {p.highlights.length > 0 && (
              <>
                <h3 className="mt-10 font-serif text-2xl text-bordo">Características principales</h3>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                  {p.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-3 bg-crema p-4 text-sm text-tinta">
                      <Check size={16} className="mt-0.5 shrink-0 text-ciruela" /> {h}
                    </li>
                  ))}
                </ul>
              </>
            )}
          </Reveal>
          <Reveal delay={0.1} className="space-y-10">
            {p.uses.length > 0 && (
              <div className="border-t-2 border-bordo pt-6">
                <h3 className="font-serif text-2xl text-bordo">Usos recomendados</h3>
                <ul className="prose-dp mt-4 text-sm text-tinta">
                  {p.uses.map((u) => (
                    <li key={u}>{u}</li>
                  ))}
                </ul>
              </div>
            )}
            {presentations.length > 0 && (
              <div className="border-t-2 border-salvia pt-6">
                <h3 className="font-serif text-2xl text-bordo">Presentaciones disponibles</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {presentations.map((x) => (
                    <li key={x} className="border border-linea px-3 py-2 text-sm text-tinta">{x}</li>
                  ))}
                </ul>
              </div>
            )}
            <div className="bg-crema p-6 text-sm leading-relaxed text-tinta-soft">
              Los precios, la disponibilidad y las condiciones comerciales se confirman al responder tu consulta. Agregá el producto al carrito y envianos tu pedido por WhatsApp.
            </div>
          </Reveal>
        </div>
      </section>

      {relatedCards.length > 0 && (
        <section className="bg-crema-200/60 py-16 md:py-24">
          <div className="container-dp">
            <h2 className="text-3xl text-bordo md:text-4xl">Productos relacionados</h2>
            <div className="mt-10 grid grid-cols-2 gap-3 md:gap-5 lg:grid-cols-4">
              {relatedCards.map((r) => (
                <ProductCard key={r.id} p={r} />
              ))}
            </div>
          </div>
        </section>
      )}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}

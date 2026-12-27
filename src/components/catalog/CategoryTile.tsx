import { T } from "@/components/i18n/T";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import type { Category } from "@/lib/types";
import { ProductArt } from "../product/ProductArt";

const PALETTES: Record<string, string[]> = {
  "papel-regalo-navidad": ["#C8232C", "#F8F4EE", "#1E5631"],
  "papel-regalo": ["#773B59", "#F8F4EE", "#D9B7BE"],
  preimpresos: ["#A7AD99", "#F8F4EE", "#FFFFFF"],
  kraft: ["#B98B5E"],
  "resmitas-notas": ["#EE9BB7", "#F6D23B", "#8CC8EC"],
  "papel-afiche": ["#20449A"],
  "cartulina-lisa": ["#D9B7BE"],
  "cartulina-bifaz": ["#773B59"],
  "papel-forrar": ["#22B2AE", "#FFFFFF", "#F08A24"],
  "sobres-bolsa": ["#E3C98F"],
  "sobres-bolsa-estampados": ["#642C42", "#F8F4EE", "#D9B7BE"],
  "sobres-multicolor": ["#A7AD99"],
  "sobres-nat": ["#D9C6A3"],
  "sobres-blancos": ["#FBFAF7"],
  metalizados: ["#C9A54C"],
  etiquetas: ["#FFFFFF"],
};

export function CategoryTile({ c, count, size = "md" }: { c: Category; count?: number; size?: "md" | "lg" }) {
  const pal = PALETTES[c.slug] ?? [c.accent];
  const single = pal.length === 1;
  return (
    <Link href={`/catalogo/${c.slug}`} className="group relative flex h-full flex-col overflow-hidden bg-white">
      <div className={`relative overflow-hidden ${size === "lg" ? "aspect-[4/5] md:aspect-auto md:flex-1" : "aspect-[4/3]"}`}>
        {c.image ? (
          <Image src={c.image} alt={c.name} fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover transition-transform duration-[1200ms] ease-[var(--ease-paper)] group-hover:scale-105" />
        ) : (
          <ProductArt kind={c.art} seed={c.slug} swatch={single ? pal[0] : null} palette={pal} className="h-full w-full transition-transform duration-[1200ms] ease-[var(--ease-paper)] group-hover:scale-105" />
        )}
        <span className="absolute left-4 top-4 font-serif text-sm italic text-tinta/70">N.º {String(c.number).padStart(2, "0")}</span>
      </div>
      <div className="relative flex items-end justify-between gap-4 border-t border-linea p-5">
        <div>
          <h3 className="font-serif text-[1.45rem] leading-tight text-tinta transition-colors group-hover:text-bordo"><T>{c.name}</T></h3>
          <p className="mt-1 text-[0.8rem] text-tinta-soft"><T>{c.tagline}</T>{typeof count === "number" ? ` · ${count} productos` : ""}</p>
        </div>
        <span className="grid size-10 shrink-0 place-items-center rounded-full border border-linea text-bordo transition-all duration-500 group-hover:border-bordo group-hover:bg-bordo group-hover:text-crema">
          <ArrowRight size={16} className="transition-transform duration-500 group-hover:-rotate-45" />
        </span>
      </div>
    </Link>
  );
}

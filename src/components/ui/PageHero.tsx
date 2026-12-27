import { T } from "@/components/i18n/T";
import type { ReactNode } from "react";
import { Breadcrumbs, type Crumb } from "./Breadcrumbs";

export function PageHero({ eyebrow, title, text, crumbs, children, tone = "crema" }: { eyebrow?: string; title: ReactNode; text?: ReactNode; crumbs?: Crumb[]; children?: ReactNode; tone?: "crema" | "bordo" }) {
  const dark = tone === "bordo";
  return (
    <section className={`relative overflow-hidden ${dark ? "bg-bordo text-crema" : "paper-texture"}`}>
      <div className={`pointer-events-none absolute -right-24 -top-24 size-[26rem] rounded-full ${dark ? "text-crema/10" : "text-ciruela/10"} dots-pattern`} aria-hidden />
      <div className="container-dp relative py-12 md:py-20">
        {crumbs && <Breadcrumbs items={crumbs} light={dark} />}
        {eyebrow && <p className={`eyebrow mt-8 ${dark ? "!text-rosa" : ""}`}><T>{eyebrow}</T></p>}
        <h1 className={`mt-3 max-w-3xl text-[2.6rem] leading-[1.02] md:text-[4.2rem] ${dark ? "text-crema" : "text-bordo"}`}><T>{title}</T></h1>
        {text && <div className={`mt-5 max-w-2xl text-base leading-relaxed md:text-lg ${dark ? "text-crema/85" : "text-tinta-soft"}`}><T>{text}</T></div>}
        {children}
      </div>
    </section>
  );
}

import type { ReactNode } from "react";
import { PageHero } from "./PageHero";

export function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <>
      <PageHero eyebrow="Información legal" title={title} crumbs={[{ label: "Inicio", href: "/" }, { label: title }]} />
      <section className="bg-white py-16 md:py-20">
        <div className="container-dp max-w-3xl">
          <div className="prose-dp text-tinta">{children}</div>
        </div>
      </section>
    </>
  );
}

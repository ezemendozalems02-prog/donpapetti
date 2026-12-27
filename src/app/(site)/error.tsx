"use client";

import { T } from "@/components/i18n/T";
import Link from "next/link";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <section className="paper-texture">
      <div className="container-dp flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
        <h1 className="text-4xl text-bordo md:text-5xl"><T>{"Algo no salió como esperábamos."}</T></h1>
        <p className="mt-4 max-w-md text-tinta-soft"><T>{"Ocurrió un error al cargar esta página. Probá nuevamente en unos segundos."}</T></p>
        <div className="mt-8 flex gap-3">
          <button type="button" onClick={reset} className="btn btn-primary"><T>{"Reintentar"}</T></button>
          <Link href="/" className="btn btn-outline"><T>{"Ir al inicio"}</T></Link>
        </div>
      </div>
    </section>
  );
}

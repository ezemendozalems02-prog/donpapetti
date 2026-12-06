"use client";

import Link from "next/link";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <section className="paper-texture">
      <div className="container-dp flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
        <h1 className="text-4xl text-bordo md:text-5xl">Algo no salió como esperábamos.</h1>
        <p className="mt-4 max-w-md text-tinta-soft">Ocurrió un error al cargar esta página. Probá nuevamente en unos segundos.</p>
        <div className="mt-8 flex gap-3">
          <button type="button" onClick={reset} className="btn btn-primary">Reintentar</button>
          <Link href="/" className="btn btn-outline">Ir al inicio</Link>
        </div>
      </div>
    </section>
  );
}

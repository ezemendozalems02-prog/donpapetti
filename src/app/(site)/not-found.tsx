import Link from "next/link";
import { BowMark } from "@/components/layout/Logo";

export default function NotFound() {
  return (
    <section className="paper-texture">
      <div className="container-dp flex min-h-[70vh] flex-col items-center justify-center py-20 text-center">
        <BowMark className="h-12 w-16 text-ciruela" />
        <p className="mt-8 font-serif text-[7rem] leading-none text-rosa md:text-[10rem]">404</p>
        <h1 className="mt-2 text-4xl text-bordo md:text-5xl">Esta página se nos traspapeló.</h1>
        <p className="mt-4 max-w-md text-tinta-soft">No encontramos lo que buscabas. Puede que el enlace haya cambiado o que el producto ya no esté disponible.</p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Link href="/catalogo" className="btn btn-primary">Explorar catálogo</Link>
          <Link href="/" className="btn btn-outline">Volver al inicio</Link>
        </div>
      </div>
    </section>
  );
}

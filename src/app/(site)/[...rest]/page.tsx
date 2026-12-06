import { notFound } from "next/navigation";

/** Captura rutas inexistentes para mostrar el 404 con el header y footer del sitio. */
export default function CatchAll() {
  notFound();
}

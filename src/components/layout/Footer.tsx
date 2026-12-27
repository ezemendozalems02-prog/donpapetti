import { T } from "@/components/i18n/T";
import Link from "next/link";
import { Mail, MapPin, Phone, Clock, MessageCircle } from "lucide-react";
import type { Category, SiteSettings } from "@/lib/types";
import { Logo } from "./Logo";
import { SocialLinks } from "./SocialLinks";
import { waLink } from "@/lib/whatsapp";

export function Footer({ settings, categories }: { settings: SiteSettings; categories: Category[] }) {
  const s = settings;
  const year = new Date().getFullYear();
  return (
    <footer className="relative mt-auto overflow-hidden bg-bordo-900 text-crema/85">
      <div className="dots-pattern pointer-events-none absolute inset-0 text-crema/[0.04]" aria-hidden />
      <div className="container-dp relative grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.3fr_1.2fr] lg:py-20">
        <div>
          <Logo light logoUrl={s.logo_url} />
          <p className="mt-6 max-w-xs text-sm leading-relaxed text-crema/70"><T>{s.footer_text}</T></p>
          <p className="mt-6 font-serif text-xl italic text-rosa"><T>{"“El arte de cada detalle.”"}</T></p>
          <SocialLinks settings={s} className="mt-6" />
        </div>

        <nav aria-label="Navegación del pie">
          <p className="eyebrow !text-rosa"><T>{"Navegación"}</T></p>
          <ul className="mt-5 space-y-2.5 text-sm">
            {[
              ["/", "Inicio"],
              ["/nosotros", "Nuestra empresa"],
              ["/catalogo", "Catálogo"],
              ["/mayoristas", "Mayoristas"],
              ["/como-comprar", "Cómo comprar"],
              ["/preguntas-frecuentes", "Preguntas frecuentes"],
              ["/contacto", "Contacto"],
            ].map(([href, label]) => (
              <li key={href}>
                <Link href={href} className="link-underline hover:text-crema"><T>{label}</T></Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Categorías">
          <p className="eyebrow !text-rosa"><T>{"Categorías"}</T></p>
          <ul className="mt-5 grid grid-cols-1 gap-x-6 gap-y-2.5 text-sm sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            {categories.map((c) => (
              <li key={c.slug}>
                <Link href={`/catalogo/${c.slug}`} className="link-underline hover:text-crema"><T>{c.name}</T></Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="eyebrow !text-rosa"><T>{"Contacto"}</T></p>
          <ul className="mt-5 space-y-3.5 text-sm">
            <li>
              <a href={waLink(s.whatsapp, "Hola Don Armando, quisiera hacer una consulta.")} target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 hover:text-crema">
                <MessageCircle size={16} className="mt-0.5 shrink-0 text-rosa" /> WhatsApp{s.whatsapp ? ` +${s.whatsapp}` : ""}
              </a>
            </li>
            {s.phone && (
              <li><a href={`tel:${s.phone.replace(/[^\d+]/g, "")}`} className="flex items-start gap-3 hover:text-crema"><Phone size={16} className="mt-0.5 shrink-0 text-rosa" /> {s.phone}</a></li>
            )}
            {s.email && (
              <li><a href={`mailto:${s.email}`} className="flex items-start gap-3 break-all hover:text-crema"><Mail size={16} className="mt-0.5 shrink-0 text-rosa" /> {s.email}</a></li>
            )}
            {s.address && (
              <li className="flex items-start gap-3"><MapPin size={16} className="mt-0.5 shrink-0 text-rosa" /> <span className="whitespace-pre-line">{s.address}</span></li>
            )}
            {s.hours && (
              <li className="flex items-start gap-3"><Clock size={16} className="mt-0.5 shrink-0 text-rosa" /> <span className="whitespace-pre-line">{s.hours}</span></li>
            )}
          </ul>
          <Link href="/contacto" className="btn btn-ghost-light btn-sm mt-7"><T>{"Escribinos"}</T></Link>
        </div>
      </div>
      <div className="relative border-t border-crema/10">
        <div className="container-dp flex flex-col gap-3 py-6 text-xs text-crema/60 md:flex-row md:items-center md:justify-between">
          <p>© {year}{" "}<T>{"Don Armando. Todos los derechos reservados."}</T></p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            <li><Link href="/terminos-y-condiciones" className="link-underline hover:text-crema"><T>{"Términos y condiciones"}</T></Link></li>
            <li><Link href="/politicas-comerciales" className="link-underline hover:text-crema"><T>{"Políticas comerciales"}</T></Link></li>
            <li><Link href="/politica-de-privacidad" className="link-underline hover:text-crema"><T>{"Política de privacidad"}</T></Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}

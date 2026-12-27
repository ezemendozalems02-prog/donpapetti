"use client";

import { LanguageSwitcher } from "@/components/i18n/LanguageSwitcher";
import { T } from "@/components/i18n/T";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, Menu, X, ArrowRight, MessageCircle } from "lucide-react";
import { Logo } from "./Logo";
import type { Category, Family } from "@/lib/types";
import { waLink } from "@/lib/whatsapp";
import { FAMILY_ROUTES } from "@/lib/catalog/families";

type Props = {
  families: Family[];
  categories: Category[];
  topbar: string;
  logoUrl?: string;
  whatsapp: string;
};

const NAV = [
  { href: "/", label: "Inicio" },
  { href: "/nosotros", label: "Nosotros" },
  { href: "/catalogo", label: "Catálogo", mega: true },
  { href: "/mayoristas", label: "Mayoristas" },
  { href: "/como-comprar", label: "Cómo comprar" },
  { href: "/contacto", label: "Contacto" },
];

export function Header({ families, categories, topbar, logoUrl, whatsapp }: Props) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mega, setMega] = useState(false);
  const [mobile, setMobile] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Cerrar menús al navegar
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setMega(false);
    setMobile(false);
  }

  useEffect(() => {
    document.body.style.overflow = mobile ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobile]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMega(false);
        setMobile(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const openMega = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setMega(true);
  };
  const scheduleClose = () => {
    closeTimer.current = setTimeout(() => setMega(false), 160);
  };

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const byFamily = families.map((f) => ({ ...f, cats: categories.filter((c) => c.family === f.slug) })).filter((f) => f.cats.length);

  return (
    <>
      <div className="bg-bordo text-crema">
        <div className="container-dp flex h-9 items-center justify-center gap-6 text-[0.68rem] font-medium tracking-[0.16em] uppercase md:justify-between">
          <p className="truncate"><T>{topbar}</T></p>
          <div className="hidden items-center gap-6 md:flex">
            <Link href="/mayoristas" className="link-underline"><T>{"Ventas mayoristas"}</T></Link>
            <Link href="/como-comprar" className="link-underline"><T>{"Cómo comprar"}</T></Link>
          </div>
        </div>
      </div>

      <header className={`sticky top-0 z-50 border-b transition-[background-color,box-shadow,border-color] duration-500 ${scrolled ? "border-linea bg-white/95 shadow-[0_10px_30px_-24px_rgba(69,65,63,0.5)] backdrop-blur-md" : "border-transparent bg-crema"}`}>
        <div className="container-dp flex h-[4.5rem] items-center gap-1.5 sm:gap-6 md:h-20">
          <Link href="/" aria-label="Don Armando — Inicio" className="shrink-0">
            <Logo logoUrl={logoUrl} />
          </Link>

          <nav aria-label="Principal" className="ml-auto hidden lg:block">
            <ul className="flex items-center gap-1">
              {NAV.map((n) =>
                n.mega ? (
                  <li key={n.href} onMouseEnter={openMega} onMouseLeave={scheduleClose} className="relative">
                    <div className="flex items-center">
                      <Link href={n.href} className={`px-3 py-2 text-[0.78rem] font-semibold tracking-[0.1em] uppercase transition-colors hover:text-bordo ${isActive(n.href) ? "text-bordo" : "text-tinta"}`}>
                        <T>{n.label}</T>
                      </Link>
                      <button type="button" aria-expanded={mega} aria-controls="mega-menu" aria-label="Abrir menú de catálogo" onClick={() => setMega((m) => !m)} className="-ml-2 p-1 text-tinta hover:text-bordo">
                        <ChevronDown size={14} className={`transition-transform duration-300 ${mega ? "rotate-180" : ""}`} />
                      </button>
                    </div>
                  </li>
                ) : (
                  <li key={n.href}>
                    <Link href={n.href} className={`relative px-3 py-2 text-[0.78rem] font-semibold tracking-[0.1em] uppercase transition-colors hover:text-bordo ${isActive(n.href) ? "text-bordo" : "text-tinta"}`}>
                      <T>{n.label}</T>
                      {isActive(n.href) && <span className="absolute inset-x-3 -bottom-0.5 h-px bg-bordo" />}
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </nav>

          <div className="ml-auto flex items-center sm:gap-1 lg:ml-4">
            <LanguageSwitcher />
            <a href={waLink(whatsapp, "Hola Don Armando, quisiera hacer una consulta.")} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp btn-sm hidden sm:inline-flex">
              <MessageCircle size={15} /><T>{" Consultar"}</T></a>
            <button type="button" onClick={() => setMobile(true)} aria-label="Abrir menú" className="grid size-10 shrink-0 place-items-center text-tinta sm:size-11 lg:hidden">
              <Menu size={22} strokeWidth={1.6} />
            </button>
          </div>
        </div>

        {/* Mega menú */}
        <AnimatePresence>
          {mega && (
            <motion.div
              id="mega-menu"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onMouseEnter={openMega}
              onMouseLeave={scheduleClose}
              className="absolute inset-x-0 top-full hidden border-t border-linea bg-white shadow-[0_30px_60px_-30px_rgba(69,65,63,0.35)] lg:block"
            >
              <div className="container-dp grid grid-cols-[1fr_1fr_1fr_1fr_17rem] gap-10 py-10">
                {byFamily.map((f) => (
                  <div key={f.slug}>
                    <Link href={`/catalogo/${FAMILY_ROUTES[f.slug]}`} className="eyebrow link-underline">
                      <T>{f.name}</T>
                    </Link>
                    <ul className="mt-4 space-y-2.5">
                      {f.cats.map((c) => (
                        <li key={c.slug}>
                          <Link href={`/catalogo/${c.slug}`} className="group flex items-baseline gap-2 font-serif text-[1.15rem] leading-tight text-tinta transition-colors hover:text-bordo">
                            <span className="text-[0.62rem] font-sans font-semibold text-tinta-soft/60">{String(c.number).padStart(2, "0")}</span>
                            <span className="link-underline"><T>{c.name}</T></span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
                <div className="relative overflow-hidden bg-bordo p-6 text-crema">
                  <div className="dots-pattern absolute inset-0 text-crema/10" aria-hidden />
                  <p className="eyebrow relative !text-rosa"><T>{"Catálogo completo"}</T></p>
                  <p className="relative mt-3 font-serif text-2xl leading-tight"><T>{"Todas las líneas, en un solo lugar."}</T></p>
                  <Link href="/catalogo" className="relative mt-6 inline-flex items-center gap-2 text-xs font-bold tracking-[0.16em] uppercase link-underline"><T>{"Ver todo "}</T><ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </header>

      {/* Menú móvil */}
      <AnimatePresence>
        {mobile && (
          <motion.div className="fixed inset-0 z-[60] lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="absolute inset-0 bg-tinta/40 backdrop-blur-sm" onClick={() => setMobile(false)} />
            <motion.aside
              role="dialog"
              aria-modal="true"
              aria-label="Menú"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="paper-texture absolute inset-y-0 right-0 flex w-full max-w-md flex-col overflow-y-auto"
            >
              <div className="flex h-[4.5rem] items-center justify-between border-b border-linea px-5">
                <Logo compact logoUrl={logoUrl} />
                <button type="button" onClick={() => setMobile(false)} aria-label="Cerrar menú" className="grid size-11 place-items-center">
                  <X size={22} strokeWidth={1.6} />
                </button>
              </div>
              <nav aria-label="Menú móvil" className="flex-1 px-5 pt-5">
                <ul className="divide-y divide-linea border-y border-linea">
                  {NAV.map((n) => (
                    <li key={n.href}>
                      {n.mega ? (
                        <MobileCatalog byFamily={byFamily} />
                      ) : (
                        <Link href={n.href} className={`flex items-center justify-between py-4 font-serif text-2xl ${isActive(n.href) ? "text-bordo" : "text-tinta"}`}>
                          <T>{n.label}</T>
                          <ArrowRight size={16} className="text-tinta-soft" />
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </nav>
              <div className="grid gap-3 p-5">
                <a href={waLink(whatsapp, "Hola Don Armando, quisiera hacer una consulta.")} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp w-full">
                  <MessageCircle size={16} /><T>{" Escribinos por WhatsApp"}</T></a>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}


function MobileCatalog({ byFamily }: { byFamily: (Family & { cats: Category[] })[] }) {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} className="flex w-full items-center justify-between py-4 font-serif text-2xl text-tinta"><T>{"Catálogo"}</T><ChevronDown size={18} className={`text-tinta-soft transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
            <Link href="/catalogo" className="mb-4 block text-xs font-bold tracking-[0.16em] text-bordo uppercase"><T>{"Ver catálogo completo →"}</T></Link>
            {byFamily.map((f) => (
              <div key={f.slug} className="mb-5">
                <p className="eyebrow"><T>{f.name}</T></p>
                <ul className="mt-2 grid grid-cols-1 gap-1.5">
                  {f.cats.map((c) => (
                    <li key={c.slug}>
                      <Link href={`/catalogo/${c.slug}`} className="block py-1 text-[0.95rem] text-tinta">
                        <T>{c.name}</T>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

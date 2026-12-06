"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, Menu, Search, ShoppingBag, X, ArrowRight, MessageCircle } from "lucide-react";
import { Logo } from "./Logo";
import { SearchBox } from "./SearchBox";
import { useCart } from "../cart/CartProvider";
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
  const [search, setSearch] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const { count, bump, ready } = useCart();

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
    setSearch(false);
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
        setSearch(false);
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
          <p className="truncate">{topbar}</p>
          <div className="hidden items-center gap-6 md:flex">
            <Link href="/mayoristas" className="link-underline">Ventas mayoristas</Link>
            <Link href="/como-comprar" className="link-underline">Cómo comprar</Link>
          </div>
        </div>
      </div>

      <header className={`sticky top-0 z-50 border-b transition-[background-color,box-shadow,border-color] duration-500 ${scrolled ? "border-linea bg-white/95 shadow-[0_10px_30px_-24px_rgba(69,65,63,0.5)] backdrop-blur-md" : "border-transparent bg-crema"}`}>
        <div className="container-dp flex h-[4.5rem] items-center gap-6 md:h-20">
          <Link href="/" aria-label="Don Papetti — Inicio" className="shrink-0">
            <Logo logoUrl={logoUrl} />
          </Link>

          <nav aria-label="Principal" className="ml-auto hidden lg:block">
            <ul className="flex items-center gap-1">
              {NAV.map((n) =>
                n.mega ? (
                  <li key={n.href} onMouseEnter={openMega} onMouseLeave={scheduleClose} className="relative">
                    <div className="flex items-center">
                      <Link href={n.href} className={`px-3 py-2 text-[0.78rem] font-semibold tracking-[0.1em] uppercase transition-colors hover:text-bordo ${isActive(n.href) ? "text-bordo" : "text-tinta"}`}>
                        {n.label}
                      </Link>
                      <button type="button" aria-expanded={mega} aria-controls="mega-menu" aria-label="Abrir menú de catálogo" onClick={() => setMega((m) => !m)} className="-ml-2 p-1 text-tinta hover:text-bordo">
                        <ChevronDown size={14} className={`transition-transform duration-300 ${mega ? "rotate-180" : ""}`} />
                      </button>
                    </div>
                  </li>
                ) : (
                  <li key={n.href}>
                    <Link href={n.href} className={`relative px-3 py-2 text-[0.78rem] font-semibold tracking-[0.1em] uppercase transition-colors hover:text-bordo ${isActive(n.href) ? "text-bordo" : "text-tinta"}`}>
                      {n.label}
                      {isActive(n.href) && <span className="absolute inset-x-3 -bottom-0.5 h-px bg-bordo" />}
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </nav>

          <div className="ml-auto flex items-center gap-1 lg:ml-4">
            <button type="button" onClick={() => setSearch((s) => !s)} aria-label="Buscar productos" aria-expanded={search} className="grid size-11 place-items-center text-tinta transition-colors hover:text-bordo">
              <Search size={20} strokeWidth={1.6} />
            </button>
            <Link href="/carrito" aria-label={`Carrito de consultas, ${count} productos`} className="relative grid size-11 place-items-center text-tinta transition-colors hover:text-bordo">
              <ShoppingBag size={20} strokeWidth={1.6} />
              {ready && count > 0 && (
                <span key={bump} className="animate-bump absolute right-0.5 top-1 grid min-w-5 place-items-center rounded-full bg-bordo px-1 text-[0.62rem] font-bold leading-5 text-crema">
                  {count > 99 ? "99+" : count}
                </span>
              )}
            </Link>
            <button type="button" onClick={() => setMobile(true)} aria-label="Abrir menú" className="grid size-11 place-items-center text-tinta lg:hidden">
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
                      {f.name}
                    </Link>
                    <ul className="mt-4 space-y-2.5">
                      {f.cats.map((c) => (
                        <li key={c.slug}>
                          <Link href={`/catalogo/${c.slug}`} className="group flex items-baseline gap-2 font-serif text-[1.15rem] leading-tight text-tinta transition-colors hover:text-bordo">
                            <span className="text-[0.62rem] font-sans font-semibold text-tinta-soft/60">{String(c.number).padStart(2, "0")}</span>
                            <span className="link-underline">{c.name}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
                <div className="relative overflow-hidden bg-bordo p-6 text-crema">
                  <div className="dots-pattern absolute inset-0 text-crema/10" aria-hidden />
                  <p className="eyebrow relative !text-rosa">Catálogo completo</p>
                  <p className="relative mt-3 font-serif text-2xl leading-tight">Todas las líneas, en un solo lugar.</p>
                  <Link href="/catalogo" className="relative mt-6 inline-flex items-center gap-2 text-xs font-bold tracking-[0.16em] uppercase link-underline">
                    Ver todo <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Buscador */}
        <AnimatePresence>
          {search && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-x-0 top-full overflow-hidden border-t border-linea bg-white shadow-[0_30px_60px_-30px_rgba(69,65,63,0.35)]"
            >
              <div className="container-dp py-6">
                <SearchBox autoFocus onNavigate={() => setSearch(false)} />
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
              <div className="px-5 py-5">
                <SearchBox compact onNavigate={() => setMobile(false)} />
              </div>
              <nav aria-label="Menú móvil" className="flex-1 px-5">
                <ul className="divide-y divide-linea border-y border-linea">
                  {NAV.map((n) => (
                    <li key={n.href}>
                      {n.mega ? (
                        <MobileCatalog byFamily={byFamily} />
                      ) : (
                        <Link href={n.href} className={`flex items-center justify-between py-4 font-serif text-2xl ${isActive(n.href) ? "text-bordo" : "text-tinta"}`}>
                          {n.label}
                          <ArrowRight size={16} className="text-tinta-soft" />
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </nav>
              <div className="grid gap-3 p-5">
                <Link href="/carrito" className="btn btn-primary w-full">
                  <ShoppingBag size={16} /> Carrito de consultas {ready && count > 0 ? `(${count})` : ""}
                </Link>
                <a href={waLink(whatsapp, "Hola Don Papetti, quisiera hacer una consulta.")} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp w-full">
                  <MessageCircle size={16} /> Escribinos por WhatsApp
                </a>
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
      <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} className="flex w-full items-center justify-between py-4 font-serif text-2xl text-tinta">
        Catálogo
        <ChevronDown size={18} className={`text-tinta-soft transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
            <Link href="/catalogo" className="mb-4 block text-xs font-bold tracking-[0.16em] text-bordo uppercase">Ver catálogo completo →</Link>
            {byFamily.map((f) => (
              <div key={f.slug} className="mb-5">
                <p className="eyebrow">{f.name}</p>
                <ul className="mt-2 grid grid-cols-1 gap-1.5">
                  {f.cats.map((c) => (
                    <li key={c.slug}>
                      <Link href={`/catalogo/${c.slug}`} className="block py-1 text-[0.95rem] text-tinta">
                        {c.name}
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

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { LayoutDashboard, Package, FolderTree, Inbox, Settings, LogOut, ExternalLink, Menu, X } from "lucide-react";
import { Logo } from "../layout/Logo";
import { signOut } from "@/app/admin/actions";

const NAV = [
  { href: "/admin", label: "Resumen", icon: LayoutDashboard },
  { href: "/admin/productos", label: "Productos", icon: Package },
  { href: "/admin/categorias", label: "Categorías", icon: FolderTree },
  { href: "/admin/consultas", label: "Consultas y pedidos", icon: Inbox },
  { href: "/admin/configuracion", label: "Configuración", icon: Settings },
];

export function AdminShell({ email, children }: { email: string; children: React.ReactNode }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const active = (h: string) => (h === "/admin" ? path === h : path.startsWith(h));
  const nav = (
    <nav className="flex flex-1 flex-col gap-1 p-4">
      {NAV.map((n) => (
        <Link key={n.href} href={n.href} onClick={() => setOpen(false)} className={`flex items-center gap-3 px-3 py-2.5 text-sm transition-colors ${active(n.href) ? "bg-crema/10 text-crema" : "text-crema/70 hover:bg-crema/5 hover:text-crema"}`}>
          <n.icon size={17} strokeWidth={1.6} /> {n.label}
        </Link>
      ))}
      <div className="mt-auto space-y-1 border-t border-crema/10 pt-4">
        <Link href="/" target="_blank" className="flex items-center gap-3 px-3 py-2.5 text-sm text-crema/70 hover:text-crema">
          <ExternalLink size={17} strokeWidth={1.6} /> Ver sitio
        </Link>
        <form action={signOut}>
          <button type="submit" className="flex w-full items-center gap-3 px-3 py-2.5 text-sm text-crema/70 hover:text-crema">
            <LogOut size={17} strokeWidth={1.6} /> Cerrar sesión
          </button>
        </form>
        <p className="truncate px-3 pt-2 text-xs text-crema/40">{email}</p>
      </div>
    </nav>
  );
  return (
    <div className="min-h-screen bg-[#F5F2EE] lg:grid lg:grid-cols-[16rem_1fr]">
      <aside className="sticky top-0 hidden h-screen flex-col bg-bordo-900 lg:flex">
        <div className="border-b border-crema/10 p-5"><Logo light compact /></div>
        {nav}
      </aside>
      <div className="flex items-center justify-between bg-bordo-900 px-4 py-3 lg:hidden">
        <Logo light compact />
        <button type="button" onClick={() => setOpen(true)} aria-label="Abrir menú" className="p-2 text-crema"><Menu size={22} /></button>
      </div>
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/40" onClick={() => setOpen(false)} />
          <aside className="absolute inset-y-0 left-0 flex w-72 flex-col bg-bordo-900">
            <div className="flex items-center justify-between border-b border-crema/10 p-4">
              <Logo light compact />
              <button type="button" onClick={() => setOpen(false)} aria-label="Cerrar" className="p-1 text-crema"><X size={20} /></button>
            </div>
            {nav}
          </aside>
        </div>
      )}
      <main className="min-w-0 p-4 md:p-8 lg:p-10">{children}</main>
    </div>
  );
}

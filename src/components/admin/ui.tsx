import type { ReactNode } from "react";

export function AdminHeader({ title, text, action }: { title: string; text?: string; action?: ReactNode }) {
  return (
    <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div>
        <h1 className="font-serif text-4xl text-bordo">{title}</h1>
        {text && <p className="mt-1 text-sm text-tinta-soft">{text}</p>}
      </div>
      {action}
    </div>
  );
}

export function Panel({ title, children, className = "" }: { title?: string; children: ReactNode; className?: string }) {
  return (
    <section className={`border border-linea bg-white p-5 md:p-6 ${className}`}>
      {title && <h2 className="mb-5 text-xs font-bold tracking-[0.16em] text-tinta-soft uppercase">{title}</h2>}
      {children}
    </section>
  );
}

export const STATUS_LABEL: Record<string, string> = { nuevo: "Nuevo", en_proceso: "En proceso", respondido: "Respondido", cerrado: "Cerrado" };
export const TYPE_LABEL: Record<string, string> = { pedido: "Pedido (carrito)", mayorista: "Mayorista", contacto: "Contacto" };

export function StatusBadge({ status }: { status: string }) {
  const tone: Record<string, string> = {
    nuevo: "bg-rosa-100 text-bordo",
    en_proceso: "bg-amber-50 text-amber-800",
    respondido: "bg-salvia-100 text-tinta",
    cerrado: "bg-crema-200 text-tinta-soft",
  };
  return <span className={`inline-block px-2 py-0.5 text-[0.68rem] font-bold tracking-wide uppercase ${tone[status] ?? ""}`}>{STATUS_LABEL[status] ?? status}</span>;
}

import Link from "next/link";
import { Package, FolderTree, Inbox, Star } from "lucide-react";
import { requireAdmin } from "@/lib/admin";
import { AdminHeader, Panel, StatusBadge, TYPE_LABEL } from "@/components/admin/ui";

export default async function Dashboard() {
  const { sb } = await requireAdmin();
  const [p, pa, c, i, inew, f, recent] = await Promise.all([
    sb.from("products").select("id", { count: "exact", head: true }),
    sb.from("products").select("id", { count: "exact", head: true }).eq("active", true),
    sb.from("categories").select("id", { count: "exact", head: true }),
    sb.from("inquiries").select("id", { count: "exact", head: true }),
    sb.from("inquiries").select("id", { count: "exact", head: true }).eq("status", "nuevo"),
    sb.from("products").select("id", { count: "exact", head: true }).eq("featured", true),
    sb.from("inquiries").select("id, type, customer_name, business_name, status, created_at").order("created_at", { ascending: false }).limit(8),
  ]);
  const stats = [
    { icon: Package, label: "Productos", value: p.count ?? 0, sub: `${pa.count ?? 0} activos`, href: "/admin/productos" },
    { icon: FolderTree, label: "Categorías", value: c.count ?? 0, href: "/admin/categorias" },
    { icon: Inbox, label: "Consultas", value: i.count ?? 0, sub: `${inew.count ?? 0} nuevas`, href: "/admin/consultas" },
    { icon: Star, label: "Destacados", value: f.count ?? 0, href: "/admin/productos?destacados=1" },
  ];
  return (
    <>
      <AdminHeader title="Resumen" text="Estado general del catálogo y las consultas." />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((s) => (
          <Link key={s.label} href={s.href} className="border border-linea bg-white p-5 transition-shadow hover:shadow-[var(--shadow-paper)]">
            <s.icon size={20} strokeWidth={1.5} className="text-ciruela" />
            <p className="mt-4 font-serif text-4xl text-bordo">{s.value}</p>
            <p className="text-sm text-tinta-soft">{s.label}{s.sub ? ` · ${s.sub}` : ""}</p>
          </Link>
        ))}
      </div>
      <Panel title="Últimas consultas" className="mt-6">
        {recent.data?.length ? (
          <ul className="divide-y divide-linea">
            {recent.data.map((q) => (
              <li key={q.id}>
                <Link href={`/admin/consultas/${q.id}`} className="flex flex-wrap items-center gap-3 py-3 text-sm hover:text-bordo">
                  <StatusBadge status={q.status} />
                  <span className="font-semibold">{q.customer_name || "Sin nombre"}</span>
                  <span className="text-tinta-soft">{q.business_name}</span>
                  <span className="ml-auto text-xs text-tinta-soft">{TYPE_LABEL[q.type]} · {new Date(q.created_at).toLocaleString("es-AR")}</span>
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-tinta-soft">Todavía no hay consultas registradas.</p>
        )}
      </Panel>
    </>
  );
}

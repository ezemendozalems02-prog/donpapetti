import Link from "next/link";
import { requireAdmin } from "@/lib/admin";
import { AdminHeader, StatusBadge, STATUS_LABEL, TYPE_LABEL } from "@/components/admin/ui";

export default async function InquiriesAdmin({ searchParams }: PageProps<"/admin/consultas">) {
  const sp = await searchParams;
  const status = typeof sp.estado === "string" ? sp.estado : "";
  const type = typeof sp.tipo === "string" ? sp.tipo : "";
  const { sb } = await requireAdmin();
  let q = sb.from("inquiries").select("id, type, customer_name, business_name, phone, email, status, created_at, products").order("created_at", { ascending: false }).limit(200);
  if (status) q = q.eq("status", status);
  if (type) q = q.eq("type", type);
  const { data } = await q;
  return (
    <>
      <AdminHeader title="Consultas y pedidos" text="Pedidos del carrito y formularios del sitio." />
      <form className="mb-5 flex flex-col gap-3 sm:flex-row">
        <select name="estado" defaultValue={status} className="field sm:w-52"><option value="">Todos los estados</option>{Object.entries(STATUS_LABEL).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select>
        <select name="tipo" defaultValue={type} className="field sm:w-52"><option value="">Todos los tipos</option>{Object.entries(TYPE_LABEL).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select>
        <button className="btn btn-outline btn-sm">Filtrar</button>
      </form>
      <div className="divide-y divide-linea border border-linea bg-white">
        {data?.map((i) => (
          <Link key={i.id} href={`/admin/consultas/${i.id}`} className="flex flex-wrap items-center gap-3 p-4 text-sm hover:bg-crema/60">
            <StatusBadge status={i.status} />
            <span className="font-semibold">{i.customer_name || "Sin nombre"}</span>
            <span className="text-tinta-soft">{i.business_name}</span>
            <span className="text-tinta-soft">{Array.isArray(i.products) ? `${i.products.length} productos` : ""}</span>
            <span className="ml-auto text-xs text-tinta-soft">{TYPE_LABEL[i.type]} · {new Date(i.created_at).toLocaleString("es-AR")}</span>
          </Link>
        ))}
        {!data?.length && <p className="p-6 text-sm text-tinta-soft">No hay consultas.</p>}
      </div>
    </>
  );
}

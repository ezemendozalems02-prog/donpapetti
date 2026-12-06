import Link from "next/link";
import { Plus } from "lucide-react";
import { requireAdmin } from "@/lib/admin";
import { AdminHeader } from "@/components/admin/ui";
import { ProductToggles } from "@/components/admin/RowToggles";

const PAGE = 50;

export default async function ProductsAdmin({ searchParams }: PageProps<"/admin/productos">) {
  const sp = await searchParams;
  const q = typeof sp.q === "string" ? sp.q.trim() : "";
  const cat = typeof sp.cat === "string" ? sp.cat : "";
  const page = Math.max(1, Number(sp.page) || 1);
  const { sb } = await requireAdmin();
  const { data: cats } = await sb.from("categories").select("id, name").order("position");
  let query = sb.from("products").select("id, name, code, slug, active, featured, category_id, image", { count: "exact" }).order("category_id").order("position");
  if (q) query = query.or(`name.ilike.%${q.replace(/[%,()]/g, "")}%,code.ilike.%${q.replace(/[%,()]/g, "")}%`);
  if (cat) query = query.eq("category_id", cat);
  if (sp.destacados === "1") query = query.eq("featured", true);
  const { data, count } = await query.range((page - 1) * PAGE, page * PAGE - 1);
  const catName = new Map((cats ?? []).map((c) => [c.id, c.name]));
  const pages = Math.ceil((count ?? 0) / PAGE);
  const qs = (n: number) => `?${new URLSearchParams({ ...(q ? { q } : {}), ...(cat ? { cat } : {}), page: String(n) })}`;

  return (
    <>
      <AdminHeader title="Productos" text={`${count ?? 0} productos`} action={<Link href="/admin/productos/nuevo" className="btn btn-primary btn-sm"><Plus size={14} /> Nuevo producto</Link>} />
      <form className="mb-5 flex flex-col gap-3 sm:flex-row">
        <input name="q" defaultValue={q} placeholder="Buscar por nombre o código" className="field flex-1" />
        <select name="cat" defaultValue={cat} className="field sm:w-64">
          <option value="">Todas las categorías</option>
          {cats?.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
        <button className="btn btn-outline btn-sm">Filtrar</button>
      </form>
      <div className="overflow-x-auto border border-linea bg-white">
        <table className="w-full min-w-[640px] text-sm">
          <thead className="border-b border-linea text-left text-[0.65rem] tracking-[0.14em] text-tinta-soft uppercase">
            <tr><th className="p-3">Producto</th><th className="p-3">Código</th><th className="p-3">Categoría</th><th className="p-3">Foto</th><th className="p-3">Estado</th></tr>
          </thead>
          <tbody className="divide-y divide-linea">
            {data?.map((p) => (
              <tr key={p.id} className="hover:bg-crema/60">
                <td className="p-3"><Link href={`/admin/productos/${p.id}`} className="font-semibold text-tinta hover:text-bordo">{p.name}</Link></td>
                <td className="p-3 text-tinta-soft">{p.code ?? "—"}</td>
                <td className="p-3 text-tinta-soft">{catName.get(p.category_id)}</td>
                <td className="p-3 text-xs">{p.image ? "Sí" : <span className="text-tinta-soft">Ilustrativa</span>}</td>
                <td className="p-3"><ProductToggles id={p.id} active={p.active} featured={p.featured} /></td>
              </tr>
            ))}
          </tbody>
        </table>
        {!data?.length && <p className="p-6 text-sm text-tinta-soft">No hay productos que coincidan.</p>}
      </div>
      {pages > 1 && (
        <div className="mt-5 flex gap-2">
          {Array.from({ length: pages }).map((_, i) => (
            <Link key={i} href={qs(i + 1)} className={`grid size-9 place-items-center border text-sm ${page === i + 1 ? "border-bordo bg-bordo text-crema" : "border-linea bg-white"}`}>{i + 1}</Link>
          ))}
        </div>
      )}
    </>
  );
}

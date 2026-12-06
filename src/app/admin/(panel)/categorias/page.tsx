import Link from "next/link";
import { Plus } from "lucide-react";
import { requireAdmin } from "@/lib/admin";
import { AdminHeader } from "@/components/admin/ui";
import { CategoryToggles } from "@/components/admin/RowToggles";

export default async function CategoriesAdmin() {
  const { sb } = await requireAdmin();
  const [{ data }, { data: prods }] = await Promise.all([
    sb.from("categories").select("id, name, slug, active, position").order("position"),
    sb.from("products").select("category_id"),
  ]);
  const counts = new Map<string, number>();
  prods?.forEach((p) => counts.set(p.category_id, (counts.get(p.category_id) ?? 0) + 1));
  return (
    <>
      <AdminHeader title="Categorías" text="Ordená, activá y editá las familias del catálogo." action={<Link href="/admin/categorias/nueva" className="btn btn-primary btn-sm"><Plus size={14} /> Nueva categoría</Link>} />
      <div className="divide-y divide-linea border border-linea bg-white">
        {data?.map((c, i) => (
          <div key={c.id} className="flex flex-wrap items-center gap-4 p-4">
            <span className="w-6 text-sm text-tinta-soft">{i + 1}</span>
            <Link href={`/admin/categorias/${c.id}`} className="flex-1 font-semibold hover:text-bordo">{c.name}</Link>
            <span className="text-xs text-tinta-soft">{counts.get(c.id) ?? 0} productos</span>
            <Link href={`/admin/productos?cat=${c.id}`} className="text-xs text-bordo underline">Ver productos</Link>
            <CategoryToggles id={c.id} active={c.active} first={i === 0} last={i === data.length - 1} />
          </div>
        ))}
      </div>
    </>
  );
}

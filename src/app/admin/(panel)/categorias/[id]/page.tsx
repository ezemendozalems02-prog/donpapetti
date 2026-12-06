import Link from "next/link";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/admin";
import { rowToCategory } from "@/lib/data";
import { AdminHeader } from "@/components/admin/ui";
import { CategoryForm } from "@/components/admin/CategoryForm";

export default async function EditCategory({ params }: PageProps<"/admin/categorias/[id]">) {
  const { id } = await params;
  const { sb } = await requireAdmin();
  const { data } = await sb.from("categories").select("*").eq("id", id).maybeSingle();
  if (!data) notFound();
  const c = rowToCategory(data);
  return (
    <>
      <Link href="/admin/categorias" className="text-sm text-bordo underline">← Categorías</Link>
      <AdminHeader title={c.name} />
      <CategoryForm key={c.id} category={c} />
    </>
  );
}

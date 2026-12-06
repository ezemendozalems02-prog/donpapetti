import Link from "next/link";
import { requireAdmin } from "@/lib/admin";
import { AdminHeader } from "@/components/admin/ui";
import { CategoryForm } from "@/components/admin/CategoryForm";

export default async function NewCategory() {
  await requireAdmin();
  return (
    <>
      <Link href="/admin/categorias" className="text-sm text-bordo underline">← Categorías</Link>
      <AdminHeader title="Nueva categoría" />
      <CategoryForm />
    </>
  );
}

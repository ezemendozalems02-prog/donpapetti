import Link from "next/link";
import { requireAdmin } from "@/lib/admin";
import { rowToCategory } from "@/lib/data";
import { AdminHeader } from "@/components/admin/ui";
import { ProductForm } from "@/components/admin/ProductForm";

export default async function NewProduct() {
  const { sb } = await requireAdmin();
  const { data } = await sb.from("categories").select("*").order("position");
  return (
    <>
      <Link href="/admin/productos" className="text-sm text-bordo underline">← Productos</Link>
      <AdminHeader title="Nuevo producto" />
      <ProductForm categories={(data ?? []).map(rowToCategory)} />
    </>
  );
}

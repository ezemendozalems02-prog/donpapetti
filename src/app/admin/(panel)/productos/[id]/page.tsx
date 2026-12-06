import Link from "next/link";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/admin";
import { rowToCategory, rowToProduct } from "@/lib/data";
import { AdminHeader } from "@/components/admin/ui";
import { ProductForm } from "@/components/admin/ProductForm";

export default async function EditProduct({ params }: PageProps<"/admin/productos/[id]">) {
  const { id } = await params;
  const { sb } = await requireAdmin();
  const [{ data: row }, { data: cats }] = await Promise.all([
    sb.from("products").select("*, product_variants(*)").eq("id", id).maybeSingle(),
    sb.from("categories").select("*").order("position"),
  ]);
  if (!row) notFound();
  const categories = (cats ?? []).map(rowToCategory);
  const product = rowToProduct(row, categories.find((c) => c.id === row.category_id)?.slug ?? "");
  return (
    <>
      <Link href="/admin/productos" className="text-sm text-bordo underline">← Productos</Link>
      <AdminHeader title={product.name} text={product.code ? `Código ${product.code}` : undefined} />
      <ProductForm key={product.id} product={product} categories={categories} />
    </>
  );
}

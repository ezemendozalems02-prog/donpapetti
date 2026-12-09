"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { serverClient } from "@/lib/supabase/server";
import { requireAdmin } from "@/lib/admin";
import { slugify } from "@/lib/slug";
import { SETTINGS_FIELDS } from "@/lib/settings";

const str = (f: FormData, k: string) => String(f.get(k) ?? "").trim();
const json = <T,>(f: FormData, k: string, fallback: T): T => {
  try {
    const v = f.get(k);
    return v ? (JSON.parse(String(v)) as T) : fallback;
  } catch {
    return fallback;
  }
};
const lines = (f: FormData, k: string) =>
  str(f, k)
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean);

function refreshSite() {
  revalidatePath("/", "layout");
}

/* Sesión ------------------------------------------------------------ */

export async function signIn(_: { error: string }, form: FormData): Promise<{ error: string }> {
  const sb = await serverClient();
  if (!sb) return { error: "Supabase no está configurado." };
  const { error } = await sb.auth.signInWithPassword({ email: str(form, "email"), password: String(form.get("password") ?? "") });
  if (error) return { error: "Email o contraseña incorrectos." };
  const next = str(form, "next");
  redirect(next.startsWith("/admin") && !next.startsWith("/admin/login") ? next : "/admin");
}

export async function signOut() {
  const sb = await serverClient();
  await sb?.auth.signOut();
  redirect("/admin/login");
}

/* Productos --------------------------------------------------------- */

export type SaveState = { error?: string; ok?: boolean };

export async function saveProduct(_: SaveState, form: FormData): Promise<SaveState> {
  const { sb } = await requireAdmin();
  const id = str(form, "id");
  const name = str(form, "name");
  const category_id = str(form, "category_id");
  if (!name) return { error: "El nombre es obligatorio." };
  if (!category_id) return { error: "Elegí una categoría." };
  const slug = slugify(str(form, "slug") || `${name}${str(form, "code") ? `-${str(form, "code")}` : ""}`);

  const row = {
    category_id,
    name,
    slug,
    code: str(form, "code") || null,
    short_description: str(form, "short_description"),
    description: str(form, "description"),
    highlights: lines(form, "highlights"),
    uses: lines(form, "uses"),
    tags: str(form, "tags").split(",").map((t) => t.trim().toLowerCase()).filter(Boolean),
    specifications: json(form, "specifications", []),
    options: json(form, "options", []),
    rules: json(form, "rules", []),
    swatch: str(form, "swatch") || null,
    palette: str(form, "palette").split(",").map((t) => t.trim()).filter((c) => /^#[0-9a-f]{6}$/i.test(c)),
    art: str(form, "art") || "sheet",
    image: str(form, "image") || null,
    gallery: json<string[]>(form, "gallery", []),
    group_key: str(form, "group_key") || null,
    featured: form.get("featured") === "on",
    active: form.get("active") === "on",
    position: Number(str(form, "position")) || 0,
  };

  let productId = id;
  if (id) {
    const { error } = await sb.from("products").update(row).eq("id", id);
    if (error) return { error: error.code === "23505" ? "Ya existe un producto con esa URL (slug)." : error.message };
  } else {
    const { data, error } = await sb.from("products").insert(row).select("id").single();
    if (error) return { error: error.code === "23505" ? "Ya existe un producto con esa URL (slug)." : error.message };
    productId = data.id;
  }

  // Variantes: se reemplazan por las enviadas
  type V = { id?: string; name: string; attributes: Record<string, string>; price: number | null; stock: number | null; active: boolean };
  const variants = json<V[]>(form, "variants", []);
  const keep = variants.filter((v) => v.id).map((v) => v.id!);
  const del = sb.from("product_variants").delete().eq("product_id", productId);
  const { error: delErr } = keep.length ? await del.not("id", "in", `(${keep.join(",")})`) : await del;
  if (delErr) return { error: delErr.message };
  for (const v of variants) {
    const payload = { product_id: productId, name: v.name, attributes: v.attributes, price: v.price, stock: v.stock, active: v.active };
    const { error } = v.id ? await sb.from("product_variants").update(payload).eq("id", v.id) : await sb.from("product_variants").insert(payload);
    if (error) return { error: error.message };
  }

  refreshSite();
  if (!id) redirect(`/admin/productos/${productId}?creado=1`);
  return { ok: true };
}

export async function toggleProduct(id: string, field: "active" | "featured", value: boolean) {
  const { sb } = await requireAdmin();
  await sb.from("products").update({ [field]: value }).eq("id", id);
  refreshSite();
}

export async function deleteProduct(id: string) {
  const { sb } = await requireAdmin();
  const { error } = await sb.from("products").delete().eq("id", id);
  if (error) return { error: error.message };
  refreshSite();
  redirect("/admin/productos");
}

/* Categorías -------------------------------------------------------- */

export async function saveCategory(_: SaveState, form: FormData): Promise<SaveState> {
  const { sb } = await requireAdmin();
  const id = str(form, "id");
  const name = str(form, "name");
  if (!name) return { error: "El nombre es obligatorio." };
  const row = {
    name,
    slug: slugify(str(form, "slug") || name),
    family: str(form, "family") || "papeles",
    number: Number(str(form, "number")) || 0,
    tagline: str(form, "tagline"),
    description: str(form, "description"),
    image: str(form, "image") || null,
    options_image: str(form, "options_image") || null,
    art: str(form, "art") || "sheet",
    accent: str(form, "accent") || "#642C42",
    position: Number(str(form, "position")) || 0,
    active: form.get("active") === "on",
  };
  if (id) {
    const { error } = await sb.from("categories").update(row).eq("id", id);
    if (error) return { error: error.code === "23505" ? "Ya existe una categoría con esa URL." : error.message };
  } else {
    const { data, error } = await sb.from("categories").insert(row).select("id").single();
    if (error) return { error: error.code === "23505" ? "Ya existe una categoría con esa URL." : error.message };
    refreshSite();
    redirect(`/admin/categorias/${data.id}?creado=1`);
  }
  refreshSite();
  return { ok: true };
}

export async function moveCategory(id: string, dir: -1 | 1) {
  const { sb } = await requireAdmin();
  const { data } = await sb.from("categories").select("id, position").order("position");
  if (!data) return;
  const i = data.findIndex((c) => c.id === id);
  const j = i + dir;
  if (i < 0 || j < 0 || j >= data.length) return;
  const ordered = [...data];
  [ordered[i], ordered[j]] = [ordered[j], ordered[i]];
  await Promise.all(ordered.map((c, idx) => sb.from("categories").update({ position: idx + 1 }).eq("id", c.id)));
  refreshSite();
}

export async function toggleCategory(id: string, value: boolean) {
  const { sb } = await requireAdmin();
  await sb.from("categories").update({ active: value }).eq("id", id);
  refreshSite();
}

export async function deleteCategory(id: string): Promise<{ error?: string }> {
  const { sb } = await requireAdmin();
  const { count } = await sb.from("products").select("id", { count: "exact", head: true }).eq("category_id", id);
  if (count) return { error: `La categoría tiene ${count} productos. Movelos o eliminalos antes.` };
  const { error } = await sb.from("categories").delete().eq("id", id);
  if (error) return { error: error.message };
  refreshSite();
  redirect("/admin/categorias");
}

/* Consultas --------------------------------------------------------- */

export async function updateInquiry(_: SaveState, form: FormData): Promise<SaveState> {
  const { sb } = await requireAdmin();
  const { error } = await sb
    .from("inquiries")
    .update({ status: str(form, "status"), notes: str(form, "notes") || null })
    .eq("id", str(form, "id"));
  if (error) return { error: error.message };
  revalidatePath("/admin/consultas");
  return { ok: true };
}

export async function deleteInquiry(id: string) {
  const { sb } = await requireAdmin();
  await sb.from("inquiries").delete().eq("id", id);
  revalidatePath("/admin/consultas");
  redirect("/admin/consultas");
}

/* Configuración ----------------------------------------------------- */

export async function saveSettings(_: SaveState, form: FormData): Promise<SaveState> {
  const { sb } = await requireAdmin();
  const data: Record<string, string> = {};
  for (const f of SETTINGS_FIELDS) data[f.key] = str(form, f.key);
  if (data.whatsapp) data.whatsapp = data.whatsapp.replace(/\D/g, "");
  const { error } = await sb.from("site_settings").upsert({ id: 1, data, updated_at: new Date().toISOString() });
  if (error) return { error: error.message };
  refreshSite();
  return { ok: true };
}

import "server-only";
import { redirect } from "next/navigation";
import { serverClient } from "./supabase/server";

export type AdminSession = NonNullable<Awaited<ReturnType<typeof getAdmin>>>;

/** Devuelve el cliente con sesión si el usuario es administrador; null en otro caso. */
export async function getAdmin() {
  const sb = await serverClient();
  if (!sb) return null;
  const { data } = await sb.auth.getUser();
  if (!data.user) return null;
  const { data: row } = await sb.from("admins").select("user_id").eq("user_id", data.user.id).maybeSingle();
  if (!row) return { sb, user: data.user, isAdmin: false as const };
  return { sb, user: data.user, isAdmin: true as const };
}

/** Para páginas y acciones del panel: corta la ejecución si no hay un administrador logueado. */
export async function requireAdmin() {
  const s = await getAdmin();
  if (!s) redirect("/admin/login");
  if (!s.isAdmin) redirect("/admin/login?error=no-admin");
  return s;
}

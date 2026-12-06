import { redirect } from "next/navigation";
import { getAdmin } from "@/lib/admin";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { AdminShell } from "@/components/admin/AdminShell";

export const dynamic = "force-dynamic";

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  if (!isSupabaseConfigured) redirect("/admin/login");
  const s = await getAdmin();
  if (!s) redirect("/admin/login");
  if (!s.isAdmin) redirect("/admin/login?error=no-admin");
  return <AdminShell email={s.user.email ?? ""}>{children}</AdminShell>;
}

import { requireAdmin } from "@/lib/admin";
import { DEFAULT_SETTINGS } from "@/lib/settings";
import { AdminHeader } from "@/components/admin/ui";
import { SettingsForm } from "@/components/admin/SettingsForm";
import type { SiteSettings } from "@/lib/types";

export default async function SettingsAdmin() {
  const { sb } = await requireAdmin();
  const { data } = await sb.from("site_settings").select("data").eq("id", 1).maybeSingle();
  const values = { ...DEFAULT_SETTINGS, ...((data?.data ?? {}) as Partial<SiteSettings>) };
  return (
    <>
      <AdminHeader title="Configuración" text="WhatsApp, contacto, redes, imágenes de marca, textos y SEO." />
      <SettingsForm values={values} />
    </>
  );
}

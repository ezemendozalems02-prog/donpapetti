import Link from "next/link";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/admin";
import { AdminHeader, Panel, StatusBadge, TYPE_LABEL } from "@/components/admin/ui";
import { InquiryStatusForm } from "@/components/admin/InquiryStatusForm";
import type { InquiryItem } from "@/lib/types";
import { waLink } from "@/lib/whatsapp";

export default async function InquiryDetail({ params }: PageProps<"/admin/consultas/[id]">) {
  const { id } = await params;
  const { sb } = await requireAdmin();
  const { data: i } = await sb.from("inquiries").select("*").eq("id", id).maybeSingle();
  if (!i) notFound();
  const items = (i.products ?? []) as InquiryItem[];
  const fields = [["Nombre", i.customer_name], ["Comercio", i.business_name], ["Localidad", i.location], ["Teléfono", i.phone], ["Email", i.email], ["Tipo de negocio", i.business_type]].filter(([, v]) => v);
  return (
    <>
      <Link href="/admin/consultas" className="text-sm text-bordo underline">← Consultas</Link>
      <AdminHeader title={i.customer_name || "Consulta sin nombre"} text={`${TYPE_LABEL[i.type]} · ${new Date(i.created_at).toLocaleString("es-AR")}`} action={<StatusBadge status={i.status} />} />
      <div className="grid gap-6 xl:grid-cols-[1.5fr_1fr]">
        <div className="space-y-6">
          <Panel title="Datos del cliente">
            {fields.length ? (
              <dl className="grid gap-3 sm:grid-cols-2">
                {fields.map(([k, v]) => <div key={k}><dt className="text-xs text-tinta-soft">{k}</dt><dd className="text-sm font-semibold">{v}</dd></div>)}
              </dl>
            ) : <p className="text-sm text-tinta-soft">El cliente no dejó datos (pedido enviado por WhatsApp).</p>}
            {i.phone && <a href={waLink(i.phone, `Hola ${i.customer_name ?? ""}, te escribimos de Don Papetti por tu consulta.`)} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp btn-sm mt-5">Responder por WhatsApp</a>}
          </Panel>
          {items.length > 0 && (
            <Panel title={`Productos solicitados (${items.length})`}>
              <ul className="divide-y divide-linea">
                {items.map((it, n) => (
                  <li key={n} className="py-3 text-sm">
                    <p className="font-semibold">{it.quantity} × {it.name} {it.code && <span className="text-tinta-soft">· Cód. {it.code}</span>}</p>
                    <p className="text-xs text-tinta-soft">{Object.entries(it.variant).map(([k, v]) => `${k}: ${v}`).join(" · ")}</p>
                  </li>
                ))}
              </ul>
            </Panel>
          )}
          {i.message && <Panel title="Mensaje"><p className="whitespace-pre-line text-sm">{i.message}</p></Panel>}
        </div>
        <Panel title="Gestión"><InquiryStatusForm id={i.id} status={i.status} notes={i.notes} /></Panel>
      </div>
    </>
  );
}

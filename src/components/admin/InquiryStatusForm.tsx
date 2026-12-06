"use client";

import { useActionState } from "react";
import { updateInquiry, deleteInquiry, type SaveState } from "@/app/admin/actions";
import { STATUS_LABEL } from "./ui";
import { SaveBar } from "./SaveBar";

export function InquiryStatusForm({ id, status, notes }: { id: string; status: string; notes: string | null }) {
  const [state, action, pending] = useActionState<SaveState, FormData>(updateInquiry, {});
  return (
    <form action={action} className="space-y-4">
      <input type="hidden" name="id" value={id} />
      <div>
        <label className="label" htmlFor="status">Estado</label>
        <select id="status" name="status" defaultValue={status} className="field">
          {Object.entries(STATUS_LABEL).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
        </select>
      </div>
      <div>
        <label className="label" htmlFor="notes">Observaciones internas</label>
        <textarea id="notes" name="notes" rows={6} defaultValue={notes ?? ""} className="field" />
      </div>
      <SaveBar state={state} pending={pending} extra={<button type="button" onClick={async () => { if (confirm("¿Eliminar esta consulta?")) await deleteInquiry(id); }} className="text-sm text-red-700 underline">Eliminar</button>} />
    </form>
  );
}

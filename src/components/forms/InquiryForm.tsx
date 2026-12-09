"use client";

import { useState } from "react";
import { CheckCircle2, Loader2, MessageCircle } from "lucide-react";
import { submitInquiry } from "@/app/actions";
import { waLink } from "@/lib/whatsapp";

type Field = { name: string; label: string; type?: "text" | "email" | "tel" | "textarea" | "select"; required?: boolean; options?: string[]; autoComplete?: string; half?: boolean; placeholder?: string };

const WHOLESALE: Field[] = [
  { name: "customer_name", label: "Nombre y apellido", required: true, autoComplete: "name", half: true },
  { name: "business_name", label: "Nombre del comercio", required: true, autoComplete: "organization", half: true },
  { name: "location", label: "Localidad", required: true, autoComplete: "address-level2", half: true },
  { name: "phone", label: "Teléfono", type: "tel", required: true, autoComplete: "tel", half: true },
  { name: "email", label: "Email", type: "email", required: true, autoComplete: "email", half: true },
  { name: "business_type", label: "Tipo de negocio", type: "select", required: true, half: true, options: ["Librería", "Papelería", "Regalería", "Distribuidor", "Comercio", "Revendedor", "Imprenta / profesional gráfico", "Otro"] },
  { name: "interests", label: "Productos de interés", placeholder: "Ej.: papeles de regalo, sobres comerciales, cartulinas" },
  { name: "message", label: "Mensaje", type: "textarea" },
];

const CONTACT: Field[] = [
  { name: "customer_name", label: "Nombre y apellido", required: true, autoComplete: "name", half: true },
  { name: "business_name", label: "Comercio (opcional)", autoComplete: "organization", half: true },
  { name: "phone", label: "Teléfono", type: "tel", autoComplete: "tel", half: true },
  { name: "email", label: "Email", type: "email", autoComplete: "email", half: true },
  { name: "message", label: "Mensaje", type: "textarea", required: true },
];

function validate(fields: Field[], v: Record<string, string>, kind: "mayorista" | "contacto") {
  const e: Record<string, string> = {};
  for (const f of fields) {
    const val = (v[f.name] ?? "").trim();
    if (f.required && !val) e[f.name] = "Este campo es obligatorio.";
    else if (f.type === "email" && val && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val)) e[f.name] = "Ingresá un email válido.";
    else if (f.type === "tel" && val && val.replace(/\D/g, "").length < 8) e[f.name] = "Ingresá un teléfono válido.";
  }
  if (kind === "contacto" && !v.phone?.trim() && !v.email?.trim()) e.email = "Dejanos un teléfono o un email para responderte.";
  return e;
}

export function InquiryForm({ kind, whatsapp }: { kind: "mayorista" | "contacto"; whatsapp: string }) {
  const fields = kind === "mayorista" ? WHOLESALE : CONTACT;
  const [values, setValues] = useState<Record<string, string>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [state, setState] = useState<"idle" | "sending" | "stored" | "fallback" | "error">("idle");
  const [serverError, setServerError] = useState("");

  const set = (k: string, val: string) => {
    setValues((s) => ({ ...s, [k]: val }));
    if (errors[k]) setErrors((e) => ({ ...e, [k]: "" }));
  };

  const waText = () => {
    const title = kind === "mayorista" ? "Hola Don Armando, quisiera hacer una consulta mayorista." : "Hola Don Armando, quisiera hacer una consulta.";
    const lines = fields.filter((f) => values[f.name]?.trim()).map((f) => `${f.label.replace(" (opcional)", "")}: ${values[f.name].trim()}`);
    return [title, "", ...lines].join("\n");
  };

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const errs = validate(fields, values, kind);
    setErrors(errs);
    if (Object.values(errs).some(Boolean)) {
      const first = fields.find((f) => errs[f.name]);
      if (first) document.getElementById(`f-${first.name}`)?.focus();
      return;
    }
    setState("sending");
    const hp = (e.currentTarget.elements.namedItem("website") as HTMLInputElement | null)?.value;
    const res = await submitInquiry({ type: kind, ...values, website: hp }).catch(() => ({ ok: false as const, error: "No pudimos enviar la consulta." }));
    if (!res.ok) {
      setServerError(res.error);
      setState("error");
    } else setState(res.stored ? "stored" : "fallback");
  };

  if (state === "stored") {
    return (
      <div className="border border-linea bg-white p-10 text-center">
        <CheckCircle2 size={44} strokeWidth={1.2} className="mx-auto text-ciruela" />
        <h3 className="mt-5 font-serif text-3xl text-bordo">¡Gracias por tu consulta!</h3>
        <p className="mx-auto mt-3 max-w-md text-tinta-soft">Recibimos tus datos. Nuestro equipo se va a comunicar con vos a la brevedad.</p>
        <a href={waLink(whatsapp, waText())} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp mt-8">
          <MessageCircle size={16} /> Escribir también por WhatsApp
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
      <div className="hidden" aria-hidden>
        <label>No completar<input name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>
      {fields.map((f) => {
        const id = `f-${f.name}`;
        const err = errors[f.name];
        const common = {
          id,
          name: f.name,
          value: values[f.name] ?? "",
          "aria-invalid": err ? true : undefined,
          "aria-describedby": err ? `${id}-err` : undefined,
          required: f.required,
          className: "field",
        } as const;
        return (
          <div key={f.name} className={f.half ? "" : "sm:col-span-2"}>
            <label htmlFor={id} className="label">
              {f.label} {f.required && <span className="text-ciruela">*</span>}
            </label>
            {f.type === "textarea" ? (
              <textarea {...common} rows={5} maxLength={3000} className="field resize-y" onChange={(e) => set(f.name, e.target.value)} />
            ) : f.type === "select" ? (
              <select {...common} onChange={(e) => set(f.name, e.target.value)}>
                <option value="">Seleccioná una opción</option>
                {f.options!.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            ) : (
              <input {...common} type={f.type ?? "text"} autoComplete={f.autoComplete} placeholder={f.placeholder} onChange={(e) => set(f.name, e.target.value)} />
            )}
            {err && (
              <p id={`${id}-err`} className="mt-1.5 text-xs text-red-700">
                {err}
              </p>
            )}
          </div>
        );
      })}

      <div className="sm:col-span-2">
        {state === "fallback" && (
          <div className="mb-5 border-l-2 border-ciruela bg-rosa-100 p-4 text-sm text-tinta">
            El registro de consultas en línea todavía no está habilitado. Podés enviarnos estos mismos datos por WhatsApp con un clic:
            <a href={waLink(whatsapp, waText())} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp btn-sm mt-3 flex w-fit">
              <MessageCircle size={14} /> Enviar por WhatsApp
            </a>
          </div>
        )}
        {state === "error" && <p className="mb-4 text-sm text-red-700" role="alert">{serverError}</p>}
        <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
          <button type="submit" disabled={state === "sending"} className="btn btn-primary">
            {state === "sending" && <Loader2 size={16} className="animate-spin" />}
            {kind === "mayorista" ? "Solicitar cotización" : "Enviar consulta"}
          </button>
          <p className="text-xs text-tinta-soft">Los campos con * son obligatorios. Usamos tus datos solo para responder tu consulta.</p>
        </div>
      </div>
    </form>
  );
}

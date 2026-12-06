"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { Plus, Trash2, Upload, Loader2, X } from "lucide-react";
import { browserClient } from "@/lib/supabase/browser";
import { STORAGE_BUCKET } from "@/lib/supabase/config";
import type { OptionGroup, Spec } from "@/lib/types";

async function upload(file: File, folder: string): Promise<string> {
  const sb = browserClient();
  const ext = file.name.split(".").pop()?.toLowerCase() || "jpg";
  const path = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
  const { error } = await sb.storage.from(STORAGE_BUCKET).upload(path, file, { cacheControl: "31536000", upsert: false, contentType: file.type });
  if (error) throw error;
  return sb.storage.from(STORAGE_BUCKET).getPublicUrl(path).data.publicUrl;
}

export function ImageField({ name, label, defaultValue, folder }: { name: string; label: string; defaultValue?: string | null; folder: string }) {
  const [url, setUrl] = useState(defaultValue ?? "");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const ref = useRef<HTMLInputElement>(null);
  return (
    <div>
      <p className="label">{label}</p>
      <input type="hidden" name={name} value={url} />
      <div className="flex items-start gap-4">
        <div className="relative grid size-28 shrink-0 place-items-center overflow-hidden border border-dashed border-linea bg-crema text-xs text-tinta-soft">
          {url ? <Image src={url} alt="" fill sizes="112px" className="object-cover" unoptimized /> : "Sin imagen"}
        </div>
        <div className="space-y-2">
          <button type="button" onClick={() => ref.current?.click()} disabled={busy} className="btn btn-outline btn-sm">
            {busy ? <Loader2 size={14} className="animate-spin" /> : <Upload size={14} />} Subir imagen
          </button>
          {url && (
            <button type="button" onClick={() => setUrl("")} className="block text-xs text-tinta-soft underline">Quitar</button>
          )}
          <input value={url} onChange={(e) => setUrl(e.target.value)} placeholder="o pegá una URL" className="field !py-1.5 text-xs" />
          {err && <p className="text-xs text-red-700">{err}</p>}
        </div>
      </div>
      <input
        ref={ref}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/avif"
        className="hidden"
        onChange={async (e) => {
          const f = e.target.files?.[0];
          if (!f) return;
          setBusy(true);
          setErr("");
          try {
            setUrl(await upload(f, folder));
          } catch (x) {
            setErr((x as Error).message || "No se pudo subir la imagen.");
          }
          setBusy(false);
          e.target.value = "";
        }}
      />
    </div>
  );
}

export function GalleryField({ name, defaultValue, folder }: { name: string; defaultValue: string[]; folder: string }) {
  const [list, setList] = useState(defaultValue);
  const [busy, setBusy] = useState(false);
  const ref = useRef<HTMLInputElement>(null);
  return (
    <div>
      <p className="label">Galería (imágenes adicionales)</p>
      <input type="hidden" name={name} value={JSON.stringify(list)} />
      <div className="flex flex-wrap gap-3">
        {list.map((u) => (
          <div key={u} className="relative size-20 overflow-hidden border border-linea">
            <Image src={u} alt="" fill sizes="80px" className="object-cover" unoptimized />
            <button type="button" onClick={() => setList((l) => l.filter((x) => x !== u))} aria-label="Quitar" className="absolute right-0.5 top-0.5 grid size-5 place-items-center bg-white/90 text-tinta">
              <X size={12} />
            </button>
          </div>
        ))}
        <button type="button" onClick={() => ref.current?.click()} disabled={busy} className="grid size-20 place-items-center border border-dashed border-linea text-tinta-soft hover:border-bordo hover:text-bordo">
          {busy ? <Loader2 size={18} className="animate-spin" /> : <Plus size={18} />}
        </button>
      </div>
      <input
        ref={ref}
        type="file"
        multiple
        accept="image/jpeg,image/png,image/webp,image/avif"
        className="hidden"
        onChange={async (e) => {
          const files = Array.from(e.target.files ?? []);
          setBusy(true);
          for (const f of files) {
            try {
              const u = await upload(f, folder);
              setList((l) => [...l, u]);
            } catch {
              /* se ignora el archivo que falla */
            }
          }
          setBusy(false);
          e.target.value = "";
        }}
      />
    </div>
  );
}

export function SpecsEditor({ name, defaultValue }: { name: string; defaultValue: Spec[] }) {
  const [rows, setRows] = useState<Spec[]>(defaultValue.length ? defaultValue : [{ label: "", value: "" }]);
  const clean = rows.filter((r) => r.label.trim() && r.value.trim());
  return (
    <div>
      <input type="hidden" name={name} value={JSON.stringify(clean)} />
      <div className="space-y-2">
        {rows.map((r, i) => (
          <div key={i} className="grid grid-cols-[10rem_1fr_auto] gap-2">
            <input className="field !py-2 text-sm" placeholder="Atributo (p. ej. Formato)" value={r.label} onChange={(e) => setRows((l) => l.map((x, j) => (j === i ? { ...x, label: e.target.value } : x)))} />
            <input className="field !py-2 text-sm" placeholder="Valor (separá alternativas con ·)" value={r.value} onChange={(e) => setRows((l) => l.map((x, j) => (j === i ? { ...x, value: e.target.value } : x)))} />
            <button type="button" onClick={() => setRows((l) => l.filter((_, j) => j !== i))} aria-label="Quitar" className="px-2 text-tinta-soft hover:text-red-700"><Trash2 size={15} /></button>
          </div>
        ))}
      </div>
      <button type="button" onClick={() => setRows((l) => [...l, { label: "", value: "" }])} className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-bordo"><Plus size={14} /> Agregar especificación</button>
    </div>
  );
}

export function OptionsEditor({ name, defaultValue, onChange }: { name: string; defaultValue: OptionGroup[]; onChange?: (g: OptionGroup[]) => void }) {
  type Row = { name: string; type: "color" | "default"; values: string };
  const [rows, setRows] = useState<Row[]>(defaultValue.map((g) => ({ name: g.name, type: g.type ?? "default", values: g.values.join(", ") })));
  const toGroups = (rs: Row[]): OptionGroup[] =>
    rs.filter((r) => r.name.trim() && r.values.trim()).map((r) => ({ name: r.name.trim(), ...(r.type === "color" ? { type: "color" as const } : {}), values: r.values.split(",").map((v) => v.trim()).filter(Boolean) }));
  const set = (rs: Row[]) => {
    setRows(rs);
    onChange?.(toGroups(rs));
  };
  return (
    <div>
      <input type="hidden" name={name} value={JSON.stringify(toGroups(rows))} />
      <p className="mb-3 text-xs text-tinta-soft">Cada grupo es una variante que el cliente elige (p. ej. Gramaje: 70 g, 80 g, 90 g). Separá los valores con comas.</p>
      <div className="space-y-2">
        {rows.map((r, i) => (
          <div key={i} className="grid grid-cols-1 gap-2 border border-linea p-3 sm:grid-cols-[10rem_7rem_1fr_auto]">
            <input className="field !py-2 text-sm" placeholder="Nombre (Gramaje)" value={r.name} onChange={(e) => set(rows.map((x, j) => (j === i ? { ...x, name: e.target.value } : x)))} />
            <select className="field !py-2 text-sm" value={r.type} onChange={(e) => set(rows.map((x, j) => (j === i ? { ...x, type: e.target.value as Row["type"] } : x)))}>
              <option value="default">Chips</option>
              <option value="color">Colores</option>
            </select>
            <input className="field !py-2 text-sm" placeholder="Valores separados por coma" value={r.values} onChange={(e) => set(rows.map((x, j) => (j === i ? { ...x, values: e.target.value } : x)))} />
            <button type="button" onClick={() => set(rows.filter((_, j) => j !== i))} aria-label="Quitar" className="px-2 text-tinta-soft hover:text-red-700"><Trash2 size={15} /></button>
          </div>
        ))}
      </div>
      <button type="button" onClick={() => set([...rows, { name: "", type: "default", values: "" }])} className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-bordo"><Plus size={14} /> Agregar grupo de variantes</button>
    </div>
  );
}

type VRow = { id?: string; attrs: string; price: string; stock: string; active: boolean };

/** Precio y stock por combinación. Atributos en formato "Gramaje=90 g; Presentación=Caja x500". */
export function VariantsEditor({ name, defaultValue }: { name: string; defaultValue: { id: string; attributes: Record<string, string>; price: number | null; stock: number | null; active: boolean }[] }) {
  const [rows, setRows] = useState<VRow[]>(
    defaultValue.map((v) => ({ id: v.id, attrs: Object.entries(v.attributes).map(([k, x]) => `${k}=${x}`).join("; "), price: v.price?.toString() ?? "", stock: v.stock?.toString() ?? "", active: v.active })),
  );
  const out = rows
    .filter((r) => r.attrs.trim())
    .map((r) => {
      const attributes = Object.fromEntries(
        r.attrs
          .split(";")
          .map((p) => p.split("=").map((s) => s.trim()))
          .filter((p) => p.length === 2 && p[0] && p[1]),
      );
      return { id: r.id, name: Object.values(attributes).join(" · "), attributes, price: r.price.trim() ? Number(r.price.replace(",", ".")) : null, stock: r.stock.trim() ? Number(r.stock) : null, active: r.active };
    });
  return (
    <div>
      <input type="hidden" name={name} value={JSON.stringify(out)} />
      <p className="mb-3 text-xs text-tinta-soft">Opcional. Cargá precio o stock para combinaciones específicas. Dejá vacío para mostrar “Consultar precio” y “Disponibilidad a confirmar”.</p>
      <div className="space-y-2">
        {rows.map((r, i) => (
          <div key={i} className="grid grid-cols-2 gap-2 sm:grid-cols-[1fr_7rem_6rem_auto_auto]">
            <input className="field col-span-2 !py-2 text-sm sm:col-span-1" placeholder="Gramaje=90 g; Presentación=Caja x500" value={r.attrs} onChange={(e) => setRows((l) => l.map((x, j) => (j === i ? { ...x, attrs: e.target.value } : x)))} />
            <input className="field !py-2 text-sm" inputMode="decimal" placeholder="Precio" value={r.price} onChange={(e) => setRows((l) => l.map((x, j) => (j === i ? { ...x, price: e.target.value } : x)))} />
            <input className="field !py-2 text-sm" inputMode="numeric" placeholder="Stock" value={r.stock} onChange={(e) => setRows((l) => l.map((x, j) => (j === i ? { ...x, stock: e.target.value } : x)))} />
            <label className="flex items-center gap-1.5 text-xs"><input type="checkbox" checked={r.active} onChange={(e) => setRows((l) => l.map((x, j) => (j === i ? { ...x, active: e.target.checked } : x)))} /> Activa</label>
            <button type="button" onClick={() => setRows((l) => l.filter((_, j) => j !== i))} aria-label="Quitar" className="px-2 text-tinta-soft hover:text-red-700"><Trash2 size={15} /></button>
          </div>
        ))}
      </div>
      <button type="button" onClick={() => setRows((l) => [...l, { attrs: "", price: "", stock: "", active: true }])} className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-bordo"><Plus size={14} /> Agregar precio / stock</button>
    </div>
  );
}

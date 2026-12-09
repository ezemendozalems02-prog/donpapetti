"use client";

import { useActionState, useState } from "react";
import { saveCategory, deleteCategory, type SaveState } from "@/app/admin/actions";
import type { Category } from "@/lib/types";
import { FAMILIES } from "@/lib/catalog/families";
import { Panel } from "./ui";
import { ImageField } from "./fields";
import { SaveBar } from "./SaveBar";

export function CategoryForm({ category: c }: { category?: Category }) {
  const [state, action, pending] = useActionState<SaveState, FormData>(saveCategory, {});
  const [delErr, setDelErr] = useState("");
  return (
    <form action={action}>
      <input type="hidden" name="id" value={c?.id ?? ""} />
      <div className="grid gap-6 xl:grid-cols-[1.6fr_1fr]">
        <Panel title="Datos de la categoría">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2"><label className="label" htmlFor="name">Nombre *</label><input id="name" name="name" required defaultValue={c?.name} className="field" /></div>
            <div><label className="label" htmlFor="slug">URL (slug)</label><input id="slug" name="slug" defaultValue={c?.slug} className="field" /></div>
            <div>
              <label className="label" htmlFor="family">Familia (mega menú)</label>
              <select id="family" name="family" defaultValue={c?.family ?? "papeles"} className="field">
                {FAMILIES.map((f) => <option key={f.slug} value={f.slug}>{f.name}</option>)}
              </select>
            </div>
            <div className="sm:col-span-2"><label className="label" htmlFor="tagline">Bajada corta</label><input id="tagline" name="tagline" defaultValue={c?.tagline} className="field" /></div>
            <div className="sm:col-span-2"><label className="label" htmlFor="description">Descripción</label><textarea id="description" name="description" rows={5} defaultValue={c?.description} className="field" /></div>
            <div><label className="label" htmlFor="number">Número</label><input id="number" name="number" type="number" defaultValue={c?.number ?? 0} className="field" /></div>
            <div><label className="label" htmlFor="position">Orden</label><input id="position" name="position" type="number" defaultValue={c?.position ?? 99} className="field" /></div>
          </div>
        </Panel>
        <div className="space-y-6">
          <Panel title="Estado">
            <label className="flex items-center justify-between text-sm">Activa (visible)<input type="checkbox" name="active" defaultChecked={c?.active ?? true} className="size-4 accent-[var(--color-bordo)]" /></label>
          </Panel>
          <Panel title="Imagen de opciones">
            <ImageField name="options_image" label="Imagen con todas las opciones de la categoría" defaultValue={c?.options_image} folder={`categorias/${c?.slug ?? "nuevas"}`} />
            <p className="mt-2 text-xs text-tinta-soft">Se muestra completa cuando el cliente entra en la categoría.</p>
          </Panel>
          <Panel title="Imagen">
            <ImageField name="image" label="Imagen representativa" defaultValue={c?.image} folder={`categorias/${c?.slug ?? "nuevas"}`} />
            <div className="mt-4 grid grid-cols-2 gap-3">
              <div><label className="label" htmlFor="art">Ilustración</label><input id="art" name="art" defaultValue={c?.art ?? "sheet"} className="field" /></div>
              <div><label className="label" htmlFor="accent">Color de acento</label><input id="accent" name="accent" defaultValue={c?.accent ?? "#642C42"} className="field" /></div>
            </div>
          </Panel>
        </div>
      </div>
      <SaveBar
        state={state}
        pending={pending}
        label={c ? "Guardar cambios" : "Crear categoría"}
        extra={
          c && (
            <span className="flex items-center gap-3">
              {delErr && <span className="text-sm text-red-700">{delErr}</span>}
              <button type="button" className="text-sm text-red-700 underline" onClick={async () => { if (confirm(`¿Eliminar la categoría “${c.name}”?`)) { const r = await deleteCategory(c.id); if (r?.error) setDelErr(r.error); } }}>Eliminar</button>
            </span>
          )
        }
      />
    </form>
  );
}

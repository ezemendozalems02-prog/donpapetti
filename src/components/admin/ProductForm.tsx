"use client";

import { useActionState, useState } from "react";
import Link from "next/link";
import { saveProduct, deleteProduct, type SaveState } from "@/app/admin/actions";
import type { Category, OptionRule, Product } from "@/lib/types";
import { Panel } from "./ui";
import { GalleryField, ImageField, OptionsEditor, SpecsEditor, VariantsEditor } from "./fields";
import { SaveBar } from "./SaveBar";

const ARTS = ["wrap", "wrap-xmas", "sheet", "sheet-pattern", "card-duo", "envelope", "envelope-pattern", "kraft", "notes", "ream", "metallic", "labels"];

export function ProductForm({ product, categories }: { product?: Product; categories: Category[] }) {
  const [state, action, pending] = useActionState<SaveState, FormData>(saveProduct, {});
  const [rulesText, setRulesText] = useState(JSON.stringify(product?.rules ?? [], null, 2));
  let rulesValid = true;
  let rules: OptionRule[] = [];
  try {
    rules = JSON.parse(rulesText || "[]");
  } catch {
    rulesValid = false;
  }
  const p = product;
  const folder = `productos/${p?.slug ?? "nuevos"}`;

  return (
    <form action={action}>
      <input type="hidden" name="id" value={p?.id ?? ""} />
      <input type="hidden" name="rules" value={JSON.stringify(rulesValid ? rules : p?.rules ?? [])} />
      <div className="grid gap-6 xl:grid-cols-[1.6fr_1fr]">
        <div className="space-y-6">
          <Panel title="Información principal">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="label" htmlFor="name">Nombre *</label>
                <input id="name" name="name" required defaultValue={p?.name} className="field" />
              </div>
              <div>
                <label className="label" htmlFor="code">Código</label>
                <input id="code" name="code" defaultValue={p?.code ?? ""} className="field" />
              </div>
              <div>
                <label className="label" htmlFor="category_id">Categoría *</label>
                <select id="category_id" name="category_id" required defaultValue={p?.category_id ?? ""} className="field">
                  <option value="">Seleccionar…</option>
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="label" htmlFor="slug">URL (slug)</label>
                <div className="flex items-center gap-2 text-sm text-tinta-soft">/producto/<input id="slug" name="slug" defaultValue={p?.slug} placeholder="se genera automáticamente" className="field" /></div>
              </div>
              <div className="sm:col-span-2">
                <label className="label" htmlFor="short_description">Descripción breve</label>
                <textarea id="short_description" name="short_description" rows={2} defaultValue={p?.short_description} className="field" />
              </div>
              <div className="sm:col-span-2">
                <label className="label" htmlFor="description">Descripción completa</label>
                <textarea id="description" name="description" rows={6} defaultValue={p?.description} className="field" />
              </div>
              <div>
                <label className="label" htmlFor="highlights">Características principales (una por línea)</label>
                <textarea id="highlights" name="highlights" rows={5} defaultValue={p?.highlights.join("\n")} className="field" />
              </div>
              <div>
                <label className="label" htmlFor="uses">Usos recomendados (uno por línea)</label>
                <textarea id="uses" name="uses" rows={5} defaultValue={p?.uses.join("\n")} className="field" />
              </div>
            </div>
          </Panel>

          <Panel title="Especificaciones técnicas">
            <SpecsEditor name="specifications" defaultValue={p?.specifications ?? []} />
          </Panel>

          <Panel title="Variantes que elige el cliente">
            <OptionsEditor name="options" defaultValue={p?.options ?? []} />
            <details className="mt-6">
              <summary className="cursor-pointer text-xs font-semibold text-tinta-soft">Reglas de combinación (avanzado)</summary>
              <p className="mt-2 text-xs text-tinta-soft">JSON. Ej.: <code>{`[{"if":{"Gramaje":["120 g"]},"then":{"Presentación":["Caja x250"]}}]`}</code></p>
              <textarea value={rulesText} onChange={(e) => setRulesText(e.target.value)} rows={6} aria-invalid={!rulesValid} className="field mt-2 font-mono text-xs" />
              {!rulesValid && <p className="mt-1 text-xs text-red-700">JSON inválido: se conservarán las reglas anteriores.</p>}
            </details>
          </Panel>

          <Panel title="Precios y stock por variante">
            <VariantsEditor name="variants" defaultValue={p?.variants ?? []} />
          </Panel>
        </div>

        <div className="space-y-6">
          <Panel title="Estado">
            <label className="flex items-center justify-between py-1 text-sm">Activo (visible en el sitio)<input type="checkbox" name="active" defaultChecked={p?.active ?? true} className="size-4 accent-[var(--color-bordo)]" /></label>
            <label className="flex items-center justify-between py-1 text-sm">Destacado en el inicio<input type="checkbox" name="featured" defaultChecked={p?.featured} className="size-4 accent-[var(--color-bordo)]" /></label>
            <div className="mt-3">
              <label className="label" htmlFor="position">Orden dentro de la categoría</label>
              <input id="position" name="position" type="number" defaultValue={p?.position ?? 0} className="field" />
            </div>
          </Panel>

          <Panel title="Imágenes">
            <div className="space-y-6">
              <ImageField name="image" label="Fotografía principal" defaultValue={p?.image} folder={folder} />
              <GalleryField name="gallery" defaultValue={p?.gallery ?? []} folder={folder} />
            </div>
          </Panel>

          <Panel title="Ilustración de respaldo y agrupación">
            <p className="mb-4 text-xs text-tinta-soft">Se usa una ilustración mientras no haya fotografía.</p>
            <div className="space-y-4">
              <div>
                <label className="label" htmlFor="art">Tipo de ilustración</label>
                <select id="art" name="art" defaultValue={p?.art ?? "sheet"} className="field">
                  {ARTS.map((a) => <option key={a}>{a}</option>)}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="label" htmlFor="swatch">Color principal</label>
                  <input id="swatch" name="swatch" defaultValue={p?.swatch ?? ""} placeholder="#642C42" className="field" />
                </div>
                <div>
                  <label className="label" htmlFor="palette">Paleta</label>
                  <input id="palette" name="palette" defaultValue={p?.palette?.join(", ")} placeholder="#hex, #hex" className="field" />
                </div>
              </div>
              <div>
                <label className="label" htmlFor="group_key">Grupo (otros colores / modelos)</label>
                <input id="group_key" name="group_key" defaultValue={p?.group ?? ""} className="field" />
              </div>
              <div>
                <label className="label" htmlFor="tags">Palabras clave para el buscador</label>
                <input id="tags" name="tags" defaultValue={p?.tags.join(", ")} className="field" />
              </div>
            </div>
          </Panel>
        </div>
      </div>
      <SaveBar
        state={state}
        pending={pending}
        label={p ? "Guardar cambios" : "Crear producto"}
        extra={
          p && (
            <div className="flex items-center gap-4">
              <Link href={`/producto/${p.slug}`} target="_blank" className="text-sm text-bordo underline">Ver en el sitio</Link>
              <button type="button" onClick={async () => { if (confirm(`¿Eliminar “${p.name}”? Esta acción no se puede deshacer.`)) await deleteProduct(p.id); }} className="text-sm text-red-700 underline">Eliminar</button>
            </div>
          )
        }
      />
    </form>
  );
}

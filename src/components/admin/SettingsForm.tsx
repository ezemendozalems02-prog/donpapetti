"use client";

import { useActionState } from "react";
import { saveSettings, type SaveState } from "@/app/admin/actions";
import { SETTINGS_FIELDS } from "@/lib/settings";
import type { SiteSettings } from "@/lib/types";
import { Panel } from "./ui";
import { ImageField } from "./fields";
import { SaveBar } from "./SaveBar";

const IMAGE_KEYS = new Set(["logo_url", "hero_image", "about_image"]);

export function SettingsForm({ values }: { values: SiteSettings }) {
  const [state, action, pending] = useActionState<SaveState, FormData>(saveSettings, {});
  const groups = [...new Set(SETTINGS_FIELDS.map((f) => f.group))];
  return (
    <form action={action} className="space-y-6">
      {groups.map((g) => (
        <Panel key={g} title={g}>
          <div className="grid gap-5 md:grid-cols-2">
            {SETTINGS_FIELDS.filter((f) => f.group === g).map((f) => (
              <div key={f.key} className={f.multiline ? "md:col-span-2" : ""}>
                {IMAGE_KEYS.has(f.key) ? (
                  <ImageField name={f.key} label={f.label} defaultValue={values[f.key]} folder="sitio" />
                ) : (
                  <>
                    <label className="label" htmlFor={f.key}>{f.label}</label>
                    {f.multiline ? <textarea id={f.key} name={f.key} rows={3} defaultValue={values[f.key]} className="field" /> : <input id={f.key} name={f.key} defaultValue={values[f.key]} className="field" />}
                  </>
                )}
                {f.hint && <p className="mt-1 text-xs text-tinta-soft">{f.hint}</p>}
              </div>
            ))}
          </div>
        </Panel>
      ))}
      <SaveBar state={state} pending={pending} />
    </form>
  );
}

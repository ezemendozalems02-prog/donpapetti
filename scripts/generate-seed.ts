/**
 * Genera supabase/seed.sql con el inventario inicial del relevamiento.
 * Uso: npm run db:seed-sql   (luego ejecutar el archivo en el SQL Editor de Supabase)
 */
import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { SEED_CATEGORIES, SEED_PRODUCTS } from "../src/lib/catalog/seed";

const q = (v: unknown): string => {
  if (v === null || v === undefined) return "null";
  if (typeof v === "boolean") return v ? "true" : "false";
  if (typeof v === "number") return String(v);
  if (typeof v === "object") return `'${JSON.stringify(v).replace(/'/g, "''")}'::jsonb`;
  return `'${String(v).replace(/'/g, "''")}'`;
};

const lines: string[] = ["-- Generado por scripts/generate-seed.ts — inventario inicial Don Papetti", "begin;", ""];

for (const c of SEED_CATEGORIES) {
  lines.push(
    `insert into public.categories (id, slug, name, family, number, tagline, description, image, art, accent, position, active) values (${[c.id, c.slug, c.name, c.family, c.number, c.tagline, c.description, c.image, c.art, c.accent, c.position, c.active].map(q).join(", ")}) on conflict (id) do update set slug = excluded.slug, name = excluded.name, family = excluded.family, number = excluded.number, tagline = excluded.tagline, description = excluded.description, art = excluded.art, accent = excluded.accent, position = excluded.position;`,
  );
}
lines.push("");
for (const p of SEED_PRODUCTS) {
  const cols = ["id", "category_id", "name", "slug", "code", "short_description", "description", "highlights", "uses", "specifications", "options", "rules", "swatch", "palette", "art", "image", "gallery", "tags", "group_key", "featured", "active", "position"];
  const vals = [p.id, p.category_id, p.name, p.slug, p.code, p.short_description, p.description, p.highlights, p.uses, p.specifications, p.options, p.rules, p.swatch, p.palette, p.art, p.image, p.gallery, p.tags, p.group, p.featured, p.active, p.position];
  lines.push(`insert into public.products (${cols.join(", ")}) values (${vals.map(q).join(", ")}) on conflict (id) do nothing;`);
}
lines.push("", "commit;", "");
const out = join(process.cwd(), "supabase", "seed.sql");
writeFileSync(out, lines.join("\n"), "utf8");
console.log(`seed.sql: ${SEED_CATEGORIES.length} categorías, ${SEED_PRODUCTS.length} productos → ${out}`);

export function SetupNotice() {
  return (
    <div className="mt-4 space-y-3 text-sm leading-relaxed text-tinta">
      <p className="border-l-2 border-ciruela bg-rosa-100 p-3">Supabase todavía no está configurado. El sitio funciona con el catálogo inicial incluido en el código, pero el panel necesita la base de datos.</p>
      <ol className="list-decimal space-y-1.5 pl-5 text-tinta-soft">
        <li>Creá un proyecto en Supabase.</li>
        <li>Ejecutá <code>supabase/migrations/0001_schema.sql</code> y luego <code>supabase/seed.sql</code> en el SQL Editor.</li>
        <li>Cargá <code>NEXT_PUBLIC_SUPABASE_URL</code> y <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code> en <code>.env.local</code> (y en Vercel).</li>
        <li>Creá tu usuario en Authentication y agregalo a la tabla <code>admins</code>.</li>
      </ol>
      <p className="text-tinta-soft">Los pasos completos están en el README.</p>
    </div>
  );
}

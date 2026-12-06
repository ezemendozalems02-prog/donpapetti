import { redirect } from "next/navigation";
import { Logo } from "@/components/layout/Logo";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { getAdmin } from "@/lib/admin";
import { LoginForm } from "@/components/admin/LoginForm";
import { SetupNotice } from "@/components/admin/SetupNotice";

export default async function LoginPage({ searchParams }: PageProps<"/admin/login">) {
  const sp = await searchParams;
  const session = isSupabaseConfigured ? await getAdmin() : null;
  if (session?.isAdmin) redirect(typeof sp.next === "string" && sp.next.startsWith("/admin") ? sp.next : "/admin");
  return (
    <div className="paper-texture flex min-h-screen items-center justify-center p-5">
      <div className="w-full max-w-md">
        <div className="flex justify-center"><Logo /></div>
        <div className="mt-10 bg-white p-8 shadow-[var(--shadow-paper)]">
          <h1 className="font-serif text-3xl text-bordo">Panel administrativo</h1>
          {!isSupabaseConfigured ? (
            <SetupNotice />
          ) : (
            <>
              <p className="mt-2 text-sm text-tinta-soft">Ingresá con tu cuenta de administrador.</p>
              {(sp.error === "no-admin" || (session && !session.isAdmin)) && (
                <p className="mt-4 border-l-2 border-red-700 bg-red-50 p-3 text-sm text-red-800">Tu usuario no tiene permisos de administrador. Pedí que lo agreguen a la tabla <code>admins</code>.</p>
              )}
              <LoginForm next={typeof sp.next === "string" ? sp.next : "/admin"} />
            </>
          )}
        </div>
      </div>
    </div>
  );
}

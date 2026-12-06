"use client";

import { useEffect } from "react";
import { Loader2 } from "lucide-react";
import { useToast } from "../ui/Toaster";
import type { SaveState } from "@/app/admin/actions";

export function SaveBar({ state, pending, label = "Guardar cambios", extra }: { state: SaveState; pending: boolean; label?: string; extra?: React.ReactNode }) {
  const toast = useToast();
  useEffect(() => {
    if (state.ok) toast({ title: "Cambios guardados" });
    if (state.error) toast({ title: "No se pudo guardar", body: state.error, tone: "error" });
  }, [state, toast]);
  return (
    <div className="sticky bottom-0 z-10 -mx-4 mt-8 flex flex-wrap items-center gap-3 border-t border-linea bg-white/95 px-4 py-4 backdrop-blur md:-mx-8 md:px-8">
      <button type="submit" disabled={pending} className="btn btn-primary">
        {pending && <Loader2 size={15} className="animate-spin" />} {label}
      </button>
      {state.error && <p className="text-sm text-red-700">{state.error}</p>}
      <div className="ml-auto">{extra}</div>
    </div>
  );
}

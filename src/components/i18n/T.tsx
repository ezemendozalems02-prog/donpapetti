"use client";

import type { ReactNode } from "react";
import type { Vars } from "@/lib/i18n/translate";
import { useLang, useT } from "./LanguageProvider";

/**
 * Traduce un texto escrito en español. Sirve también en componentes de servidor.
 * `es` permite mostrar en español un marcado distinto (por ejemplo, con cursivas).
 */
export function T({ children, v, es }: { children: ReactNode; v?: Vars; es?: ReactNode }) {
  const { lang } = useLang();
  const t = useT();
  if (es !== undefined && lang === "es") return es;
  return typeof children === "string" ? t(children, v) : children;
}

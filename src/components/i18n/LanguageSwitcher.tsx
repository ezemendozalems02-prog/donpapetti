"use client";

import { Languages } from "lucide-react";
import { useLang } from "./LanguageProvider";

export function LanguageSwitcher() {
  const { lang, setLang } = useLang();
  const next = lang === "es" ? "zh" : "es";
  return (
    <button
      type="button"
      onClick={() => setLang(next)}
      lang={next === "zh" ? "zh-CN" : "es-AR"}
      aria-label={next === "zh" ? "切换到中文" : "Cambiar a español"}
      className="inline-flex h-11 shrink-0 items-center gap-1.5 px-1.5 sm:px-2 text-[0.8rem] font-semibold text-tinta transition-colors hover:text-bordo"
    >
      <Languages size={17} strokeWidth={1.6} className="hidden sm:block" />
      {next === "zh" ? (
        "中文"
      ) : (
        <>
          <span className="sm:hidden">ES</span>
          <span className="hidden sm:inline">Español</span>
        </>
      )}
    </button>
  );
}

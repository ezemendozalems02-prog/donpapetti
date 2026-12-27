"use client";

import { createContext, useCallback, useContext, useEffect, useSyncExternalStore, type ReactNode } from "react";
import { translate, type Lang, type Vars } from "@/lib/i18n/translate";

const KEY = "dp-lang";
const EVENT = "dp-lang-change";

// Respaldo en memoria por si el navegador bloquea localStorage.
let current: Lang | null = null;

function read(): Lang {
  if (current) return current;
  try {
    return localStorage.getItem(KEY) === "zh" ? "zh" : "es";
  } catch {
    return "es";
  }
}

function subscribe(onChange: () => void) {
  const onStorage = () => {
    current = null;
    onChange();
  };
  window.addEventListener(EVENT, onChange);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(EVENT, onChange);
    window.removeEventListener("storage", onStorage);
  };
}

const LanguageContext = createContext<Lang>("es");

/**
 * El HTML se genera siempre en español (mantiene ISR y SEO);
 * el idioma elegido se aplica en el navegador.
 */
export function LanguageProvider({ children }: { children: ReactNode }) {
  const lang = useSyncExternalStore(subscribe, read, () => "es" as const);

  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "es-AR";
  }, [lang]);

  return <LanguageContext.Provider value={lang}>{children}</LanguageContext.Provider>;
}

export function useLang() {
  const lang = useContext(LanguageContext);
  const setLang = useCallback((next: Lang) => {
    current = next;
    try {
      localStorage.setItem(KEY, next);
    } catch {}
    window.dispatchEvent(new Event(EVENT));
  }, []);
  return { lang, setLang };
}

export function useT() {
  const lang = useContext(LanguageContext);
  return useCallback((text: string, vars?: Vars) => translate(lang, text, vars), [lang]);
}

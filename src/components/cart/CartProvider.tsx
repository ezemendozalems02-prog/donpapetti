"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { CartItem } from "@/lib/cart-types";

const KEY = "dp-cart-v1";

type CartCtx = {
  items: CartItem[];
  count: number;
  ready: boolean;
  bump: number;
  add: (item: CartItem) => void;
  setQty: (key: string, qty: number) => void;
  remove: (key: string) => void;
  clear: () => void;
};

const Ctx = createContext<CartCtx | null>(null);

export function useCart() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useCart fuera de CartProvider");
  return c;
}

function read(): CartItem[] {
  try {
    const raw = localStorage.getItem(KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [ready, setReady] = useState(false);
  const [bump, setBump] = useState(0);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- carga inicial desde localStorage
    setItems(read());
    setReady(true);
    const onStorage = (e: StorageEvent) => e.key === KEY && setItems(read());
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const persist = useCallback((next: CartItem[]) => {
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
    } catch {
      /* almacenamiento lleno o bloqueado */
    }
    return next;
  }, []);

  const add = useCallback(
    (item: CartItem) => {
      setItems((prev) => {
        const found = prev.find((p) => p.key === item.key);
        const next = found ? prev.map((p) => (p.key === item.key ? { ...p, quantity: Math.min(9999, p.quantity + item.quantity) } : p)) : [...prev, item];
        return persist(next);
      });
      setBump((b) => b + 1);
    },
    [persist],
  );

  const setQty = useCallback(
    (key: string, qty: number) => setItems((prev) => persist(prev.map((p) => (p.key === key ? { ...p, quantity: Math.max(1, Math.min(9999, Math.round(qty) || 1)) } : p)))),
    [persist],
  );
  const remove = useCallback((key: string) => setItems((prev) => persist(prev.filter((p) => p.key !== key))), [persist]);
  const clear = useCallback(() => setItems(persist([])), [persist]);

  const value = useMemo(
    () => ({ items, count: items.reduce((s, i) => s + i.quantity, 0), ready, bump, add, setQty, remove, clear }),
    [items, ready, bump, add, setQty, remove, clear],
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

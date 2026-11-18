import { createContext, useContext, useEffect, useMemo, useState, ReactNode } from "react";
import { products } from "./data";

export type Line = { pid: string; colour: string; size: string; qty: number };

type Ctx = {
  lines: Line[];
  count: number;
  subtotal: number;
  add: (l: Line) => void;
  setQty: (i: number, qty: number) => void;
  remove: (i: number) => void;
  clear: () => void;
};

const CartCtx = createContext<Ctx>(null!);
const KEY = "umey-brand-demo-cart";

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<Line[]>(() => {
    try {
      return JSON.parse(localStorage.getItem(KEY) || "[]");
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(lines));
    } catch {
      /* demo only */
    }
  }, [lines]);

  const value = useMemo<Ctx>(
    () => ({
      lines,
      count: lines.reduce((n, l) => n + l.qty, 0),
      subtotal: lines.reduce((s, l) => s + l.qty * (products.find((p) => p.id === l.pid)?.price ?? 0), 0),
      add: (l) =>
        setLines((prev) => {
          const i = prev.findIndex((x) => x.pid === l.pid && x.colour === l.colour && x.size === l.size);
          if (i === -1) return [...prev, l];
          return prev.map((x, j) => (j === i ? { ...x, qty: x.qty + l.qty } : x));
        }),
      setQty: (i, qty) => setLines((prev) => prev.map((x, j) => (j === i ? { ...x, qty: Math.max(1, qty) } : x))),
      remove: (i) => setLines((prev) => prev.filter((_, j) => j !== i)),
      clear: () => setLines([]),
    }),
    [lines]
  );

  return <CartCtx.Provider value={value}>{children}</CartCtx.Provider>;
}
export const useCart = () => useContext(CartCtx);

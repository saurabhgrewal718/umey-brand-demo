import { createContext, useContext, useEffect, useMemo, useState, ReactNode } from "react";

// The Umey Closet: pieces someone has saved, kept in this browser for the demo. In Shopify this becomes the customer's wishlist.
type Ctx = { ids: string[]; has: (id: string) => boolean; toggle: (id: string) => void };

const ClosetCtx = createContext<Ctx>(null!);
const KEY = "umey-brand-demo-closet";

export function ClosetProvider({ children }: { children: ReactNode }) {
  const [ids, setIds] = useState<string[]>(() => {
    try {
      return JSON.parse(localStorage.getItem(KEY) || "[]");
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(ids));
    } catch {
      /* demo only */
    }
  }, [ids]);

  const value = useMemo<Ctx>(
    () => ({
      ids,
      has: (id) => ids.includes(id),
      toggle: (id) => setIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id])),
    }),
    [ids]
  );

  return <ClosetCtx.Provider value={value}>{children}</ClosetCtx.Provider>;
}
export const useCloset = () => useContext(ClosetCtx);

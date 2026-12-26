import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

import { addLine, cartTotals, removeLine, setLineQty, type CartLine } from "@/lib/cart-math";
import { getProduct, type Product } from "@/lib/products";

const STORAGE_KEY = "timepro-cart";

type CartItem = { product: Product; qty: number };

type CartContextValue = {
  items: CartItem[];
  count: number;
  subtotal: number;
  mrpTotal: number;
  savings: number;
  add: (slug: string, qty?: number) => void;
  setQty: (slug: string, qty: number) => void;
  remove: (slug: string) => void;
  clear: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

function readStored(): CartLine[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (l): l is CartLine =>
        typeof l === "object" && l !== null && typeof l.slug === "string" && typeof l.qty === "number" && !!getProduct(l.slug),
    );
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLines(readStored());
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
    } catch {
      // Storage can be unavailable (private mode); the cart still works for this visit.
    }
  }, [lines, loaded]);

  const add = useCallback((slug: string, qty = 1) => setLines((prev) => addLine(prev, slug, qty)), []);
  const setQty = useCallback((slug: string, qty: number) => setLines((prev) => setLineQty(prev, slug, qty)), []);
  const remove = useCallback((slug: string) => setLines((prev) => removeLine(prev, slug)), []);
  const clear = useCallback(() => setLines([]), []);

  const value = useMemo<CartContextValue>(() => {
    const items = lines.flatMap((l) => {
      const product = getProduct(l.slug);
      return product ? [{ product, qty: l.qty }] : [];
    });
    const totals = cartTotals(items.map((i) => ({ price: i.product.price, mrp: i.product.mrp, qty: i.qty })));
    return { items, ...totals, add, setQty, remove, clear };
  }, [lines, add, setQty, remove, clear]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}

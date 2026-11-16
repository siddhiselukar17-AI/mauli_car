"use client";
import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { Product } from "../lib/api";
type Line = { product: Product; quantity: number };
type Cart = {
  items: Line[];
  add: (p: Product) => void;
  remove: (id: string) => void;
  setQuantity: (id: string, q: number) => void;
  clear: () => void;
  subtotal: number;
};
const CartContext = createContext<Cart | null>(null);
export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<Line[]>([]);
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => {
    try {
      setItems(JSON.parse(localStorage.getItem("ff-cart") || "[]"));
    } catch {
    } finally {
      setHydrated(true);
    }
  }, []);
  useEffect(() => {
    if (hydrated) localStorage.setItem("ff-cart", JSON.stringify(items));
  }, [items, hydrated]);
  const value = useMemo(
    () => ({
      items,
      add: (product: Product) =>
        setItems((x) => {
          const f = x.find((i) => i.product._id === product._id);
          return f
            ? x.map((i) =>
                i.product._id === product._id
                  ? { ...i, quantity: i.quantity + 1 }
                  : i,
              )
            : [...x, { product, quantity: 1 }];
        }),
      remove: (id: string) =>
        setItems((x) => x.filter((i) => i.product._id !== id)),
      setQuantity: (id: string, q: number) =>
        setItems((x) =>
          q < 1
            ? x.filter((i) => i.product._id !== id)
            : x.map((i) => (i.product._id === id ? { ...i, quantity: q } : i)),
        ),
      clear: () => setItems([]),
      subtotal: items.reduce((s, i) => s + i.quantity * i.product.price, 0),
    }),
    [items],
  );
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
export const useCart = () => {
  const c = useContext(CartContext);
  if (!c) throw new Error("CartProvider missing");
  return c;
};

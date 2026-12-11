import { createContext, useContext, useEffect, useState } from "react";
import { products } from "./content";
import { load, save } from "./storage";

const CartContext = createContext(null);
export const useCart = () => useContext(CartContext);
export const MAX_QTY = 10;

// drop anything saved earlier that is no longer for sale
const clean = (saved) =>
  Object.fromEntries(
    Object.entries(saved || {}).filter(
      ([id, qty]) => Number.isInteger(qty) && qty > 0 && qty <= MAX_QTY && products.some((p) => p.id === id && !p.soldOut)
    )
  );

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => clean(load("tbm-cart")));
  useEffect(() => save("tbm-cart", cart), [cart]);

  const setQty = (id, qty) =>
    setCart((c) => {
      const next = { ...c };
      if (qty <= 0) delete next[id];
      else next[id] = Math.min(qty, MAX_QTY);
      return next;
    });

  const lines = products.filter((p) => cart[p.id]).map((p) => ({ ...p, qty: cart[p.id] }));
  const value = {
    lines,
    count: lines.reduce((n, l) => n + l.qty, 0),
    total: lines.reduce((n, l) => n + l.qty * l.price, 0),
    qtyOf: (id) => cart[id] || 0,
    add: (id) => setQty(id, (cart[id] || 0) + 1),
    setQty,
    clear: () => setCart({}),
  };
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export const label = (p) => (p.year ? (p.tier ? `${p.month} ${p.year} (${p.tier.split(" · ")[0]})` : `${p.month} ${p.year} edition`) : p.name);

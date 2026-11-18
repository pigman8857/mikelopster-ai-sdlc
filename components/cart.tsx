"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { formatPrice } from "@/lib/products";

type Cart = { count: number; total: number; add: (quantity: number, price: number) => void };

const CartContext = createContext<Cart | null>(null);

// ponytail: cart lives in memory and resets on reload, persist it when checkout exists.
export function CartProvider({ children }: { children: ReactNode }) {
  const [{ count, total }, setCart] = useState({ count: 0, total: 0 });
  const add = (quantity: number, price: number) =>
    setCart((cart) => ({ count: cart.count + quantity, total: cart.total + quantity * price }));

  return <CartContext value={{ count, total, add }}>{children}</CartContext>;
}

export function useCart() {
  const cart = useContext(CartContext);
  if (!cart) throw new Error("useCart must be used inside CartProvider");
  return cart;
}

export function CartSummary() {
  const { count, total } = useCart();

  return (
    <div className="flex items-center gap-3" aria-label={`Cart: ${count} items, ${formatPrice(total)}`} role="status">
      <span className="relative text-xl" aria-hidden="true">
        🛒
        <span className="ds-badge-count absolute -top-1.5 -right-2.5 min-w-4 text-center">{count}</span>
      </span>
      <span aria-hidden="true">
        <span className="ds-caption-text block">Your Cart</span>
        <strong className="t-nav-link block">{formatPrice(total)}</strong>
      </span>
    </div>
  );
}

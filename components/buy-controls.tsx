"use client";

import { useState } from "react";
import { formatPrice, type Product } from "@/lib/products";
import { Button } from "./button";
import { useCart } from "./cart";
import { QuantityStepper } from "./quantity-stepper";

export function BuyControls({ product }: { product: Product }) {
  const { add } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState("");

  function addToCart() {
    add(quantity, product.price);
    setMessage(`Added ${quantity} to your cart`);
    setQuantity(1);
  }

  return (
    <div className="grid gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <QuantityStepper value={quantity} onChange={(value) => { setQuantity(value); setMessage(""); }} />
        <span className="ds-caption-text">Total: {formatPrice(quantity * product.price)}</span>
      </div>
      <Button type="button" className="w-full" onClick={addToCart}>Add To Cart</Button>
      <p role="status" className="t-body-sm min-h-[18px] text-(--c-ink-soft)">{message}</p>
    </div>
  );
}

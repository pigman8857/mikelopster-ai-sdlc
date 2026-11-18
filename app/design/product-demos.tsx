"use client";

import { useState } from "react";
import { Breadcrumb } from "@/components/breadcrumb";
import { CartProvider, CartSummary } from "@/components/cart";
import { Price, SaleBadge } from "@/components/price";
import { ProductCard } from "@/components/product-card";
import { QuantityStepper } from "@/components/quantity-stepper";
import { Rating } from "@/components/rating";
import { WishlistButton } from "@/components/wishlist-button";
import { products } from "@/lib/products";

const [deal, regular] = products;

export function ProductCardDemo() {
  return (
    <CartProvider>
      <div className="mb-8 rounded-sm bg-(--c-band) p-6">
        <div className="mb-4"><CartSummary /></div>
        <div className="grid items-start gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <ProductCard product={deal} active />
          <ProductCard product={deal} />
        </div>
      </div>
    </CartProvider>
  );
}

export function ProductDetailDemo() {
  const [quantity, setQuantity] = useState(1);

  return (
    <div className="mb-4 grid gap-4 rounded-sm border border-(--c-hairline) p-6">
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: deal.category, href: "/#categories" }, { label: deal.name }]} />
      <div className="flex flex-wrap items-center gap-6">
        <Rating rating={deal.rating} reviews={deal.reviews} />
        <SaleBadge product={deal} />
        <Price product={deal} large />
        <Price product={regular} large />
        <QuantityStepper value={quantity} onChange={setQuantity} />
        <WishlistButton name={deal.name} />
      </div>
    </div>
  );
}

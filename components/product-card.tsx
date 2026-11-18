"use client";

import Link from "next/link";
import { useState } from "react";
import type { Product } from "@/lib/products";
import { BuyControls } from "./buy-controls";
import { Price, SaleBadge } from "./price";
import { Rating } from "./rating";
import { WishlistButton } from "./wishlist-button";

type ProductCardProps = {
  product: Product;
  active?: boolean;
  onActivate?: () => void;
};

export function ProductCard({ product, active = false, onActivate }: ProductCardProps) {
  return (
    <article
      className={`ds-product-card relative ${active ? "shadow-(--shadow-raised)" : ""}`}
      onPointerEnter={onActivate}
      onFocus={onActivate}
    >
      <SaleBadge product={product} className="absolute top-2.5 left-2.5" />
      <WishlistButton name={product.name} className="absolute top-2 right-2" />
      <div className="emoji my-4 text-center text-[76px] leading-[1.3]" role="img" aria-label={product.name}>{product.emoji}</div>
      <p className="t-button-sm">{product.brand}</p>
      <Link href={`/products/${product.slug}`} className="ds-product-name block hover:underline">{product.name}</Link>
      <Rating rating={product.rating} reviews={product.reviews} />
      <p className="ds-caption-text">{product.unit}</p>
      <div className="mt-1.5"><Price product={product} /></div>
      {active && <div className="mt-3"><BuyControls product={product} /></div>}
    </article>
  );
}

/** Keeps exactly one expanded card, following pointer and keyboard focus. */
export function ProductRow({ products }: { products: Product[] }) {
  const [activeSlug, setActiveSlug] = useState(products[0]?.slug);

  return (
    <div className="-m-3 grid auto-cols-[minmax(240px,1fr)] grid-flow-col items-start gap-4 overflow-x-auto p-3">
      {products.map((product) => (
        <ProductCard
          key={product.slug}
          product={product}
          active={product.slug === activeSlug}
          onActivate={() => setActiveSlug(product.slug)}
        />
      ))}
    </div>
  );
}

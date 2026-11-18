"use client";

import { useState } from "react";

export function WishlistButton({ name, className = "" }: { name: string; className?: string }) {
  const [saved, setSaved] = useState(false);

  return (
    <button
      type="button"
      aria-pressed={saved}
      aria-label={`Save ${name} to wishlist`}
      className={`ds-wishlist-button cursor-pointer ${className}`}
      onClick={() => setSaved(!saved)}
    >
      {saved ? "♥" : "♡"}
    </button>
  );
}

import type { ReactNode } from "react";
import { CartProvider } from "@/components/cart";
import { SiteHeader } from "@/components/site-header";

export default function ProductsLayout({ children }: { children: ReactNode }) {
  return (
    <CartProvider>
      <SiteHeader />
      <main className="flex-1">{children}</main>
    </CartProvider>
  );
}

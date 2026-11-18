import type { Preview } from "@storybook/nextjs-vite";
import { Mulish } from "next/font/google";
import { CartProvider } from "../components/cart";
import "../app/globals.css";

const mulish = Mulish({ subsets: ["latin"] });

const preview: Preview = {
  // CartProvider because SiteHeader and an active ProductCard call useCart
  decorators: [(Story) => <CartProvider><div className={mulish.className}><Story /></div></CartProvider>],
};

export default preview;

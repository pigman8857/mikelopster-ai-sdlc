import type { Metadata } from "next";
import { Mulish } from "next/font/google";
import { designCss, loadDesign } from "@/lib/design-md";
import "./globals.css";

const mulish = Mulish({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Farmart Grocery",
  description: "Fresh groceries, delivered.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const { tokens, body } = loadDesign();

  return (
    <html lang="en" className="h-full antialiased">
      <head>
        {/* Built from our own DESIGN.md, so there is no untrusted content here */}
        <style dangerouslySetInnerHTML={{ __html: designCss(tokens, body) }} />
      </head>
      <body className={`${mulish.className} min-h-full flex flex-col`}>{children}</body>
    </html>
  );
}

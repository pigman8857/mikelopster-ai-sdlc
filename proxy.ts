import { NextResponse, type NextRequest } from "next/server";
import { findProduct } from "@/lib/products";

// Streamed pages commit to 200 before notFound() runs, so unknown products are rejected here for a real 404.
export function proxy(request: NextRequest) {
  const slug = request.nextUrl.pathname.split("/")[2];
  if (!findProduct(slug)) return NextResponse.rewrite(new URL("/404", request.url), { status: 404 });
}

export const config = { matcher: "/products/:slug" };

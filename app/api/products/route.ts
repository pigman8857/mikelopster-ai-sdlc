import type { NextRequest } from "next/server";
import { all, PRODUCT_CARD } from "@/lib/db";

const collections = ["best-seller", "just-landing"];

// An empty or missing filter means "All", as in the API spec
export async function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;
  const q = params.get("q")?.trim() ?? "";
  const category = params.get("category") ?? "";
  const collection = params.get("collection") ?? "";
  const limit = Number(params.get("limit") ?? 20);

  if (collection && !collections.includes(collection)) {
    return Response.json({ message: `collection must be one of: ${collections.join(", ")}` }, { status: 400 });
  }
  if (!Number.isInteger(limit) || limit < 1 || limit > 50) {
    return Response.json({ message: "limit must be a whole number from 1 to 50" }, { status: 400 });
  }

  // instr rather than LIKE, so % and _ in a search are matched as text
  const products = await all(
    `SELECT ${PRODUCT_CARD} FROM products p LEFT JOIN categories c ON c.slug = p.category
     WHERE (?1 = '' OR instr(lower(p.name || ' ' || p.brand), lower(?1)) > 0)
       AND (?2 = '' OR p.category = ?2)
       AND (?3 = '' OR p.collection = ?3)
     ORDER BY p.rowid LIMIT ?4`,
    q, category, collection, limit,
  );
  return Response.json(products);
}

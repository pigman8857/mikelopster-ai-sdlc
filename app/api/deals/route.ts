import { all, PRODUCT_CARD } from "@/lib/db";

export async function GET() {
  const items = await all(
    `SELECT ${PRODUCT_CARD}, p.sold, p.stock FROM products p LEFT JOIN categories c ON c.slug = p.category
     WHERE p.stock IS NOT NULL ORDER BY p.rowid`,
  );
  // ponytail: every deal ends at the server's midnight. Store an end time per deal when deals stop being daily.
  const expiresAt = new Date();
  expiresAt.setHours(24, 0, 0, 0);
  return Response.json({ expiresAt, items });
}

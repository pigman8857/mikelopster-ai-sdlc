import { all } from "@/lib/db";

export async function GET() {
  return Response.json(await all("SELECT slug, name, emoji FROM categories ORDER BY rowid"));
}

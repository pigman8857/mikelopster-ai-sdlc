import { readFileSync } from "node:fs";
import { DatabaseSync, type SQLInputValue } from "node:sqlite";
import { io } from "next/cache";

// ponytail: one local SQLite file, created and seeded on first use. Move to a database server when the app runs on more than one machine.
// FARMART_DB lets tests use their own database (a temporary file or ":memory:")
const db = new DatabaseSync(process.env.FARMART_DB ?? "data/farmart.db", { timeout: 5000 });

// IMMEDIATE takes the write lock first, so two workers opening a new file don't both seed it
db.exec("BEGIN IMMEDIATE");
try {
  if (!db.prepare("SELECT 1 FROM sqlite_master WHERE name = 'products'").get()) db.exec(readFileSync("data/seed.sql", "utf8"));
  db.exec("COMMIT");
} catch (error) {
  db.exec("ROLLBACK");
  throw error;
}

// Product card fields as the API names them. Queries add: FROM products p LEFT JOIN categories c ON c.slug = p.category
export const PRODUCT_CARD = "p.slug, p.brand, p.name, p.emoji, c.name AS category, p.rating, p.reviews, p.unit, p.price, p.was";

// node:sqlite is synchronous, so io() stops Next from prerendering the result at build time.
// NULL columns are left out, because the API spec marks those fields optional rather than nullable.
export async function all(sql: string, ...params: SQLInputValue[]) {
  await io();
  return db.prepare(sql).all(...params).map((row) => Object.fromEntries(Object.entries(row).filter(([, value]) => value !== null)));
}

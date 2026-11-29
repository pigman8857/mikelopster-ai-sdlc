// Unit tests for lib/db.ts. Run with `npm test`.
import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { DatabaseSync } from "node:sqlite";
import { after, test } from "node:test";

const dir = mkdtempSync(join(tmpdir(), "farmart-db-"));
after(() => rmSync(dir, { recursive: true, force: true }));

// Each import with a new query string runs lib/db.ts again, as a fresh process would
const openDb = (file, tag) => {
  process.env.FARMART_DB = file;
  return import(`../lib/db.ts?${tag}`);
};
const count = (file, table) => new DatabaseSync(file, { readOnly: true }).prepare(`SELECT count(*) AS n FROM ${table}`).get().n;

test("seeds a new database file from data/seed.sql", async () => {
  const file = join(dir, "new.db");
  await openDb(file, "new");
  assert.equal(count(file, "categories"), 8);
  assert.equal(count(file, "products"), 22);
  assert.equal(count(file, "banners"), 3);
  assert.equal(count(file, "featured_brands"), 4);
});

test("does not seed a database that already has tables", async () => {
  const file = join(dir, "reopen.db");
  await openDb(file, "first");
  // A reseed would fail on CREATE TABLE, or duplicate rows if it got past that
  await openDb(file, "second");
  assert.equal(count(file, "products"), 22);
});

test("all() binds parameters and leaves out NULL columns", async () => {
  const { all } = await openDb(":memory:", "all");
  assert.deepEqual(await all("SELECT ? AS a, NULL AS b, 0 AS c", "x"), [{ a: "x", c: 0 }]);
  assert.deepEqual(await all("SELECT slug FROM products WHERE slug = ?", "nope"), []);
});

test("PRODUCT_CARD selects the API's product fields, with category as a name", async () => {
  const { all, PRODUCT_CARD } = await openDb(":memory:", "card");
  const [product] = await all(`SELECT ${PRODUCT_CARD} FROM products p LEFT JOIN categories c ON c.slug = p.category WHERE p.slug = ?`, "british-beef-mince");
  assert.deepEqual(product, {
    slug: "british-beef-mince", brand: "Meat Brand", name: "British Beef Mince (10% Fat)", emoji: "🥩",
    category: "Raw Meats", rating: 4, reviews: 8, unit: "500g", price: 18.5, was: 22.5,
  });
});

test("the schema rejects rows that break its CHECK constraints", async () => {
  const { all } = await openDb(":memory:", "checks");
  const insert = (rating, price, was) =>
    all("INSERT INTO products (slug, brand, name, emoji, rating, reviews, unit, price, was) VALUES ('x', 'b', 'n', 'e', ?, 0, 'u', ?, ?)", rating, price, was);
  await assert.rejects(insert(6, 1, null), /CHECK constraint/);
  await assert.rejects(insert(3, 5, 4), /CHECK constraint/, "was must be above price");
});

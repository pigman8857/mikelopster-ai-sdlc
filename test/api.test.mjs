// Unit tests for the route handlers in app/api/. They call GET() directly against an in-memory
// database seeded from data/seed.sql, with no server running. Run with `npm test`.
import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { NextRequest } from "next/server.js";

process.env.FARMART_DB = ":memory:";
const categories = await import("../app/api/categories/route.ts");
const products = await import("../app/api/products/route.ts");
const deals = await import("../app/api/deals/route.ts");
const promotions = await import("../app/api/promotions/route.ts");

async function get(handler, query = "") {
  const res = await handler.GET(new NextRequest(`http://localhost/api?${query}`));
  return { status: res.status, body: await res.json() };
}
const slugs = (list) => list.map((p) => p.slug);

describe("GET /api/categories", () => {
  test("lists every category in seed order", async () => {
    const { status, body } = await get(categories);
    assert.equal(status, 200);
    assert.deepEqual(slugs(body), [
      "fruits-vegetables", "breads-sweets", "frozen-seafoods", "raw-meats",
      "wines-alcohol", "coffees-teas", "milks-dairies", "pet-foods",
    ]);
    assert.deepEqual(body[0], { slug: "fruits-vegetables", name: "Fruits & Vegetables", emoji: "🍊" });
  });
});

describe("GET /api/products", () => {
  test("returns the first 20 of 22 products by default, in seed order", async () => {
    const { body } = await get(products);
    assert.equal(body.length, 20);
    assert.equal(body[0].slug, "karlbecks-beer-24-pack");
  });

  test("limit raises or lowers the count", async () => {
    assert.equal((await get(products, "limit=50")).body.length, 22);
    assert.equal((await get(products, "limit=1")).body.length, 1);
  });

  test("collection picks a storefront row", async () => {
    assert.equal((await get(products, "collection=best-seller")).body.length, 8);
    assert.equal((await get(products, "collection=just-landing")).body.length, 9);
  });

  test("category filters by slug, combined with collection", async () => {
    const { body } = await get(products, "category=pet-foods");
    assert.deepEqual(slugs(body), ["salmon-cat-food", "crunchy-pet-biscuits"]);
    assert.ok(body.every((p) => p.category === "Pet Foods"));
    assert.deepEqual(slugs((await get(products, "collection=best-seller&category=fruits-vegetables")).body), ["us-yellow-melon"]);
  });

  test("empty filters mean All, as the storefront tabs send them", async () => {
    assert.equal((await get(products, "collection=best-seller&category=&q=")).body.length, 8);
  });

  test("q searches name and brand, ignoring case and outer spaces", async () => {
    assert.deepEqual(slugs((await get(products, "q=BEEF")).body), ["british-beef-mince", "british-beef-mince-upgrade"]);
    assert.deepEqual(slugs((await get(products, "q=%20%20beef%20%20")).body), ["british-beef-mince", "british-beef-mince-upgrade"]);
    assert.deepEqual(slugs((await get(products, "q=martfury")).body), ["us-yellow-melon", "salmon-cat-food", "crunchy-pet-biscuits"]);
  });

  test("q treats LIKE wildcards as plain text", async () => {
    // Only the two beef mince names contain "%", in "(10% Fat)"
    assert.deepEqual(slugs((await get(products, "q=%25")).body), ["british-beef-mince", "british-beef-mince-upgrade"]);
    assert.deepEqual((await get(products, "q=_")).body, []);
  });

  test("q and category together", async () => {
    assert.deepEqual(slugs((await get(products, "q=milk&category=milks-dairies")).body), ["whole-fresh-milk"]);
    assert.deepEqual((await get(products, "q=milk&category=raw-meats")).body, []);
  });

  test("an unknown category or no match returns an empty list", async () => {
    assert.deepEqual(await get(products, "category=nope"), { status: 200, body: [] });
    assert.deepEqual(await get(products, "q=zzz"), { status: 200, body: [] });
  });

  test("optional fields are left out rather than null", async () => {
    const { body } = await get(products, "q=spiced");
    assert.deepEqual(body, [{
      slug: "spiced-snacks-variety-pack", brand: "Farmart", name: "Spiced Snacks 6 Variety Pack", emoji: "🍟",
      rating: 4, reviews: 3, unit: "150g", price: 12.3, was: 17.5,
    }]);
    const [milk] = (await get(products, "q=whole fresh milk")).body;
    assert.equal("was" in milk, false);
  });

  for (const [query, message] of [
    ["collection=nope", /collection must be one of: best-seller, just-landing/],
    ["collection=top-saver", /collection/],
    ["limit=0", /limit/],
    ["limit=51", /limit/],
    ["limit=1.5", /limit/],
    ["limit=abc", /limit/],
    ["limit=", /limit/],
  ]) {
    test(`rejects ${query} with 400`, async () => {
      const { status, body } = await get(products, query);
      assert.equal(status, 400);
      assert.match(body.message, message);
    });
  }
});

describe("GET /api/deals", () => {
  test("lists the five Top Saver products with sold and stock", async () => {
    const { status, body } = await get(deals);
    assert.equal(status, 200);
    assert.deepEqual(slugs(body.items), ["karlbecks-beer-24-pack", "british-beef-mince", "farmhouse-soft-white", "blood-oranges", "organic-hass-avocado"]);
    assert.deepEqual([body.items[0].sold, body.items[0].stock], [35, 50]);
    assert.ok(body.items.every((p) => p.sold <= p.stock));
  });

  test("deals expire at the server's next midnight", async () => {
    const before = Date.now();
    const end = new Date((await get(deals)).body.expiresAt);
    assert.ok(end > before && end - before <= 24 * 3600 * 1000);
    assert.deepEqual([end.getHours(), end.getMinutes(), end.getSeconds(), end.getMilliseconds()], [0, 0, 0, 0]);
  });
});

describe("GET /api/promotions", () => {
  test("returns the hero slides, the promo banner and the featured brands", async () => {
    const { status, body } = await get(promotions);
    assert.equal(status, 200);
    assert.deepEqual(body.slides.map((s) => s.title), ["Active Summer With Juice Milk 300ml", "Fresh Fruit Delivered Every Morning"]);
    assert.deepEqual(body.banner, { title: "20% SALE OFF", text: "Synthetic seeds\nNet 2.0 OZ", emoji: "🥡", alt: "Food box", href: "#saver" });
    assert.deepEqual(body.brands.map((b) => b.brand), ["Snackworks", "Tea Joy", "Soda Brand", "Farmart"]);
    assert.ok(body.brands.every((b) => ["lilac", "peach", "blue", "green"].includes(b.color)));
  });
});

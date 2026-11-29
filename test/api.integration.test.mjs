// Integration tests: start the production server (`next start`) on a temporary database and call
// the API over HTTP, checking each response against public/docs/openapi.yaml.
// Run with `npm run test:integration`, which builds first.
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { createServer } from "node:net";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { after, before, describe, test } from "node:test";
import { parse } from "yaml";

const spec = parse(readFileSync("public/docs/openapi.yaml", "utf8"));
const dir = mkdtempSync(join(tmpdir(), "farmart-it-"));
const dbFile = join(dir, "farmart.db");
let server, base;

const freePort = () => new Promise((resolve) => {
  const s = createServer().listen(0, () => {
    const { port } = s.address();
    s.close(() => resolve(port));
  });
});

before(async () => {
  const port = await freePort();
  base = `http://localhost:${port}`;
  server = spawn("node_modules/.bin/next", ["start", "-p", String(port)], { env: { ...process.env, FARMART_DB: dbFile }, stdio: "ignore" });
  for (let i = 0; i < 60; i++) {
    if (await fetch(`${base}/api/hello`).then((r) => r.ok, () => false)) return;
    await new Promise((r) => setTimeout(r, 500));
  }
  throw new Error("next start did not answer within 30s. Run `npm run build` first.");
});

after(() => {
  server?.kill();
  rmSync(dir, { recursive: true, force: true });
});

// ponytail: checks only the parts of OpenAPI that the spec uses ($ref, allOf, required, type, enum, items).
// Swap in a full validator such as ajv if the spec grows past that.
function resolve(schema) {
  if (schema.$ref) return resolve(schema.$ref.split("/").slice(1).reduce((node, key) => node[key], spec));
  if (!schema.allOf) return schema;
  const parts = schema.allOf.map(resolve);
  return { type: "object", required: parts.flatMap((p) => p.required ?? []), properties: Object.assign({}, ...parts.map((p) => p.properties)) };
}

function conforms(schema, value, path = "$") {
  schema = resolve(schema);
  if (schema.enum) assert.ok(schema.enum.includes(value), `${path}: ${value} is not one of ${schema.enum}`);
  if (schema.type === "array") {
    assert.ok(Array.isArray(value), `${path} should be an array`);
    value.forEach((item, i) => conforms(schema.items, item, `${path}[${i}]`));
  } else if (schema.type === "object") {
    assert.equal(typeof value, "object", `${path} should be an object`);
    for (const key of schema.required ?? []) assert.ok(key in value, `${path}.${key} is required`);
    for (const [key, item] of Object.entries(value)) {
      const property = schema.properties?.[key] ?? schema.additionalProperties;
      assert.ok(property, `${path}.${key} is not in the spec`);
      if (property !== true) conforms(property, item, `${path}.${key}`);
    }
  } else if (schema.type === "integer") {
    assert.ok(Number.isInteger(value), `${path} should be an integer`);
  } else if (schema.type) {
    assert.equal(typeof value, schema.type, `${path} should be a ${schema.type}`);
  }
}

// Fetches a path and checks the status, content type and body against the spec's response for it
async function call(path, status = 200) {
  const res = await fetch(base + path);
  assert.equal(res.status, status, path);
  assert.match(res.headers.get("content-type"), /^application\/json/);
  const body = await res.json();
  const template = new URL(path, base).pathname;
  let response = spec.paths[template].get.responses[status];
  if (response.$ref) response = resolve(response);
  conforms(response.content["application/json"].schema, body);
  return body;
}

// Also fails if `next build` prerenders a route (say io() goes missing from lib/db.ts): the build reads
// the default database, so the server would never touch the temporary one
test("the server creates and seeds its database on the first API call", async () => {
  await call("/api/categories");
  assert.ok(existsSync(dbFile), `expected ${dbFile}`);
});

describe("every implemented endpoint matches the spec", () => {
  for (const path of [
    "/api/hello",
    "/api/categories",
    "/api/products",
    "/api/products?collection=best-seller",
    "/api/products?collection=just-landing&category=frozen-seafoods",
    "/api/products?q=beef&limit=50",
    "/api/deals",
    "/api/promotions",
  ]) {
    test(path, () => call(path));
  }

  test("/api/products 400 returns the Error schema", () => call("/api/products?limit=0", 400));
});

describe("search over HTTP", () => {
  test("finds products by text within a category", async () => {
    const body = await call("/api/products?q=salmon&category=frozen-seafoods");
    assert.deepEqual(body.map((p) => p.slug), ["atlantic-salmon-fillet"]);
  });

  test("decodes encoded queries and matches % literally", async () => {
    const body = await call(`/api/products?q=${encodeURIComponent("10% fat")}`);
    assert.deepEqual(body.map((p) => p.slug), ["british-beef-mince", "british-beef-mince-upgrade"]);
  });

  test("returns an empty list when nothing matches", async () => {
    assert.deepEqual(await call("/api/products?q=zzz"), []);
  });
});

test("API responses are computed per request, not prerendered at build time", async () => {
  // A build-time response would carry the build day's midnight, and could be stale by now
  const { expiresAt } = await call("/api/deals");
  const end = new Date(expiresAt);
  assert.ok(end > Date.now() && end - Date.now() <= 24 * 3600 * 1000);
  assert.equal(await fetch(`${base}/api/deals`).then((r) => r.headers.get("x-nextjs-cache")), null);
});

test("the storefront and the API docs are served", async () => {
  const home = await fetch(`${base}/`).then((r) => r.text());
  assert.match(home, /name="q"/);
  assert.match(home, /name="category"/);
  const docs = await fetch(`${base}/docs/openapi.yaml`);
  assert.equal(docs.status, 200);
});

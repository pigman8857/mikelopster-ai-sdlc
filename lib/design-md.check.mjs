// Run with: node lib/design-md.check.mjs
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  bullets,
  colorGroups,
  componentGroups,
  componentStyle,
  designCss,
  parseDesign,
  resolve,
  section,
  subsections,
  table,
} from "./design-md.ts";

const { tokens, body } = parseDesign(readFileSync("DESIGN.md", "utf8"));

// Token references resolve, and every component renders
assert.equal(resolve(tokens, "{colors.primary}"), tokens.colors.primary);
assert.equal(resolve(tokens, "10px 24px"), "10px 24px");
assert.throws(() => resolve(tokens, "{colors.nope}"), /unknown token/);
for (const spec of Object.values(tokens.components)) componentStyle(tokens, spec);

const button = componentStyle(tokens, tokens.components["button-primary"]);
assert.equal(button.backgroundColor, tokens.colors.primary);
assert.equal(button.fontWeight, 800);

// Dialog spec stays complete, because components/dialog.tsx depends on all of it
for (const name of ["dialog", "dialog-scrim", "dialog-title", "dialog-body", "dialog-close", "button-secondary"]) {
  assert.ok(tokens.components[name], `missing component token: ${name}`);
}
assert.equal(componentStyle(tokens, tokens.components.dialog).width, "480px");

// Generated CSS covers every token, with camelCase turned into CSS property names
const css = designCss(tokens, body);
assert.match(css, /--c-primary:#f8b42e;/);
assert.match(css, /--shadow-raised:0 12px 32px/);
assert.match(css, /\.t-heading-section\{font-size:22px;font-weight:800;line-height:1\.5;\}/);
assert.match(css, /\.ds-button-primary\{background-color:#f8b42e;color:#23272b;border-radius:2px;padding:10px 24px;/);
for (const name of Object.keys(tokens.components)) assert.ok(css.includes(`.ds-${name}{`), `no CSS for ${name}`);
assert.ok(!css.includes("undefined"), "undefined leaked into the CSS");

// Every token lands in exactly one group
const colors = colorGroups(tokens, section(body, "Colors")).flatMap((g) => g.colors.map((c) => c.name));
assert.deepEqual([...colors].sort(), Object.keys(tokens.colors).sort());
const components = componentGroups(tokens, section(body, "Components")).flatMap((g) => g.names);
assert.deepEqual([...components].sort(), Object.keys(tokens.components).sort());

// Markdown helpers
assert.deepEqual(table("| A | B |\n|---|---|\n| 1 | 2 |\n"), [["A", "B"], ["1", "2"]]);
assert.deepEqual(bullets("- one\ntext\n- two\n"), ["one", "two"]);
assert.deepEqual(subsections("### Do\n- a\n### Don't\n- b\n").map((s) => s.title), ["Do", "Don't"]);
assert.throws(() => section(body, "Missing"), /no "## Missing"/);
assert.throws(() => parseDesign("no front matter"), /no YAML front matter/);

console.log("design-md checks passed");

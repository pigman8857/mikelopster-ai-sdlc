import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { CSSProperties } from "react";
import { parse } from "yaml";

type TypeToken = { fontSize: string; fontWeight: number; lineHeight: number };
export type ComponentSpec = Record<string, string>;

export type Tokens = {
  version: string;
  name: string;
  description: string;
  colors: Record<string, string>;
  typography: Record<string, TypeToken>;
  rounded: Record<string, string>;
  spacing: Record<string, string>;
  components: Record<string, ComponentSpec>;
};

export function parseDesign(source: string) {
  const match = source.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!match) throw new Error("DESIGN.md has no YAML front matter");
  return { tokens: parse(match[1]) as Tokens, body: match[2] };
}

/** Server only. Read on every render in dev, and once at build time in production. */
export function loadDesign() {
  return parseDesign(readFileSync(join(process.cwd(), "DESIGN.md"), "utf8"));
}

/** Text of one `## Heading` section. A missing heading fails the page instead of rendering a gap. */
export function section(body: string, heading: string) {
  const part = body.split(/^## /m).find((s) => s.startsWith(`${heading}\n`));
  if (part === undefined) throw new Error(`DESIGN.md has no "## ${heading}" section`);
  return part.slice(heading.length + 1);
}

export function subsections(md: string) {
  return md
    .split(/^### /m)
    .slice(1)
    .map((part) => {
      const end = part.indexOf("\n");
      return { title: part.slice(0, end), body: part.slice(end + 1) };
    });
}

export function bullets(md: string) {
  return [...md.matchAll(/^- (.+)$/gm)].map((m) => m[1]);
}

/** Rows of the first Markdown table, header first, without the |---| separator. */
export function table(md: string) {
  return md
    .split("\n")
    .filter((line) => line.startsWith("|") && !/^\|[-|\s]+\|$/.test(line))
    .map((line) => line.slice(1, -1).split("|").map((cell) => cell.trim()));
}

/** Resolves a "{colors.primary}" reference. A broken reference throws rather than rendering unstyled. */
export function resolve(tokens: Tokens, value: string): unknown {
  const ref = value.match(/^\{(.+)\}$/);
  if (!ref) return value;
  const found = ref[1].split(".").reduce<unknown>((node, key) => (node as Record<string, unknown>)?.[key], tokens);
  if (found === undefined) throw new Error(`DESIGN.md: unknown token ${value}`);
  return found;
}

// ponytail: fontFamily is skipped, next/font applies Mulish once on the page wrapper.
export function typeStyle({ fontSize, fontWeight, lineHeight }: TypeToken): CSSProperties {
  return { fontSize, fontWeight, lineHeight };
}

export function componentStyle(tokens: Tokens, spec: ComponentSpec): CSSProperties {
  const value = (v?: string) => (v === undefined ? undefined : (resolve(tokens, v) as string));
  return {
    backgroundColor: value(spec.backgroundColor),
    color: value(spec.textColor),
    borderRadius: value(spec.rounded),
    padding: spec.padding,
    width: spec.size ?? spec.width,
    height: spec.size ?? spec.height,
    ...(spec.typography ? typeStyle(resolve(tokens, spec.typography) as TypeToken) : {}),
  };
}

function declarations(style: CSSProperties) {
  return Object.entries(style)
    .filter(([, value]) => value !== undefined)
    .map(([key, value]) => `${key.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)}:${value};`)
    .join("");
}

/**
 * The whole design system as CSS: --c-* colors, --shadow-raised, .t-* type styles and .ds-* components.
 * It sits in the components layer so Tailwind utilities can still adjust a component where it's used.
 */
export function designCss(tokens: Tokens, body: string) {
  const raised = table(section(body, "Elevation & Depth")).find(([level]) => level === "Raised")?.[1].replaceAll("`", "");
  if (!raised) throw new Error("DESIGN.md has no Raised elevation");

  const colors = Object.entries(tokens.colors).map(([name, hex]) => `--c-${name}:${hex};`).join("");
  const types = Object.entries(tokens.typography).map(([name, type]) => `.t-${name}{${declarations(typeStyle(type))}}`);
  const components = Object.entries(tokens.components).map(([name, spec]) => `.ds-${name}{${declarations(componentStyle(tokens, spec))}}`);

  return `@layer theme,base,components,utilities;:root{${colors}--shadow-raised:${raised};}@layer components{${[...types, ...components].join("")}}`;
}

/** Color tokens grouped under the "### ..." headings of the Colors section, with their documented role. */
export function colorGroups(tokens: Tokens, colorsMd: string) {
  const seen = new Set<string>();
  const groups = subsections(colorsMd)
    .map(({ title, body }) => ({
      title,
      colors: bullets(body).flatMap((line) => {
        const [, label, refs, role] = line.match(/^\*\*(.+?)\*\* \((.+?)\): (.*)$/) ?? [];
        if (!label) return [];
        const names = [...refs.matchAll(/\{colors\.([\w-]+)\}/g)].map((m) => m[1]);
        // Pastel tints share one line, so the token name is the clearer label there.
        return names.map((name) => {
          seen.add(name);
          return { name, label: names.length > 1 ? name : label, role };
        });
      }),
    }))
    .filter((group) => group.colors.length > 0);

  const rest = Object.keys(tokens.colors).filter((name) => !seen.has(name));
  if (rest.length) {
    groups.push({
      title: "Other Tokens",
      colors: rest.map((name) => ({ name, label: name, role: "Defined in the front matter only." })),
    });
  }
  return groups;
}

/** Component tokens grouped by the "### ..." heading that first names them in backticks. */
export function componentGroups(tokens: Tokens, componentsMd: string) {
  const seen = new Set<string>();
  const groups = subsections(componentsMd)
    .map(({ title, body }) => {
      const names = [...body.matchAll(/`([a-z-]+)`/g)]
        .map((m) => m[1])
        .filter((name) => name in tokens.components && !seen.has(name));
      names.forEach((name) => seen.add(name));
      return { title, notes: bullets(body), names: [...new Set(names)] };
    })
    .filter((group) => group.names.length > 0 || group.notes.length > 0);

  const rest = Object.keys(tokens.components).filter((name) => !seen.has(name));
  if (rest.length) groups.push({ title: "Other Tokens", notes: [], names: rest });
  return groups;
}

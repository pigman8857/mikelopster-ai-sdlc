# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Next.js 16 (App Router, Cache Components, Tailwind v4) grocery demo called Farmart. See `AGENTS.md`: read the guide in `node_modules/next/dist/docs/` before writing Next.js code, because this version differs from older ones.

## Commands

```bash
npm run dev                  # http://localhost:3000
npm run build
npm run lint
npx tsc --noEmit             # run `npx next typegen` first if PageProps types for a new route are missing
npm run storybook            # http://localhost:6006
npm run build-storybook      # checks every story compiles, no browser needed
npm run db:reset             # rebuild data/farmart.db from data/seed.sql (stop `next dev` first)
npm test                     # unit tests: lib/db.ts and the route handlers on an in-memory database, and the Claude command guard
npm run test:integration     # builds, starts `next start` on a temp database, checks each endpoint against openapi.yaml
npm run test:e2e             # builds, then runs the Playwright tests in e2e/ against `next start` on an in-memory database (first time: `npx playwright install chromium`)
node lib/design-md.check.mjs # assert script for the DESIGN.md parser
npx @google/design.md lint DESIGN.md
```

Before finishing any task, and before every commit, run `npm run lint` and `npm test`. Both must exit 0.

`next dev` refuses to start a second server in this folder. If one is already on port 3000, check against that one, not a new one.

## What serves what

- **Storefront at `/`**: plain `public/index.html`, `style.css` and `script.js`. A `beforeFiles` rewrite in `next.config.ts` serves it ahead of `app/page.tsx`, so that starter page never shows. It doesn't use React, Tailwind, tokens or env vars. `script.js` fills every row from the API (see "API and database") and shows search results for `/?q=&category=`, the URL the search form and the category links submit to.
- **Next app**: `/design` (the living design system), `/products/[slug]` (product detail, data in `lib/products.ts`) and `/flow` (an overview of every page, see "Adding a page or link" below).
- **Static docs pages in `public/`**: `/docs` (Swagger UI for the API spec, via a second `beforeFiles` rewrite to `public/docs/index.html`) and `/mermaid.html` (the database ER diagram). Both load their library from a CDN at a pinned version with an SRI `integrity` hash, so bumping the version means recomputing the hash.

Changing a token in `DESIGN.md` does not change the storefront. Update `public/style.css` by hand to match. Link to `/` with `prefetch={false}`, because it's a static file rather than a Next route.

## API and database

Route handlers in `app/api/` read SQLite through `node:sqlite` (Node 24, no driver package). `lib/db.ts` opens `data/farmart.db`, creating and seeding it from `data/seed.sql` the first time; the `.db` file is gitignored, and `npm run db:reset` rebuilds it. The `onboard` skill covers first-time setup and changes to the seed data. `public/docs/openapi.yaml` is the API spec, and its `info.description` says which endpoints are implemented: today the ones the storefront calls (categories, products with search, promotions, deals), while cart, wishlist, register and product detail are designed but not built. The product detail page still reads `lib/products.ts`, so a product's data lives in two places until it moves to SQLite.

Rules for handlers:

- Query through `all()` from `lib/db.ts`. It calls `io()` first, because `node:sqlite` is synchronous and Next would otherwise prerender the result at build time. `npm run build` lists every database route as `ƒ`; a `○` means a handler skipped `all()`.
- `all()` drops NULL columns, because the spec marks those fields optional rather than nullable.
- Answer a bad query parameter with 400 and `{ message }`, the spec's `Error` schema.
- Match search text with `instr()`, not `LIKE`, so `%` and `_` are plain text.

The storefront puts API text into `innerHTML`, so `script.js` passes every value through `esc()`. Its Best Seller and Just Landing tabs are a fixed list of category slugs (`tabs`); a new category shows up in Browse by Category and the search dropdown, but not as a tab.

To add or change an endpoint:

1. Write the handler in `app/api/<name>/route.ts`, following the rules above.
2. Add or update its path and schemas in `public/docs/openapi.yaml`, and its line in `info.description`. `npx @redocly/cli lint public/docs/openapi.yaml` reports no errors.
3. If the schema changes, edit `data/seed.sql`, update the hand-written ER diagram in `public/mermaid.html` to match, and delete `data/farmart.db`.
4. Add handler tests to `test/api.test.mjs` and the path to the spec check in `test/api.integration.test.mjs`.

The endpoint is done when `npm test` and `npm run test:integration` both pass.

Tests use `node:test`, with no test framework, and import `.ts` files directly through Node 24's type stripping; the module-type warning is harmless. `test/hooks.mjs` resolves `@/` and `next/cache` the way Next's bundler does. `FARMART_DB` points `lib/db.ts` at another database: unit tests use `:memory:`, and the integration test gives `next start` a temporary file, so neither touches `data/farmart.db`.

## E2E tests

`e2e/` holds the Playwright regression tests: `storefront.spec.ts`, `product.spec.ts` and `pages.spec.ts`. They run against the last build, so use `npm run test:e2e` after changing code. `npx playwright show-report` opens the HTML report.

- Import `test` and `expect` from `./fixtures`, which fails a test on any uncaught page error.
- The server uses `FARMART_DB=:memory:` on port 3100, so tests never touch `data/farmart.db`.
- `/docs` and `/mermaid.html` load from a CDN, so their tests need a network and retry twice. `/flow` previews both, so go to it with `waitUntil: "domcontentloaded"`.
- Tests assert counts from `data/seed.sql` and from `/flow`'s nodes and edges. Update them when either changes.

## Known issues, not fixed yet

Found on 2026-12-23. Remove a line once it is fixed.

- **Signup:** after a password mismatch, editing the password field leaves the error on the confirm field.
- **Wishlist:** switching tabs drops a row's hearts but keeps `#wish-count`, and one product hearted in two rows counts twice.
- **Cart:** `/` (starts at 10 items) and `/products` (starts at 0) keep separate carts.
- **Products:** only the 6 in `lib/products.ts` have a detail page. The other 16 in the database give 404.
- **Deals:** after midnight the countdown stays at `00:00:00` until a reload, and nothing stops `sold` from passing `stock`.
- **Search:** words must appear in the typed order, and `lower()` folds ASCII only.
- **Missing data:** no promo banner breaks Featured Brands and the slider dots, a `tabs` slug with no category shows `undefined`, and `stock` without `sold` shows `Sold: undefined`.
- **Hardening:** `script.js` puts `reviews`, `price`, `sold` and `stock` into `innerHTML` without `esc()`, and SQLite accepts text in those columns. No endpoint writes data yet, so escape them before adding one. `href` values are not limited to safe schemes, and there are no security headers.

## Adding a page or link

`/flow` (`app/flow/page.tsx`) is the overview of the whole UI. Each React Flow node shows a real route in a scaled-down iframe, and each edge is a link from one page to another. Nothing generates it, so any change that adds, removes or moves a page or a link between pages, including in a shared component such as `SiteHeader`, is done only when `/flow` matches the code:

1. Add or remove the page in `pages`, with a `path` that really loads (one real slug for a dynamic route) and an `x`/`y` that doesn't overlap another node.
2. Add or remove a `link(source, target, label)` edge for every link into and out of the page. The label names the component that holds the link. Pass `dashed = true` for a rewrite or redirect, such as an unknown slug going to the 404.
3. Open `/flow` and check that every node renders its page and every edge points the right way.

Two pages stay out on purpose: `app/page.tsx` never shows (see above), and `/flow` would preview itself forever.

## DESIGN.md drives the Next app

`DESIGN.md` is the source of truth for styling, not a description of it. YAML front matter holds the tokens, and the Markdown body holds the rules.

`app/layout.tsx` calls `loadDesign()` and `designCss()` from `lib/design-md.ts`, then injects the result as a `<style>` tag:

- `--c-<color>` and `--shadow-raised` on `:root`, used in Tailwind as `bg-(--c-band)` or `shadow-(--shadow-raised)`.
- `.t-<typography>` and `.ds-<component>` classes in the `components` layer, so Tailwind utilities can override them.

Style components with these classes, and don't hardcode values that exist as tokens. `lib/design-md.ts` reads the file system, so client components must use the classes and never import it.

`/design` parses the Markdown body as well as the tokens:

- Headings such as `## Colors`, `## Components` and `## Elevation & Depth` are looked up by name. Renaming one throws at render, as does a broken `{colors.x}` reference.
- A component appears under the first `### ` heading in `## Components` that names it in backticks. Anything not named lands in "Other Tokens".

To add a component:

1. Add its token to the front matter and a bullet under `## Components`.
2. Add its sample to `samples` in `app/design/page.tsx`, plus any element handling it needs in `preview()`.
3. Build it in `components/` with the `ds-*` class.
4. Add a live demo in `app/design/` if it has interactive states.
5. Add `components/<name>.stories.tsx` (see Storybook below).

`DESIGN.md` values were estimated by eye from `refs/media_mrbv4vm0_3l83w0.avif`, and the product detail and dialog specs were written for this project. Neither comes from an original design file.

## Storybook

Storybook 10 runs on `@storybook/nextjs-vite`. It never runs `app/layout.tsx`, so `.storybook/` rebuilds what the layout provides:

- `main.ts` injects `designCss(loadDesign())` through `previewHead`. That runs once at startup, so restart Storybook after editing `DESIGN.md`.
- `main.ts` adds `@tailwindcss/vite` in `viteFinal`, because Vite ignores the Turbopack rule in `next.config.ts`. Tailwind still needs no `postcss.config`.
- `preview.tsx` loads `globals.css` and Mulish, and wraps every story in `CartProvider`, so components that call `useCart` render as they are.

A story file sits next to its component, as `components/<name>.stories.tsx`, and follows `button.stories.tsx`:

- Its `meta` has `tags: ["autodocs"]` and `parameters.docs.description.component`. That description is the component's Docs page.
- Write the description from the component's source: its `ds-*` classes, behaviour and accessibility. Change it whenever the component changes.
- Take product data from `products` in `lib/products.ts`.
- For a controlled component, write the new value back with `useArgs`, as `quantity-stepper.stories.tsx` does.

## Next.js behaviour to watch for

- **Hidden routes stay in the DOM.** Cache Components keeps visited routes mounted but hidden, through React `<Activity>`. Element ids must be unique per param, as in `title-${product.slug}` in `app/products/[slug]/page.tsx`, and component state survives navigation. In browser tests, use `:visible` locators.
- **Dynamic routes:** `generateStaticParams` must return at least one param, and `dynamicParams` isn't allowed.
- **`params` needs `<Suspense>`**, even when `generateStaticParams` covers every value. Otherwise dev logs "encountered URL data during prerendering or a navigation". `app/products/[slug]/page.tsx` awaits `params` in an async `Product` inside a `<Suspense>`, and new dynamic routes should do the same.
- **404s:** `notFound()` runs after a streamed response has committed to 200 in production, even though dev returns 404. `proxy.ts` rejects unknown product slugs to get a real 404, so any new dynamic route needs the same treatment.
- **Tailwind breakpoints:** `max-[640px]` means `width < 640px`. `DESIGN.md` defines mobile as ≤ 640px and desktop as > 1024px, so use `max-[641px]` and `min-[1025px]`.
- **Tailwind setup:** it runs through the `@tailwindcss/turbopack` loader in `next.config.ts`. There is no `postcss.config` or `tailwind.config`, and none should be added.

## Claude Code hooks

`.claude/settings.json` registers two sets of hooks:

- **Command guard**: `.claude/hooks/block-dangerous.mjs` blocks `rm` with both recursive and force flags, and every form of `git push` force, including `--force-with-lease` and `+branch`. When it blocks a command, ask the user to run it with the `!` prefix instead of finding another way to do the same thing. To change what it blocks, add the case to `blocked` or `allowed` in `test/hook.test.mjs` first.
- **graphify**: reminders to use the code graph, written by `graphify claude install`.

`graphify-out/` is gitignored, so `graphify update .` builds it in a fresh clone. The graph has two gaps, so read the source for these: `data/seed.sql` isn't in it, and neither are the `fetch` calls that link `public/script.js` to the handlers in `app/api/`.

## graphify

This project has a knowledge graph at graphify-out/ with god nodes, community structure, and cross-file relationships.

Rules:
- When graphify-out/graph.json exists, use the graph before your first grep, search or source-file read for a codebase question, and put this rule in every subagent prompt that explores code. For a precise structural lookup, run a terse `file:line` command — `graphify def NAME`, `graphify callers NAME` / `graphify callees NAME` (add `--depth 3` for callers of callers), `graphify chain FROM TO`, `graphify importers FILE`, `graphify tests NAME`, or `graphify outline FILE`; `callers` already cross-checks with rg, so do not grep again to confirm. Use `graphify query "<question>"` for a broad question about how a feature spans files. Read raw files only for the lines these commands point to. Use `graphify path "<A>" "<B>"` for relationships and `graphify explain "<concept>"` for focused concepts. When the answer is under a Markdown heading, `graphify section "<heading>"` prints that section's text, so the .md need not be opened. These return a scoped subgraph, usually much smaller than GRAPH_REPORT.md or raw grep output.
- If graphify-out/wiki/index.md exists, use it for broad navigation instead of raw source browsing.
- Read graphify-out/GRAPH_REPORT.md only for broad architecture review or when query/path/explain do not surface enough context.
- After modifying code, run `graphify update .` to keep the graph current (AST-only, no API cost).
- A committed graphify-out/graph.json is rewritten whole on every build, so a large diff to it in a pull request is expected. Do not flag it as churn or suggest skipping the graph rebuild or its hooks.

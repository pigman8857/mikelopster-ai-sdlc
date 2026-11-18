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
node lib/design-md.check.mjs # the only test, an assert script for the DESIGN.md parser
npx @google/design.md lint DESIGN.md
```

There is no test runner. `lib/design-md.check.mjs` imports a `.ts` file directly, so it needs a Node version that strips types (24 works). The module-type warning it prints is harmless.

## Two separate front ends

- **Storefront at `/`**: plain `public/index.html`, `style.css` and `script.js`. A `beforeFiles` rewrite in `next.config.ts` serves it ahead of `app/page.tsx`, so that starter page never shows. It doesn't use React, Tailwind, tokens or env vars, and it has its own product data in `script.js`.
- **Next app**: `/design` (the living design system), `/products/[slug]` (product detail, data in `lib/products.ts`) and `/flow` (an overview of every page, see "Adding a page or link" below).

Changing a token in `DESIGN.md` does not change the storefront. Update `public/style.css` by hand to match. Link to `/` with `prefetch={false}`, because it's a static file rather than a Next route.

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

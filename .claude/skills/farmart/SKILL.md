---
name: farmart
description: Code map of Farmart, tracing each screen to its endpoint, database column and component. Use when locating where a behaviour lives, tracing a value from the screen to its source, judging what a change affects, or syncing this map with the source.
---

# Farmart code map

This map holds what takes several files to work out. Rules and procedures (adding an endpoint, page or component) are in `CLAUDE.md`, first-time setup and seed data are in the `onboard` skill, and request and response schemas are in `public/docs/openapi.yaml`.

## Two front ends

The storefront and the Next app share a look but no code. A change to one, such as a price format or a cart rule, needs the same change in the other.

| Concern | Storefront `/` | Next app `/products/[slug]` |
|---|---|---|
| Files | `public/index.html`, `script.js`, `style.css` | `app/products/`, `components/` |
| Product data | SQLite, through `/api/*` | `lib/products.ts` |
| Product card | `cardHTML()` | `ProductCard` in `components/product-card.tsx` |
| One open card per row | `setActive()`, `.card.active` | `ProductRow`, `active` prop |
| Price format | `money()` | `formatPrice()` in `lib/products.ts` |
| Saving badge | computed in `cardHTML()` | `savingPercent()`, `SaleBadge` |
| Cart | `cart` object, starts at 10 items | `CartProvider`, starts at 0 |
| Wishlist | counts `.heart[aria-pressed="true"]` in the DOM | state inside each `WishlistButton`, no total |
| Quantity | minimum 1, no maximum | 1 to 99, `MIN` and `MAX` in `quantity-stepper.tsx` |

Carts and wishlists live in memory, so a reload clears them. A storefront product name is a `<button>` with no handler: the storefront has no link to a product page.

## Storefront: element to data

Each row is filled on load by a function in `public/script.js`.

| Element | Filled by | Request | Rows come from |
|---|---|---|---|
| `#slider`, `#promo`, `#brands` | `loadPromotions()` | `/api/promotions` | `banners` with `kind` `slide` or `banner`; `featured_brands` |
| `#categories`, `#search-category`, `.tabs` | `loadCategories()` | `/api/categories` | `categories`; the tabs show only the slugs in `tabs` |
| `#saver-row`, `#countdown` | `loadDeals()` | `/api/deals` | `products` where `stock` is not null |
| `#best-row` | `loadRow()` | `/api/products?collection=best-seller` | `products.collection` |
| `#landing-row` | `loadRow()` | `/api/products?collection=just-landing` | `products.collection` |
| `#results-row` | `search()` | `/api/products?q=&category=&limit=50` | `products`, matched on name and brand |

- Rows appear in the order of the `INSERT` in `data/seed.sql`, because every query sorts by `rowid`.
- Collection names are listed in five places: the `CHECK` in `data/seed.sql`, `collections` in `app/api/products/route.ts`, `collections` in `public/script.js`, `openapi.yaml`, and the ER diagram in `public/mermaid.html`.
- `expiresAt` is midnight in the server's time zone. Vercel runs in UTC, so deals there end at 07:00 in Thailand.
- `search()` runs after `loadCategories()` settles, because the results title needs the category names.
- `loadRow()` drops an answer when a later tab click has replaced its request.
- The signup form checks that the passwords match and sends nothing.

## API to database

Every handler except `app/api/hello/route.ts` queries through `all()` in `lib/db.ts`. `PRODUCT_CARD` in the same file is the column list that `/api/products` and `/api/deals` share, so a new card field goes there. It returns the category's name, while the `category` filter takes its slug.

`/api/products` answers 400 for an unknown `collection` or a `limit` that isn't a whole number from 1 to 50. An unknown `category` gives an empty list.

On Vercel, `FARMART_DB` is `:memory:`, because the file system there is read-only. Each instance seeds its own copy, so an endpoint that writes data needs a hosted database first.

## Product page

`proxy.ts` rejects unknown slugs, `app/products/layout.tsx` provides the cart and header, and `app/products/[slug]/page.tsx` renders the product.

| Component | Used by | Behaviour that callers rely on |
|---|---|---|
| `BuyControls` | product page, active `ProductCard` | calls `useCart()`, so it needs a `CartProvider` above it; resets the quantity to 1 after adding |
| `ProductCard` | `ProductRow`, `/design` | opens its `BuyControls` only while `active` |
| `ProductRow` | product page, "You May Also Like" | the first card starts active, then hover or focus moves it |
| `Price` | product page, `ProductCard`, `/design` | picks `ds-price-*` or, with `large`, `ds-product-price*`; a `was` price selects the `-deal` class |
| `SiteHeader` | `app/products/layout.tsx` | links to the storefront's `#categories`, `#saver` and `#best`, so those ids must stay in `index.html` |
| `Dialog` | `/design` only | native `<dialog>`; `onClose` receives `confirm`, `cancel` or `dismiss` |

`relatedProducts()` returns the first four other products, whatever their category.

## Keeping this in sync

`source.sha1`, beside this file, holds a hash of every source file as of the last sync. Run these from the repository root.

1. **Compare.** Hash the source and compare it with the last sync:

   ```bash
   mkdir -p node_modules/.cache
   git ls-files -co --exclude-standard app components lib public data proxy.ts next.config.ts | sort | xargs -d '\n' sha1sum > node_modules/.cache/farmart-source.sha1
   diff .claude/skills/farmart/source.sha1 node_modules/.cache/farmart-source.sha1
   ```

   No output means the map is current: report "no change" in one line and stop.
2. **Read.** `<` lines are old or removed files and `>` lines are new or changed ones. Read each file listed, using `git diff` where it shows the change.
3. **Update.** Check every statement above that involves those files, and correct the ones that no longer hold. Add a fact only if finding it takes more than one file. Most source changes need no edit here.
4. **Record.** `cp node_modules/.cache/farmart-source.sha1 .claude/skills/farmart/source.sha1`, even when the map needed no edit. The hashes date from step 1, so a file saved during the sync shows up next time.

A sync writes only to this folder and leaves committing to the user. When a change makes `CLAUDE.md`, `openapi.yaml` or `/flow` wrong, report it instead of editing them.

The sync is done when every file in the diff has been read and step 1 prints nothing.

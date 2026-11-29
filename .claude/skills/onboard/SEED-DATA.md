# Seed data

`data/seed.sql` holds both the schema and the demo rows. Its `CHECK` constraints state the allowed values; this file covers what the SQL can't say: where each row shows up, and what else must change with it.

## What each table drives on the storefront

Rows display in insert order (queries sort by `rowid`), so a row's position in `seed.sql` is its position on the page.

- **`categories`**: the Browse by Category row, the search dropdown, and the tab labels. The Best Seller and Just Landing tabs are a fixed slug list (`tabs` in `public/script.js`), so a new category gets a tab only if you add its slug there.
- **`products`**: which row a product lands in depends on its columns:
  - `collection` set to `best-seller` or `just-landing` puts it in that row.
  - `stock` set (with `sold`) puts it in Top Saver Today, with a sold/stock progress bar. These rows leave `collection` NULL.
  - `was` above `price` shows a struck-through price and a "Save N%" badge, computed by the storefront.
  - A NULL `category` keeps the product out of every tab except "All" and out of category search.
  - Search matches `name` and `brand`.
- **`banners`**: `kind = 'slide'` rows become hero slides, with dots built to match their count. Exactly one `kind = 'banner'` row fills the promo box beside the slider. `alt` is the art's accessible name, so write what the emoji shows. A line break in `text` (`char(10)`) renders as one.
- **`featured_brands`**: the Featured Brands row. `color` picks one of the four `.tile` colours in `public/style.css`.

## Conventions in the current data

- `slug` is the name in kebab-case and never changes once used, because URLs and tests refer to it.
- Prices are USD numbers. Brands in use: `Farmart`, `Brand Name`, `Meat Brand`, `MartFury`.
- Each product, category and banner has one emoji as its picture.

## What else changes with the seed

- **Product detail pages**: `/products/[slug]` still reads `lib/products.ts`, which has six of the seeded slugs. A product with a page needs matching name, price and `was` in both files. A seeded product missing from `lib/products.ts` has no detail page.
- **Tests that pin the rows**: `test/db.test.mjs` asserts the row count of each table, and `test/api.test.mjs` and `test/api.integration.test.mjs` assert exact slugs and counts per filter and search. After a data change, update every failing expectation, checking that each failure follows from the rows you changed and nothing else.
- **Schema changes** (a new column or table): update the ER diagram in `public/mermaid.html`, the API spec in `public/docs/openapi.yaml` if a response changes, and the handler queries in `app/api/`.

A seed change is done when `npm run db:reset`, `npm test` and `npm run test:integration` all pass, and the storefront shows the changed rows where the map above says they go.

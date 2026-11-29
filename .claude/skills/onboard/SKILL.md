---
name: onboard
description: Onboard a fresh clone of Farmart to a seeded, running dev setup. Use when setting the project up, when the local database is missing, stale or broken, or when adding or changing seed data (products, categories, deals, banners, featured brands).
---

# Onboard

The local database `data/farmart.db` is gitignored and built from `data/seed.sql`, the single source of the demo data the storefront shows. `npm run db:reset` deletes the file and rebuilds it through `lib/db.ts`, the same code the server uses, so a reset gives exactly what a fresh server would create.

Changing seed data? Read [`SEED-DATA.md`](SEED-DATA.md) first: it maps each table to what it drives on the storefront and lists the tests that pin the current rows.

## Steps

1. **Node.** `node -v` prints v24 or later. `node:sqlite` and the tests' type stripping both need it. On an older Node, stop and tell the user to upgrade.
2. **Install.** `npm install` finishes without errors.
3. **Free the database.** A running `next dev` holds `data/farmart.db` open and keeps reading the old file after a reset, so stop it first. `ss -ltnp | grep :3000` shows nothing listening.
4. **Seed.** `npm run db:reset` exits 0.
5. **Check the seed.** Every table has the rows its `INSERT` in `data/seed.sql` lists:

   ```bash
   node --input-type=module -e "import { DatabaseSync } from 'node:sqlite'; const db = new DatabaseSync('data/farmart.db', { readOnly: true }); for (const t of ['categories', 'products', 'banners', 'featured_brands']) console.log(t, db.prepare('SELECT count(*) AS n FROM ' + t).get().n)"
   ```

6. **Test.** `npm test` passes. It runs on an in-memory copy of the seed, so a failure here is a code or seed problem, not a local-file one.
7. **Run.** Start `npm run dev` in the background, then check:
   - `curl -s localhost:3000/api/deals` returns `items`.
   - `curl -s "localhost:3000/api/products?q=beef"` returns products.
   - `/` (storefront), `/docs` (API spec) and `/mermaid.html` (ER diagram) answer 200.

Onboarding is done when every step's check holds. Report each step's result to the user, including anything skipped and why, and leave the dev server running for them.

# Plan: Next.js project setup

Source: `instruction.md`. Reference: https://nextjs.org/docs/app/getting-started/installation

Environment checked 2026-11-05: Node 24.15.0 (Next needs >= 20.9), npm 11.12.1, create-next-app and next 16.4.5.

## Assumptions

- "values, secret" means environment variables: public values and server-only secrets.
- The project uses npm, with no `src/` directory and the `@/*` import alias.
- Git is not set up, because the instructions don't ask for it. Remove `--disable-git` to let the CLI run `git init` and make a first commit.

## 1. Initialize the project in the root

`create-next-app` refuses to run here because `instruction.md` and `plan.md` count as conflicting files. Move them out, scaffold, then move them back.

Pass the flags explicitly. The saved preferences in `~/.config/create-next-app-nodejs/config.json` have `typescript: false`, so `--yes` alone generates a JavaScript project.

```bash
hold=$(mktemp -d)
mv instruction.md plan.md "$hold"/
npx create-next-app@latest . --ts --tailwind --eslint --app --no-src-dir \
  --import-alias '@/*' --use-npm --yes --disable-git
mv "$hold"/instruction.md "$hold"/plan.md .
```

Done when `package.json`, `tsconfig.json`, `next.config.ts` and `app/page.tsx` exist, and both markdown files are back in the root.

## 2. Set up values and secrets

Next.js loads `.env.local` automatically. Only variables prefixed `NEXT_PUBLIC_` reach the browser, and they are inlined at build time. Everything else stays on the server.

1. Create `.env.local` with real values. It stays out of version control.

   ```bash
   NEXT_PUBLIC_APP_NAME=ai-sdlc
   API_SECRET_KEY=<real secret>
   ```

2. Create `.env.example` with the same keys and placeholder values.
3. Add `!.env.example` to `.gitignore`. The generated `.env*` rule would otherwise ignore it too.
4. Render `process.env.NEXT_PUBLIC_APP_NAME` in `app/page.tsx`, so step 4 can prove the value loads.

Never put a secret in a `NEXT_PUBLIC_` variable.

## 3. Confirm TypeScript, App Router and Tailwind

The flags in step 1 set all three up, so this step only checks the result:

| Area | Expected |
| --- | --- |
| TypeScript | `tsconfig.json` has the `@/*` path, and `next-env.d.ts` exists |
| App Router | `app/layout.tsx` and `app/page.tsx` exist, and there is no `pages/` directory |
| Tailwind v4 | `app/globals.css` starts with `@import "tailwindcss"`, and `next.config.ts` has the `@tailwindcss/turbopack` loader |

Don't add `postcss.config.mjs` or `tailwind.config.ts`. This template wires Tailwind through the Turbopack loader instead, so older guides that call for those files don't apply.

The generated `next.config.ts` also enables `cacheComponents` and `partialPrefetching`. Keep both unless they cause a problem.

## 4. Verify

```bash
npx tsc --noEmit
npm run lint
npm run dev
```

With the dev server running:

```bash
curl -s http://localhost:3000 | grep ai-sdlc
```

Then open http://localhost:3000 and confirm the page is styled, which proves Tailwind is working. Stop the server.

Check that the secret stays out of the client bundle. Use the real value from `.env.local` as the search term:

```bash
npm run build
grep -r "<real secret>" .next/static
```

Done when:

- `tsc` and lint pass.
- The dev server starts on port 3000.
- `curl` finds the public value.
- The final `grep` finds nothing.

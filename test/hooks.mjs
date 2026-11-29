// Loaded with `node --import` so tests can import app code the way Next's bundler resolves it:
// the "@/" alias from tsconfig.json, and extensionless "next/*" entry points such as "next/cache".
import { registerHooks } from "node:module";

const root = new URL("../", import.meta.url);

registerHooks({
  resolve(specifier, context, nextResolve) {
    // ponytail: assumes "@/x" is a .ts file, add .tsx or index lookups when a test needs them
    if (specifier.startsWith("@/")) return nextResolve(new URL(`${specifier.slice(2)}.ts`, root).href, context);
    if (/^next\/[\w-]+$/.test(specifier)) return nextResolve(`${specifier}.js`, context);
    return nextResolve(specifier, context);
  },
});

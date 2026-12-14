/**
 * Vite multi-page build.
 * - Every *.html in the project root is an entry (index, about, …).
 * - A tiny plugin inlines shared partials: <!-- @include header --> → src/partials/header.html
 *   so header/footer live in ONE place but ship as static HTML (good for SEO).
 * - /api is proxied to the Express server during development.
 */
import { defineConfig } from "vite";
import { readFileSync, readdirSync } from "node:fs";
import { resolve } from "node:path";

const root = process.cwd();
const pages = Object.fromEntries(readdirSync(root).filter((f) => f.endsWith(".html")).map((f) => [f.replace(".html", ""), resolve(root, f)]));

const partials = () => ({
  name: "html-partials",
  transformIndexHtml: {
    order: "pre",
    handler: (html, ctx) => {
      const page = ctx.filename.split("/").pop().replace(".html", "");
      return html
        .replace(/<!--\s*@include\s+([\w-]+)\s*-->/g, (_, name) => readFileSync(resolve(root, "src/partials", `${name}.html`), "utf8"))
        // mark the active nav link
        .replace(new RegExp(`data-nav="${page}"`, "g"), `data-nav="${page}" aria-current="page"`);
    },
  },
});

export default defineConfig({
  // GitHub Pages serves under /<repo>/ (PAGES_BASE is set by `npm run build:pages`)
  base: process.env.PAGES_BASE ? process.env.PAGES_BASE + "/" : "/",
  plugins: [partials()],
  build: { rollupOptions: { input: pages } },
  server: { proxy: { "/api": "http://localhost:4004" } },
  css: { preprocessorOptions: { scss: { quietDeps: true, silenceDeprecations: ["import", "global-builtin", "color-functions", "mixed-decls"] } } },
});

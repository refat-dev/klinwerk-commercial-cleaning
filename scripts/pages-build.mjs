/**
 * Generic GitHub Pages build runner.
 * usage: node scripts/pages-build.mjs --base /<repo> --out <dir> --cmd "<build command>" [--spa] [--hide path …]
 * Server-only files (API endpoints, server actions) are moved aside during the
 * build and always restored; PAGES_BASE is exported for the framework config.
 * The output is then post-processed by gh-pages.mjs (base path + browser shim).
 */
import { execSync } from "node:child_process";
import { existsSync, renameSync, rmSync, readFileSync, writeFileSync } from "node:fs";

const a = process.argv.slice(2), opt = (k) => a[a.indexOf(k) + 1];
const base = opt("--base"), out = opt("--out"), cmd = opt("--cmd"), spa = a.includes("--spa");
const hide = a.flatMap((v, i) => (a[i - 1] === "--hide" ? [v] : [])).filter(existsSync);
const patches = existsSync("scripts/pages-patches.json") ? JSON.parse(readFileSync("scripts/pages-patches.json", "utf8")) : [];
const moved = [], restore = [];
try {
  for (const [file, from, to] of patches) { const src = readFileSync(file, "utf8"); restore.push([file, src]); writeFileSync(file, src.replace(from, to)); }
  for (const p of hide) { const to = `.pages-hidden-${p.replace(/\W+/g, "_")}`; rmSync(to, { recursive: true, force: true }); renameSync(p, to); moved.push([to, p]); }
  rmSync(out, { recursive: true, force: true });
  execSync(cmd, { stdio: "inherit", env: { ...process.env, PAGES_BASE: base, BASE_PATH: base, NUXT_APP_BASE_URL: base + "/" } });
} finally {
  for (const [file, src] of restore) writeFileSync(file, src);
  for (const [to, p] of moved) renameSync(to, p);
}
execSync(`node scripts/gh-pages.mjs ${out} ${base}${spa ? " --spa" : ""}`, { stdio: "inherit" });

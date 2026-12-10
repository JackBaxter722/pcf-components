#!/usr/bin/env node
// Runs `npm run <script>` in every workspace that defines it. Usage: node tools/run-workspaces.mjs <script> [args passed through to the script]
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { spawnSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const script = process.argv[2];
const extra = process.argv.slice(3);
if (!script) {
  console.error("usage: run-workspaces.mjs <script>");
  process.exit(2);
}

const dirs = [path.join(ROOT, "packages", "core")];
for (const family of readdirSync(path.join(ROOT, "packages"))) {
  const famDir = path.join(ROOT, "packages", family);
  if (family === "core" || !existsSync(famDir)) continue;
  for (const c of readdirSync(famDir)) {
    if (existsSync(path.join(famDir, c, "package.json"))) dirs.push(path.join(famDir, c));
  }
}

const failed = [];
for (const dir of dirs) {
  const pkg = JSON.parse(readFileSync(path.join(dir, "package.json"), "utf8"));
  if (!pkg.scripts?.[script]) continue;
  console.log(`\n=== ${pkg.name}: npm run ${script}`);
  const r = spawnSync("npm", ["run", script, ...(extra.length ? ["--", ...extra] : [])], { cwd: dir, stdio: "inherit" });
  if (r.status !== 0) failed.push(pkg.name);
}
if (failed.length) {
  console.error(`\nFAILED (${script}): ${failed.join(", ")}`);
  process.exit(1);
}

#!/usr/bin/env node
// Runs one npm script in every workspace package that declares it, skipping those that don't
// (equivalent to `npm run <script> --if-present -ws`, written out explicitly so the behavior —
// and which packages ran — is visible rather than hidden inside npm's own workspace flags).
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

function findWorkspacePackages() {
  const rootPkg = JSON.parse(readFileSync(path.join(ROOT, "package.json"), "utf8"));
  const dirs = [];
  for (const pattern of rootPkg.workspaces ?? []) {
    // Supports exactly the two patterns this repo's package.json uses: a literal path
    // ("packages/core") and a one-level glob ("packages/*/*"). Not a general glob engine.
    if (!pattern.includes("*")) {
      dirs.push(pattern);
      continue;
    }
    const segments = pattern.split("/");
    let bases = [""];
    for (const segment of segments) {
      const next = [];
      for (const base of bases) {
        const baseDir = path.join(ROOT, base);
        if (segment === "*") {
          if (!existsSync(baseDir)) continue;
          for (const entry of readdirSync(baseDir, { withFileTypes: true })) {
            if (entry.isDirectory()) next.push(path.join(base, entry.name));
          }
        } else {
          next.push(path.join(base, segment));
        }
      }
      bases = next;
    }
    dirs.push(...bases);
  }
  return dirs.filter((dir) => existsSync(path.join(ROOT, dir, "package.json")));
}

function main() {
  const script = process.argv[2];
  if (!script) {
    console.error("Usage: run-workspaces.mjs <script>");
    process.exit(1);
  }

  const packageDirs = findWorkspacePackages();
  let ran = 0;
  let failed = 0;

  for (const dir of packageDirs) {
    const pkg = JSON.parse(readFileSync(path.join(ROOT, dir, "package.json"), "utf8"));
    if (!pkg.scripts?.[script]) {
      continue;
    }
    console.log(`\n> ${pkg.name} (${dir}): npm run ${script}`);
    try {
      execFileSync("npm", ["run", script], { cwd: path.join(ROOT, dir), stdio: "inherit" });
      ran += 1;
    } catch {
      failed += 1;
    }
  }

  console.log(`\n${ran} package(s) ran "${script}", ${failed} failed.`);
  if (failed > 0) {
    process.exit(1);
  }
  if (ran === 0) {
    console.log(`(No workspace package declares a "${script}" script.)`);
  }
}

main();

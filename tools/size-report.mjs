#!/usr/bin/env node
// Brief section 8 gate 5: bundle.js size per built control vs. the budget for the tier its spec
// declares (ADR-0003 / ADR-0004 / ADR-0007). Budgets apply to PRODUCTION bundles: run after `npm run build:prod`.
import { readFileSync, readdirSync, existsSync, statSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const KIB = 1024;
export const BUDGETS = {
  none: 25 * KIB,
  icons: 500 * KIB,
  "icons-and-file-types": 900 * KIB, // icons tier + @fluentui/react-file-type-icons (ADR-0008)
  "bundled-fluent": 2048 * KIB, // own react-components copy; TeachingPopover (prod) is the largest
  charts: 1024 * KIB,
  export: 6144 * KIB, // exceljs + docx + jspdf/jspdf-autotable + pptxgenjs, all bundled together
};

const specs = readdirSync(path.join(ROOT, "specs")).filter((f) => f.endsWith(".json") && f !== "schema.json");
let over = 0;
const rows = [];
for (const f of specs) {
  const spec = JSON.parse(readFileSync(path.join(ROOT, "specs", f), "utf8"));
  const fam = spec.family.toLowerCase().replace(/\s+/g, "-");
  const bundle = path.join(ROOT, "packages", fam, spec.name, "out", "controls", spec.name, "bundle.js");
  if (!existsSync(bundle)) {
    rows.push(`| ${spec.name} | not built | | | |`);
    continue;
  }
  const size = statSync(bundle).size;
  const tier = spec.sizeTier ?? "none";
  const budget = BUDGETS[tier];
  const ok = size <= budget;
  if (!ok) over++;
  rows.push(`| ${spec.name} | ${tier} | ${(size / KIB).toFixed(1)} KiB | ${(budget / KIB).toFixed(0)} KiB | ${ok ? "ok" : "OVER"} |`);
}
console.log("| Control | Tier | bundle.js | Budget | Result |\n|---|---|---|---|---|\n" + rows.join("\n"));
if (over) process.exit(1);

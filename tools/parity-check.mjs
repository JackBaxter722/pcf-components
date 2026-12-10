#!/usr/bin/env node
// Parity bookkeeping gate: every spec has a parity file; "verified" requires verifiedAgainst,
// parityNotes and a recorded sizeTier. Prints a status table.
import { readFileSync, readdirSync, existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const specs = readdirSync(path.join(ROOT, "specs")).filter((f) => f.endsWith(".json") && f !== "schema.json");
let errors = 0;
const rows = [];
for (const f of specs) {
  const spec = JSON.parse(readFileSync(path.join(ROOT, "specs", f), "utf8"));
  const parityPath = path.join(ROOT, "parity", `${spec.name}.json`);
  if (!existsSync(parityPath)) {
    console.error(`ERROR: parity/${spec.name}.json missing`);
    errors++;
    continue;
  }
  const status = spec.parityStatus ?? "unverified";
  if (status === "verified" && (!spec.verifiedAgainst?.length || !spec.parityNotes || !spec.sizeTier)) {
    console.error(`ERROR: ${spec.name} is "verified" without verifiedAgainst/parityNotes/sizeTier`);
    errors++;
  }
  rows.push(`| ${spec.name} | ${status} | ${spec.fluentDelivery} | ${(spec.unmappedProps ?? []).length} |`);
}
console.log("| Control | Parity | Delivery | Unmapped props |\n|---|---|---|---|\n" + rows.join("\n"));
if (errors) process.exit(1);

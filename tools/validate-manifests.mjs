#!/usr/bin/env node
// Brief section 8 gate 1 (static part): every control's manifest must reference only resx keys
// that exist, declare the platform library its spec's fluentDelivery requires, and keep names
// aligned with its spec. The authoritative schema validation still runs inside `pcf-scripts build`.
import { readFileSync, readdirSync, existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const specs = readdirSync(path.join(ROOT, "specs")).filter((f) => f.endsWith(".json") && f !== "schema.json");
let errors = 0;
const fail = (msg) => {
  console.error("ERROR: " + msg);
  errors++;
};

for (const f of specs) {
  const spec = JSON.parse(readFileSync(path.join(ROOT, "specs", f), "utf8"));
  const fam = spec.family.toLowerCase().replace(/\s+/g, "-");
  const dir = path.join(ROOT, "packages", fam, spec.name, spec.name);
  const manifestPath = path.join(dir, "ControlManifest.Input.xml");
  const resxPath = path.join(dir, "strings", `${spec.name}.1033.resx`);
  if (!existsSync(manifestPath) || !existsSync(resxPath)) {
    fail(`${spec.name}: manifest or resx missing`);
    continue;
  }
  const xml = readFileSync(manifestPath, "utf8");
  const resx = readFileSync(resxPath, "utf8");
  const keys = new Set([...resx.matchAll(/<data name="([^"]+)"/g)].map((m) => m[1]));
  for (const m of xml.matchAll(/(?:display-name-key|description-key)="([^"]+)"/g)) {
    if (!keys.has(m[1])) fail(`${spec.name}: resx key ${m[1]} referenced but not defined`);
  }
  const hasFluentPlatform = /<platform-library name="Fluent"/.test(xml);
  if ((spec.fluentDelivery === "platform") !== hasFluentPlatform) {
    fail(`${spec.name}: fluentDelivery=${spec.fluentDelivery} but Fluent platform-library ${hasFluentPlatform ? "present" : "absent"}`);
  }
  if (!new RegExp(`constructor="${spec.name}"`).test(xml)) fail(`${spec.name}: constructor mismatch`);
  const manifestProps = [...xml.matchAll(/<property name="([^"]+)"/g)].map((m) => m[1]);
  for (const p of spec.properties) if (!manifestProps.includes(p.name)) fail(`${spec.name}: property ${p.name} missing from manifest`);
  if (spec.template === "dataset" && !/<data-set /.test(xml)) fail(`${spec.name}: dataset template without data-set`);
}
if (errors) process.exit(1);
console.log(`Manifests OK (${specs.length} specs).`);

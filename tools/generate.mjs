#!/usr/bin/env node
// Generator: specs/<Control>.json -> packages/<family>/<Control>/{ControlManifest.Input.xml,
// strings/<Control>.1033.resx, ManifestConstants.ts, README.md} and parity/<Control>.json.
// index.ts and the React view are NOT generated (brief section 3.1) — hand-written once per
// control and left alone on regeneration.
//
// Usage: node tools/generate.mjs [--check]
//   --check: write to a temp dir and diff against the committed files; exit 1 on drift (CI gate).

import { readFileSync, writeFileSync, mkdirSync, existsSync, readdirSync, rmSync } from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const SPECS_DIR = path.join(ROOT, "specs");
const CHECK = process.argv.includes("--check");
const TMP = path.join(ROOT, ".generate-check-tmp");

// PCF reserved common-event names. Only these two are verified against the live pcf-scripts
// manifest validator (see ADR-0006): it rejects `<common-event name="OnSort">` outright with
// "is not one of enum values: OnSelect,OnChange" — so the validator's reserved set is just
// {OnSelect, OnChange}, not the full brief section-5 "standard events" list ADR-0005 assumed.
// A name outside this set (OnSort, OnDismiss, OnOpenChange, etc.) must be a custom <event>.
// Extend this list only after confirming a new name against a real `pcf-scripts build` run.
const RESERVED_COMMON_EVENTS = new Set([
  "OnSelect",
  "OnChange",
]);

function familySlug(family) {
  return family.toLowerCase().replace(/\s+/g, "-");
}

function xmlEscape(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function keyFor(name, kind) {
  return `${name}_${kind}_Key`;
}

// Collect every display-name-key/description-key the manifest will reference, so the .resx
// stays exactly in sync (brief section 8 gate 1: "every property has display-name-key").
function collectResxEntries(spec) {
  const entries = [];
  const add = (key, value) => entries.push({ key, value });

  add(keyFor(spec.name, "Display"), spec.name);
  add(keyFor(spec.name, "Desc"), spec.description || `${spec.name} description`);

  for (const p of spec.properties ?? []) {
    add(keyFor(p.name, "Display"), p.name);
    add(keyFor(p.name, "Desc"), p.description || p.name);
    for (const ev of p.enumValues ?? []) {
      add(`${p.name}_${ev.name}_Display_Key`, ev.displayName);
    }
  }
  for (const ds of spec.datasets ?? []) {
    add(`${ds.name}_Display_Key`, ds.name);
    add(`${ds.name}_Desc_Key`, ds.description || ds.name);
    for (const p of ds.propertySet ?? []) {
      add(`${p.name}_Display_Key`, p.name);
      add(`${p.name}_Desc_Key`, p.description || p.name);
    }
  }
  for (const ev of spec.events ?? []) {
    // <common-event> doesn't accept display-name-key/description-key (ADR-0005); only a real
    // <event> references these resx keys.
    if (ev.isCommonEvent || RESERVED_COMMON_EVENTS.has(ev.name)) continue;
    add(keyFor(ev.name, "Display"), ev.name);
    add(keyFor(ev.name, "Desc"), ev.description || ev.name);
  }
  return entries;
}

function propertyXml(p) {
  const displayKey = keyFor(p.name, "Display");
  const descKey = keyFor(p.name, "Desc");
  const attrs = [
    `name="${xmlEscape(p.name)}"`,
    `display-name-key="${displayKey}"`,
    `description-key="${descKey}"`,
  ];
  if (p.ofType === "Enum") {
    attrs.push(`of-type="Enum"`);
  } else {
    attrs.push(`of-type="${xmlEscape(p.ofType)}"`);
  }
  attrs.push(`usage="${p.usage}"`);
  attrs.push(`required="${p.required ? "true" : "false"}"`);
  if (p.defaultValue !== undefined) attrs.push(`default-value="${xmlEscape(p.defaultValue)}"`);

  if (p.ofType === "Enum" && p.enumValues?.length) {
    const values = p.enumValues
      .map(
        (ev) =>
          `      <value name="${xmlEscape(ev.name)}" display-name-key="${p.name}_${ev.name}_Display_Key">${xmlEscape(
            ev.name,
          )}</value>`,
      )
      .join("\n");
    return `    <property ${attrs.join(" ")}>\n${values}\n    </property>`;
  }
  return `    <property ${attrs.join(" ")} />`;
}

function eventXml(ev) {
  const isCommon = ev.isCommonEvent || RESERVED_COMMON_EVENTS.has(ev.name);
  if (isCommon) {
    // Verified against the live pcf-scripts manifest validator (ADR-0005): <common-event> only
    // accepts `name` (and optionally pfx-default-value) — display-name-key/description-key are
    // rejected outright ("not allowed to have the additional property").
    return `    <common-event name="${xmlEscape(ev.name)}" />`;
  }
  const displayKey = keyFor(ev.name, "Display");
  const descKey = keyFor(ev.name, "Desc");
  return `    <event name="${xmlEscape(ev.name)}" display-name-key="${displayKey}" description-key="${descKey}" />`;
}

function datasetXml(ds) {
  const propsXml = (ds.propertySet ?? [])
    .map(
      (p) =>
        `      <property-set name="${xmlEscape(p.name)}" display-name-key="${p.name}_Display_Key" description-key="${p.name}_Desc_Key" of-type="${xmlEscape(p.ofType)}" usage="${p.usage ?? "input"}" />`,
    )
    .join("\n");
  return `    <data-set name="${xmlEscape(ds.name)}" display-name-key="${ds.name}_Display_Key" description-key="${ds.name}_Desc_Key">\n${propsXml}\n    </data-set>`;
}

function buildManifest(spec) {
  const platformLibs =
    spec.fluentDelivery === "platform"
      ? `      <platform-library name="React" version="16.14.0" />\n      <platform-library name="Fluent" version="9.46.2" />`
      : `      <platform-library name="React" version="16.14.0" />`;

  const propsXml = (spec.properties ?? []).map(propertyXml).join("\n");
  const eventsXml = (spec.events ?? []).map(eventXml).join("\n");
  const datasetsXml = (spec.datasets ?? []).map(datasetXml).join("\n");

  return `<?xml version="1.0" encoding="utf-8" ?>
<manifest>
  <control namespace="${xmlEscape(spec.namespace)}" constructor="${xmlEscape(spec.name)}" version="0.0.1" display-name-key="${keyFor(spec.name, "Display")}" description-key="${keyFor(spec.name, "Desc")}" control-type="virtual">
    <external-service-usage enabled="false" />
${propsXml}
${eventsXml}
${datasetsXml}
    <resources>
      <code path="index.ts" order="1"/>
${platformLibs}
      <resx path="strings/${spec.name}.1033.resx" version="1.0.0" />
    </resources>
  </control>
</manifest>
`;
}

function buildResx(entries) {
  const data = entries
    .map(
      (e) =>
        `  <data name="${xmlEscape(e.key)}" xml:space="preserve">\n    <value>${xmlEscape(e.value)}</value>\n  </data>`,
    )
    .join("\n");
  return `<?xml version="1.0" encoding="utf-8"?>
<root>
  <resheader name="resmimetype"><value>text/microsoft-resx</value></resheader>
  <resheader name="version"><value>2.0</value></resheader>
  <resheader name="reader"><value>System.Resources.ResXResourceReader, System.Windows.Forms</value></resheader>
  <resheader name="writer"><value>System.Resources.ResXResourceWriter, System.Windows.Forms</value></resheader>
${data}
</root>
`;
}

function buildManifestConstants(spec) {
  const lines = [];
  lines.push("// GENERATED FILE — do not hand-edit. Source: specs/" + spec.name + ".json");
  if (spec.inputEvents?.length) {
    lines.push("export const InputEvents = {");
    for (const c of spec.inputEvents) lines.push(`  ${c.name}: "${c.name}",`);
    lines.push("} as const;");
  } else if ((spec.properties ?? []).some((p) => p.name === "InputEvent")) {
    lines.push("export const InputEvents = {");
    lines.push('  // Populate with the control\'s real command prefixes once defined (ADR-0005).');
    lines.push("};");
  }
  const outputs = (spec.properties ?? []).filter((p) => p.usage === "output").map((p) => p.name);
  if (outputs.length) {
    lines.push("export const OutputProperties = [" + outputs.map((o) => `"${o}"`).join(", ") + "] as const;");
  }
  const eventNames = (spec.events ?? []).map((e) => e.name);
  if (eventNames.length) {
    lines.push("export const Events = [" + eventNames.map((e) => `"${e}"`).join(", ") + "] as const;");
  }
  return lines.join("\n") + "\n";
}

function buildReadme(spec) {
  const propRows = (spec.properties ?? [])
    .map((p) => `| ${p.name} | ${p.ofType} | ${p.usage} | ${p.required ? "yes" : "no"} | ${p.description ?? ""} |`)
    .join("\n");
  const eventRows = (spec.events ?? [])
    .map(
      (e) =>
        `| ${e.name} | ${e.isCommonEvent || RESERVED_COMMON_EVENTS.has(e.name) ? "common-event" : "event"} | ${e.description ?? ""} |`,
    )
    .join("\n");
  const unmapped = (spec.unmappedProps ?? [])
    .map((u) => `- \`${u.prop}\`: ${u.reason}`)
    .join("\n");

  return `# ${spec.name}

${spec.description ?? ""}

Family: ${spec.family} · Template: ${spec.template} · Fluent delivery: ${spec.fluentDelivery}

Storybook parity: ${(spec.storyIds ?? []).join(", ") || "not yet mapped"} — see \`parity/${spec.name}.json\`.

## Properties

| Name | Type | Usage | Required | Description |
|---|---|---|---|---|
${propRows}

## Events

| Name | Manifest element | Description |
|---|---|---|
${eventRows || "_none declared_"}

${spec.datasets?.length ? "## Datasets\n\n" + spec.datasets.map((d) => `### ${d.name}\n\n${(d.propertySet ?? []).map((p) => `- \`${p.name}\` (${p.ofType})`).join("\n")}`).join("\n\n") + "\n" : ""}
${spec.inputEvents?.length ? "## InputEvent commands\n\n" + spec.inputEvents.map((c) => `- \`${c.name}${c.arg ? ":" + c.arg : ""}\`: ${c.description ?? ""}`).join("\n") + "\n\n" : ""}## Parity

Status: ${spec.parityStatus ?? "unverified"} · Bundle tier: ${spec.sizeTier ?? "none"}

${spec.parityNotes ?? "_no notes recorded_"}

## Unmapped Fluent props

${unmapped || "_none recorded yet_"}

---
Generated from \`specs/${spec.name}.json\` by \`tools/generate.mjs\`. Do not hand-edit the tables
above — edit the spec and regenerate.
`;
}

function buildParityStub(spec) {
  if (spec.parityStatus) {
    return (
      JSON.stringify(
        {
          component: spec.name,
          status: spec.parityStatus,
          fluentDelivery: spec.fluentDelivery,
          sizeTier: spec.sizeTier ?? "none",
          verifiedAgainst: spec.verifiedAgainst ?? [],
          stories: (spec.storyIds ?? []).map((id) => ({ id, status: spec.parityStatus })),
          mapsTo: (spec.properties ?? []).map((p) => p.name),
          notes: spec.parityNotes ?? "",
          unmappedProps: spec.unmappedProps ?? [],
        },
        null,
        2,
      ) + "\n"
    );
  }
  return (
    JSON.stringify(
      {
        component: spec.name,
        stories: (spec.storyIds ?? []).map((id) => ({
          id,
          status: "partial",
          mapsTo: (spec.properties ?? []).map((p) => p.name),
          notes: "UNVERIFIED — Phase 0 generator spike stub, not yet checked against live argTypes.",
        })),
        unmappedProps: spec.unmappedProps ?? [],
      },
      null,
      2,
    ) + "\n"
  );
}

function controlPackageJson(spec) {
  const deps = { react: "16.14.0", "react-dom": "16.14.0" };
  if (spec.fluentDelivery === "platform") {
    deps["@fluentui/react-components"] = "9.46.2";
  }
  if (spec.usesIcons) deps["@fluentui/react-icons"] = "2.0.348";
  Object.assign(deps, spec.npmDependencies ?? {});
  return (
    JSON.stringify(
      {
        name: `@fluentpcf/${spec.name.toLowerCase()}`,
        version: "1.0.0",
        private: true,
        scripts: {
          build: "pcf-scripts build",
          clean: "pcf-scripts clean",
          lint: "pcf-scripts lint",
          rebuild: "pcf-scripts rebuild",
          start: "pcf-scripts start",
          test: "jest",
        },
        dependencies: deps,
        // Verified against a real `pcf-scripts build` (ADR-0006): the lint/type-check step needs
        // the full eslint toolchain below, not just pcf-scripts/typescript — Button's first build
        // failed with "Cannot find eslint config" until these were added.
        devDependencies: {
          "@eslint/js": "^9.25.1",
          "@microsoft/eslint-plugin-power-apps": "^0.2.51",
          "@types/jest": "^29.5.14",
          "@types/powerapps-component-framework": "^1.3.16",
          "@types/react": "^16.14.60",
          "@types/react-dom": "^16.9.24",
          "eslint-plugin-promise": "^7.1.0",
          "eslint-plugin-react": "^7.37.2",
          globals: "^15.15.0",
          "pcf-scripts": "^1",
          "pcf-start": "^1",
          typescript: "^5.8.3",
          "typescript-eslint": "8.44.0",
        },
      },
      null,
      2,
    ) + "\n"
  );
}

// Static project files (brief section 3.1): written once if missing, never diffed — they are
// identical boilerplate across controls (copied from the Button reference control).
function guid(name) {
  const h = createHash("sha1").update("fluent-pcf:" + name).digest("hex");
  return `${h.slice(0, 8)}-${h.slice(8, 12)}-${h.slice(12, 16)}-${h.slice(16, 20)}-${h.slice(20, 32)}`;
}

function scaffoldStatic(spec, pkgDir) {
  const buttonDir = path.join(ROOT, "packages", "components", "Button");
  const out = {};
  for (const f of ["tsconfig.json", "pcfconfig.json", "eslint.config.mjs"]) {
    out[f] = readFileSync(path.join(buttonDir, f), "utf8");
  }
  out[`${spec.name}.pcfproj`] = readFileSync(path.join(buttonDir, "Button.pcfproj"), "utf8")
    .replace("<Name>Button</Name>", `<Name>${spec.name}</Name>`)
    .replace(/<ProjectGuid>.*<\/ProjectGuid>/, `<ProjectGuid>${guid(spec.name)}</ProjectGuid>`);
  out["jest.config.js"] = `module.exports = { ...require("../../../jest.base.config.js"), rootDir: __dirname };\n`;
  // ADR-0003: any control that bundles @griffel/react (icons, bundled Fluent, charts) needs the
  // custom-webpack feature + fullySpecified:false rule.
  const needsWebpack = spec.usesIcons || spec.fluentDelivery !== "platform";
  if (needsWebpack) {
    out["webpack.config.js"] = `module.exports = {\n  module: { rules: [{ test: /\\.m?js$/, resolve: { fullySpecified: false } }] },\n};\n`;
  }
  // pcf-scripts' manifest validator rejects <event>/<common-event> nodes (e.g. OnSelect/OnChange)
  // unless pcfAllowEvents is enabled; matches the reference powercat-code-components featureconfig.
  if ((spec.events ?? []).length > 0) {
    const featureConfig = { treatValidationErrorsAsWarnings: "on", pcfAllowEvents: "on" };
    if (needsWebpack) featureConfig.pcfAllowCustomWebpack = "on";
    out["featureconfig.json"] = JSON.stringify(featureConfig, null, 2) + "\n";
  } else if (needsWebpack) {
    out["featureconfig.json"] = JSON.stringify({ pcfAllowCustomWebpack: "on" }, null, 2) + "\n";
  }
  const written = [];
  for (const [name, content] of Object.entries(out)) {
    const target = path.join(pkgDir, name);
    if (existsSync(path.join(ROOT, path.relative(CHECK ? TMP : ROOT, target))) ) continue;
    written.push([target, content]);
  }
  return written;
}

function ensureDir(p) {
  mkdirSync(p, { recursive: true });
}

// Every control reports its rendered size (AutoWidth/AutoHeight, set by packages/core/size.ts)
// so Power Fx can read Self.AutoWidth/Self.AutoHeight. Injected here so specs don't repeat it;
// opt out with "reportsSize": false.
function withSizeOutputs(spec) {
  if (spec.reportsSize === false) return spec;
  const have = new Set((spec.properties ?? []).map((p) => p.name));
  const extra = [
    ["AutoWidth", "Rendered width of the control in pixels (responsive: follows the allocated width)."],
    ["AutoHeight", "Rendered content height of the control in pixels."],
  ]
    .filter(([name]) => !have.has(name))
    .map(([name, description]) => ({ name, ofType: "Whole.None", usage: "output", required: false, description }));
  return { ...spec, properties: [...(spec.properties ?? []), ...extra] };
}

function generateOne(specPath, outRoot) {
  const spec = withSizeOutputs(JSON.parse(readFileSync(specPath, "utf8")));
  const family = familySlug(spec.family);
  const pkgDir = path.join(outRoot, "packages", family, spec.name);
  const controlDir = path.join(pkgDir, spec.name);
  const stringsDir = path.join(controlDir, "strings");

  ensureDir(stringsDir);

  const files = {
    [path.join(controlDir, "ControlManifest.Input.xml")]: buildManifest(spec),
    [path.join(stringsDir, `${spec.name}.1033.resx`)]: buildResx(collectResxEntries(spec)),
    [path.join(controlDir, "ManifestConstants.ts")]: buildManifestConstants(spec),
    [path.join(pkgDir, "README.md")]: buildReadme(spec),
    [path.join(outRoot, "parity", `${spec.name}.json`)]: buildParityStub(spec),
  };

  // package.json: generated once; if it already exists, leave it (a human may have added real
  // deps beyond the generator's starter set) — only write, or check for drift, when missing from
  // the real committed tree (always ROOT, even when outRoot is --check's scratch dir: checking
  // existsSync against outRoot would always be false for a fresh scratch dir and force a false
  // "drift" on every already-generated package.json).
  const pkgJsonPath = path.join(pkgDir, "package.json");
  const committedPkgJsonPath = path.join(ROOT, "packages", family, spec.name, "package.json");
  if (!existsSync(committedPkgJsonPath)) {
    files[pkgJsonPath] = controlPackageJson(spec);
  }

  // Scaffold files are only written for a real run (not into the --check scratch dir).
  if (!CHECK) {
    for (const [target, content] of scaffoldStatic(spec, pkgDir)) files[target] = content;
  }

  for (const [filePath, content] of Object.entries(files)) {
    ensureDir(path.dirname(filePath));
    writeFileSync(filePath, content, "utf8");
  }
  return { spec, files: Object.keys(files) };
}

function main() {
  const specFiles = readdirSync(SPECS_DIR).filter((f) => f.endsWith(".json") && f !== "schema.json");
  if (specFiles.length === 0) {
    console.log("No specs found in specs/.");
    return;
  }

  if (!CHECK) {
    for (const f of specFiles) {
      const { spec, files } = generateOne(path.join(SPECS_DIR, f), ROOT);
      console.log(`Generated ${spec.name}: ${files.length} files`);
    }
    return;
  }

  // --check mode: generate into a temp dir and diff against committed output.
  const tmp = TMP;
  rmSync(tmp, { recursive: true, force: true });
  let drift = false;
  for (const f of specFiles) {
    const { files } = generateOne(path.join(SPECS_DIR, f), tmp);
    for (const tmpFile of files) {
      const rel = path.relative(tmp, tmpFile);
      const committedFile = path.join(ROOT, rel);
      if (!existsSync(committedFile)) {
        console.error(`DRIFT: missing committed file ${rel}`);
        drift = true;
        continue;
      }
      const a = readFileSync(tmpFile, "utf8");
      const b = readFileSync(committedFile, "utf8");
      if (a !== b) {
        console.error(`DRIFT: ${rel} does not match generator output`);
        drift = true;
      }
    }
  }
  rmSync(tmp, { recursive: true, force: true });
  if (drift) {
    console.error("\nGenerated files are out of date. Run `npm run generate` and commit the result.");
    process.exit(1);
  }
  console.log("Generated files are up to date.");
}

main();

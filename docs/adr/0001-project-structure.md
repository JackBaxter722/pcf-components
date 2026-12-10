# ADR-0001: One `.pcfproj` per control, in an npm-workspace monorepo

Status: Accepted
Date: 2026-12-10

## Context

Section 3.2 of the mission brief flags the reference repo's per-control `node_modules`/
`package-lock.json` as a scaling problem for 150+ controls, and asks us to verify, empirically,
whether `pcf-scripts`/`pac pcf` supports multiple controls per project, and whether workspace
hoisting is viable.

## What we tested

1. `pac pcf init -ns FluentCAT -n Button -t field -fw react -o ./Button` — scaffolds one
   `.pcfproj`, one `ControlManifest.Input.xml` (single `<control>` element), one `package.json`
   with its own `node_modules`.
2. Ran `pac pcf init` a second time (`-n Badge`) with `--outputDirectory .` pointed at the
   *same* directory as an existing `.pcfproj`. Result:
   ```
   Error: PowerApps component framework project creation failed. The current directory
   already contains a project. Please create a new directory and retry the operation.
   ```
   The CLI actively refuses to scaffold a second control into an existing `.pcfproj` directory.
   `Button.pcfproj`'s MSBuild import (`Microsoft.PowerApps.VisualStudio.Pcf.targets`, via the
   `Microsoft.PowerApps.MSBuild.Pcf` NuGet package) is undocumented for multi-manifest discovery
   beyond the single `<Name>/<Name>/ControlManifest.Input.xml` the CLI generates, and nothing in
   the current Microsoft Learn docs (`pac pcf`, `platform-library`, React controls & platform
   libraries pages) describes a supported multi-control-per-project layout. The reference repo
   (`microsoft/powercat-code-components`) also uses one `.pcfproj` per control throughout — see
   `docs/reference-analysis.md`.
3. Built the control (`npm run build` → `pcf-scripts build`) standalone: succeeded, 7.59 KiB
   `bundle.js` (React/Fluent externalized as platform libraries, confirming the documented
   bundle-size win).
4. Moved the same control under an npm-workspaces root (`"workspaces": ["Button"]`) with **no**
   local `node_modules` for the control (full hoist to the workspace root). `npm install`
   succeeded and fully hoisted (734 packages, zero files under `Button/node_modules`). The build
   then **failed** at two points, both root-caused to the CLI-generated `tsconfig.json`
   hardcoding a non-portable relative path:
   ```json
   {
     "extends": "./node_modules/pcf-scripts/tsconfig_base.json",
     "compilerOptions": { "typeRoots": ["node_modules/@types"] }
   }
   ```
   - `"./node_modules/..."` is a literal relative path (not a bare module specifier), so it does
     **not** benefit from Node's upward `node_modules` resolution. With deps hoisted to the
     workspace root, `Button/node_modules` doesn't exist, so the ESLint step (which uses
     `typescript-eslint`'s `projectService` to re-resolve the project's tsconfig) silently fell
     back to a config without `strictNullChecks`, failing
     `@typescript-eslint/prefer-nullish-coalescing`.
   - Fixing `extends` to a bare specifier (`"extends": "pcf-scripts/tsconfig_base.json"`, which
     *does* use Node module resolution and finds the hoisted root copy) fixed ESLint but then
     broke the webpack/`ts-loader` compile step with `TS2503: Cannot find namespace
     'ComponentFramework'`, because `typeRoots: ["node_modules/@types"]` is the same kind of
     literal relative path, now pointing at a non-existent local `@types` folder instead of
     letting TypeScript's default ancestor lookup find the hoisted `@types/powerapps-component-
     framework`.
   - **Fix verified**: drop the `typeRoots` override entirely and keep only
     `"extends": "pcf-scripts/tsconfig_base.json"`. TypeScript's default `types`/`typeRoots`
     behav3or already walks up through ancestor `node_modules/@types` directories, so it finds
     the hoisted types without any explicit path. Rebuilt — succeeded, identical 7.59 KiB bundle.

## Decision

- **One `.pcfproj` / one control per `packages/<family>/<Control>/` folder**, matching the
  reference repo and the only layout `pac pcf init` and its MSBuild targets actually support.
  We are not fighting the CLI on this axis.
- **Root-level npm workspace** (`"workspaces": ["packages/*"]`) to hoist `node_modules` and kill
  the "150 copies of `pcf-scripts`/`react`/`typescript-eslint`" problem the brief calls out.
  Verified empirically to work once the generated `tsconfig.json` is fixed (see below) — this is
  the single most important correctness rule for the manifest/config **generator** (section 3.1):
  it must never emit a `tsconfig.json` with a `./node_modules/...`-prefixed `extends`, and must
  not set `typeRoots` at all (let TypeScript's ancestor lookup do its job). The generator's golden
  template for `tsconfig.json` is now just:
  ```json
  { "extends": "pcf-scripts/tsconfig_base.json" }
  ```
- Shared plumbing (theme bridge, event channel, dataset mapping, icon registry, i18n, a11y
  helpers, test mocks — section 3.3) lives in `packages/core`, a normal workspace package each
  control `package.json` depends on via `"@fluentpcf/core": "*"` (workspace protocol).
- `packages/core` is **not** itself a `.pcfproj` — it's a plain TS library package, built with
  `tsc` only, consumed as source/declarations by each control's webpack bundle (no publish step
  needed inside the monorepo).

## Consequences

- CI/build tooling (`tools/run-workspaces.mjs`) must run `pcf-scripts build/lint/test` per
  workspace package that has a `.pcfproj`, not blanket `npm run build` at the root (there is no
  single root build target PCF understands).
- The generator (section 3.1) owns `tsconfig.json`, `package.json` and `ControlManifest.Input.xml`
  per control; a human/agent should never hand-edit the `extends`/`typeRoots` lines back to the
  CLI's default literal-path form.
- This does **not** solve "every non-platform dependency is bundled per control" (section 3.5,
  e.g. charts/Copilot) — hoisting only dedupes `node_modules` on disk and install time; each
  control's `pcf-scripts` webpack build still produces its own `bundle.js` with its own copy of
  any non-platform-library dependency it imports. That is addressed separately by the icon
  registry (ADR-0003) and the charts/Copilot bundle-size spikes (ADR-0004).

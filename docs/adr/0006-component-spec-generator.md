# ADR-0006: `ComponentSpec` schema + generator, build-verified 3-for-3

Status: Accepted
Date: 2026-12-10

## Context

Brief section/Phase 0 (f) asks for a spike proving that per-control manifests, resx and
constants can be generated from a single declarative spec rather than hand-written per control —
the only way the eventual 70+-control inventory stays maintainable and in sync with the brief's
property/event mapping tables. This had to be proven against the real `pcf-scripts build`
pipeline, not asserted from reading the schema.

## What we built

- **`specs/schema.json`** — a JSON Schema for `ComponentSpec`: `name`/`namespace`/`family`,
  `template` (`field` | `dataset`), `fluentDelivery` (`platform` | `bundled` | `bundled-private`,
  per ADR-0002/0004), `usesIcons` (per ADR-0003), `properties[]`, `events[]`, `datasets[]`
  (dataset templates only), and `unmappedProps[]` (feeds the brief's gap report / `parity/*.json`).
  `index.ts` and the React view are explicitly **out of scope** for generation — hand-written,
  matching how DetailsList/Card are built in the reference repo (`docs/reference-analysis.md`):
  the manifest/plumbing is mechanical, the view logic is not.
- **`tools/generate.mjs`** — reads every `specs/*.json`, emits per control:
  `ControlManifest.Input.xml`, `strings/<Name>.1033.resx`, `ManifestConstants.ts`, `README.md`
  (property/event tables), and `parity/<Name>.json`. `package.json` is generated **once** — if
  `packages/<family>/<Name>/package.json` already exists, the generator leaves it alone, because
  a human adds the real eslint/type toolchain devDependencies a working `pcf-scripts build`
  actually needs (see "What build-verification found," below) and those aren't the generator's
  concern.
- **`--check` mode**: regenerates every spec into a scratch directory and diffs byte-for-byte
  against the committed output; non-zero exit and a `DRIFT: <file>` line per mismatch. Intended as
  a CI gate so a hand-edited manifest or a spec change that wasn't regenerated is caught before
  merge.
- **Three real specs** — `Button.json` (field), `Input.json` (field), `DataGrid.json` (dataset,
  with a `Records`/`Columns` dataset pair and `property-set` columns) — covering both PCF
  templates, not just the simplest case.

## What build-verification found (not assumed — each item below broke a real build first)

1. **`OnSelect`/common-event routing (carried over from ADR-0005).** The generator's
   `RESERVED_COMMON_EVENTS` table decides `<common-event>` vs. custom `<event>` per event name.
2. **New finding, DataGrid: the reserved set is `{OnSelect, OnChange}` only — not the brief's
   full section-5 "standard events" list.** The first-draft generator (copying ADR-0005's
   unverified assumption) put `OnSort`, `OnDismiss`, `OnOpenChange`, `OnPageChange`, `OnFocus`,
   `OnBlur` in `RESERVED_COMMON_EVENTS` too. Building DataGrid with `<common-event name="OnSort">`
   failed the real manifest validator:
   ```
   [pcf-1014] [Error] Manifest validation problem: instance.manifest.control[0].common-event[0].$.name
   is not one of enum values: OnSelect,OnChange
   ```
   **Fix applied**: `RESERVED_COMMON_EVENTS` now holds only the two verified names; `OnSort` (and
   every other brief "standard event" name) is emitted as a custom `<event>` with
   `display-name-key`/`description-key`, which the generator already had logic for. This directly
   closes the open item ADR-0005 flagged under Consequences ("verify the full reserved list ...
   before the generator ships") — it was wrong, not just unverified, and the real list is much
   smaller than assumed. **Any future spec using a section-5 "standard event" name should expect
   a custom `<event>`, not `<common-event>`, unless that specific name is re-verified.**
3. **`--check` false-positive on `package.json`.** The first version of `--check` always
   regenerated `package.json` into the scratch dir and diffed it against the committed one — but
   the committed ones carry real devDependencies (`@microsoft/eslint-plugin-power-apps`,
   `typescript-eslint`, etc.) the generator's minimal starter set never had, so `--check` reported
   drift on every control, always, even with nothing wrong. **Fixed two ways**: (a) the generator's
   starter `devDependencies` now matches the real, verified-necessary set (the same list Button's
   first build needed — see below), so a freshly generated package.json needs no hand-editing to
   build; (b) `--check`'s existence test for "should I diff this file" now checks the real
   committed path, not the scratch-dir path (which is always empty on a fresh run and so always
   looked "missing"), matching normal-mode's existing "leave it if present" rule exactly.
4. **React.createElement typing, not a generator issue but a real finding worth recording for
   future specs' hand-written views**: calling `React.createElement(SomeFluentComponent, {...})`
   without a `React.createElement<XProps>(...)` type argument can silently resolve to the wrong
   overload and produce opaque `No overload matches this call` errors (hit on `Input`), or an
   `Unsafe assignment of an error typed value` ESLint error that doesn't point at the real cause
   (hit on `DataGrid` — the real error, visible only via direct `tsc --noEmit`, was a wrong field
   name, `sortColumns` vs. the real `sortColumn`). **Lesson for the generator's future scaffolded
   `index.ts` starter**: always generate the explicit `React.createElement<XProps>(...)` form, and
   when ESLint reports an opaque "error typed value," run `tsc --noEmit` directly first — it names
   the real defect.
5. **Fluent's render-prop grid components (`DataGridRow`/`DataGridBody`) don't mix cleanly with
   `React.createElement`'s key+children overloads** outside JSX: passing `key` forces the
   props-object overload, which then requires `children` inside that same object rather than as a
   third `createElement` argument — otherwise TypeScript reports a misleading "missing children"
   error pointing at the wrong prop. Fixed by moving the render function into the props object,
   with a scoped `eslint-disable` for `react/no-children-prop` (the rule assumes JSX is available,
   which a `.ts`, non-`.tsx` PCF control file does not use).

## Build-verification results: 3 for 3

All three generated-plus-hand-written controls pass the real `pcf-scripts build` (manifest
validation + ESLint + webpack), after `npm install` across the full workspace:

| Control  | Template | Bundle size | Notes |
|----------|----------|-------------|-------|
| Button   | field    | 5.37 KiB    | Confirmed in the original spike (unchanged by this ADR's fixes) |
| Input    | field    | 6.1 KiB     | `Field` + `Input`, bound `Value`, `OnChange` common-event |
| DataGrid | dataset  | 10.9 KiB    | `Records`/`Columns` datasets, custom `OnSort` event, `InputEvent` command channel per ADR-0005 |

`node tools/generate.mjs --check` passes clean (no drift) against all three committed outputs.

## Decision

1. Adopt `ComponentSpec` + `tools/generate.mjs` as the Phase 1+ generator foundation, with the
   `RESERVED_COMMON_EVENTS` fix (item 2) and the `--check` fix (item 3) carried forward as the
   correct baseline — not the ADR-0005-era assumptions.
2. The generator's starter `package.json` devDependency set is now the verified-working set; a
   control package should build without hand-editing it beyond adding genuinely new runtime deps.
3. Before Phase 2 adds any control that uses a brief section-5 "standard event" name other than
   `OnSelect`/`OnChange`, re-verify it against a real `pcf-scripts build` the same way — do not
   assume it is reserved just because the brief lists it as "standard."
4. Document the `React.createElement<XProps>(...)` typing pattern (item 4) and the render-prop
   `key`+`children` ordering (item 5) as house style for every hand-written `index.ts`, so Phase 1
   doesn't rediscover them per control.

## Consequences

- `parity/*.json` generation is proven for 3 controls; it has not yet been checked against a real
  completed parity accounting (Phase 1 scope — these stubs currently just restate the spec).
- The generator still doesn't scaffold `index.ts` itself (by design, per Context) — a future
  enhancement could emit a minimal starter view plus the `React.createElement<XProps>` pattern
  from item 4, but that's explicitly deferred, not attempted here.
- `RESERVED_COMMON_EVENTS` is now a 2-entry allowlist that must be grown deliberately, one verified
  name at a time — this trades convenience (most section-5 names stay custom `<event>`s) for
  correctness (no more silently-wrong assumptions baked into generated manifests).

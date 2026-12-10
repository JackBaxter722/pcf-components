# Phase 0 report — stop point for user review

Date: 2026-12-10
Branch: `claude/pcf-phase-0-completion-bw849o`

Per the brief's own instruction ("Phase 0 ... stop for my review at the end"), this is that
report. Nothing in Phase 1 has started. Everything below is in the repo now, committed and
pushed.

## 1. What was built

**Scaffold**: npm-workspace monorepo (`packages/core`, `packages/components/*`), lint/format
config, folder skeleton for `specs/`, `inventory/`, `parity/`, `tools/`, `solutions/`, `docs/adr/`.

**Reference study**: `docs/reference-analysis.md` — grounded in the real
`microsoft/powercat-code-components` source (DetailsList's manifest/dataset pattern, DonutChart's
dataset, Card's common-event usage, the real `ModernThemeGenerator`, `version-stamp.js`,
`Solution.cdsproj`, Jest config/mocks, CI workflow).

**Inventory** (`inventory/`), from live sources:
- 75 Storybook components (68 Components, 3 Preview, 3 Compat, 1 Utilities) from
  `react.fluentui.dev/index.json`.
- 25 real `@fluentui/react-charts@9.3.30` exports from its own `.d.ts`, cross-checked against the
  brief's claimed list (confirmed `PieChart`/`TreeChart` unavailable; found `FunnelChart`, which
  the brief missed).
- Copilot export catalogue (reused from prior research in the sibling `codeapps` repo, not
  re-derived).
- **Both inventory gaps flagged in the last handoff are now resolved**: `HorizontalBarChartVariant`
  is a 2-value props enum on `HorizontalBarChart` (not a separate "multi-stacked" chart — that
  resolves to the already-listed `VerticalStackedBarChart`/`GroupedVerticalBarChart`), and the
  real per-chart docs/story-parity source is `microsoft.github.io/fluentui-charting-contrib`
  (not the main Storybook, which has none) — that host is now on this environment's network
  allowlist and confirmed reachable, ready for Phase 4 to walk for per-chart usage content.

**Six ADRs**, each backed by a real, executed empirical spike:

| ADR | Decision | Key verified finding |
|---|---|---|
| 0001 | One `.pcfproj` per control; npm-workspace hoisting | CLI refuses multi-control projects; hoisting needs the generated `tsconfig.json`'s default path literal fixed |
| 0002 | Fluent version / platform-library pin | Docs say 9.4.0–9.46.2; `pac pcf init` currently scaffolds 9.68.0 — **unresolved discrepancy**, needs a real Dataverse environment to settle |
| 0003 | Icon registry / bundle budget | One icon import costs 457 KiB; needs `featureconfig.json` + `webpack.config.js` workaround for a real `@griffel/react` ESM bug |
| 0004 | Charts/Copilot bundling | One `DonutChart` = 3.69 MiB; Copilot packages peer-require Fluent ≥9.69.0, hard-conflicting with the 9.46.2 pin — proven by a real `npm ERESOLVE` |
| 0005 | Event scheme (`<event>` + outputs + `InputEvent`) | Built and unit-tested (11/11 assertions) end to end; `OnSelect` is reserved |
| 0006 | `ComponentSpec` schema + generator | **3-for-3 real builds** (Button, Input, DataGrid); found the *actual* PCF reserved-common-event set is just `{OnSelect, OnChange}` — ADR-0005's assumption that more section-5 "standard events" were reserved was wrong, not just unverified; fixed two real generator bugs this surfaced |

**`docs/copilot-support-notice.md`**: live npm-registry findings — every `@fluentui-copilot/*`
package checked carries a "for internal use only" banner, `flair` is explicitly "not
production-ready... should never be used in product," and `react-copilot-theme`/`react-provider`
peer-require Fluent ≥9.69.0 (confirmed twice: once empirically via `npm install`, once via
registry metadata). Gates all Copilot work behind explicit user sign-off before Phase 5.

**Generator spike, now build-verified 3-for-3**: `specs/schema.json` + `tools/generate.mjs`,
with real specs and real `pcf-scripts build` passes for all three reference controls:

| Control | Template | Bundle | What it wires |
|---|---|---|---|
| Button | field | 5.37 KiB | Fluent `Button`, `OnSelect` common-event |
| Input | field | 6.1 KiB | Fluent `Field`+`Input`, bound `Value`, `OnChange` common-event |
| DataGrid | dataset | 10.9 KiB | Fluent `DataGrid`, `Records`/`Columns` datasets, custom `OnSort` event, `InputEvent` command channel |

`node tools/generate.mjs --check` passes clean (no drift) for all three.

## 2. Bundle-size picture so far

| Scenario | Size |
|---|---|
| Baseline control, no Fluent import (platform library only) | ~5–11 KiB (Button/Input/DataGrid above) |
| + one Fluent icon | +457 KiB (griffel/stylis/icon chunk siblings, none shared with host) |
| + one chart (`DonutChart`) | 3.69 MiB (pulls a full private `react-dom` copy) |
| Copilot control | needs its own fully private Fluent+React instance — size not yet measured, blocked on the peer-dependency conflict itself, not just size |

## 3. Parity accounting — rough, early

Only 3 of ~75+25 inventory entries have specs/parity stubs at all (`parity/Button.json`,
`Input.json`, `DataGrid.json`), and each is explicitly marked `"status": "partial"` /
`"UNVERIFIED — Phase 0 generator spike stub, not yet checked against live argTypes"`. Treat any
parity percentage right now as **not meaningful** — real parity accounting starts in Phase 1,
against real Storybook `argTypes`, not this spike's stub data.

## 4. Open questions carried into Phase 1

1. **9.68.0 vs. 9.46.2 platform-library discrepancy (ADR-0002)** — unresolved; needs an actual
   `pac auth` login against a real Dataverse environment to settle, which this unattended
   session cannot do.
2. **`RangeSlider`** — no matching npm package or export found anywhere; left `UNVERIFIED`
   (ADR-0002). Needs a fresh look once more of the Fluent ecosystem is mapped.
3. ~~**Charts story-parity source is network-blocked**~~ — **Resolved**:
   `microsoft.github.io/fluentui-charting-contrib` is real, located, and now on this
   environment's network allowlist (confirmed reachable, HTTP 200). Available for Phase 4's
   per-chart usage-example research.
4. **Copilot packages are explicitly marked internal-only by Microsoft, with `flair` additionally
   "not production-ready."** No Copilot control should be built — even experimentally — without
   this notice being re-read and the user explicitly saying go, per brief section 4.3.

## 5. Proposed Phase 1 plan

Phase 1's three reference controls (Button, Input, DataGrid) are already scaffolded as specs and
all three now build-verified end to end — that part of Phase 1 is effectively a head start, not a
clean start. What Phase 1 still needs to add:

1. **Full Fluent parity**, not just the first-cut properties in the current specs — walk each
   control's real Storybook `argTypes` (not the generator-spike stub parity files) and update
   `specs/*.json` + regenerate, closing every `unmappedProps` entry that's actually mappable.
2. **`packages/core`'s real shared plumbing** — right now it's a placeholder file. Needs: a theme
   bridge (host theme → Fluent theme), the shared `InputEvent` command parser (ADR-0005
   Decision 2), dataset-mapping helpers (used by DataGrid-style controls), an icon registry
   helper (ADR-0003), i18n helpers, a11y helpers, and shared Jest mocks/test harness (matching
   the reference repo's `jest.config.js`/`__mocks__` convention).
3. **Real Jest test suites per control** (brief section 8's quality gates), not just the
   `ts-node` one-off harness ADR-0005's spike used.
4. Re-verify the 9.68.0/9.46.2 discrepancy and the `RangeSlider` gap before committing a final
   platform-library version in any control's manifest.

**This report is the stop point. Phase 1 does not start until you've reviewed this and said go.**

# ADR-0004: Charts and Copilot bundling, and the theme-context collision risk

Status: Accepted
Date: 2026-12-10

## Context

Charts (`@fluentui/react-charts`) and Copilot (`@fluentui-copilot/*`) are not platform libraries
(brief sections 4.2, 4.3, 6). We need to measure real bundle size and test whether bundling them
alongside the platform's Fluent instance creates a second, disconnected Fluent/React context
("two copies of Fluent contexts means no theme" — section 6).

## What we tested

### Charts

Added a real `DonutChart` (from `@fluentui/react-charts`, the actual npm package, real
`ChartDataPoint`/`IDonutChartProps` types — not a mock) to a `pac pcf init --framework react`
control that also renders a platform-library `Label`. Hit the same `@griffel/react`
`fullySpecified` ESM resolution error as ADR-0003 (same root cause, same
`featureconfig.json`/`webpack.config.js` fix). After the fix:

- **`bundle.js`: 3.69 MiB**, 355 bundled modules, including a full copy of `react-dom`
  (`react-dom.development.js`, >500 KiB on its own per Babel's size warning) — `react-charts`
  pulls in `react-dom` directly, which is *not* externalized by the React platform library (only
  `react` itself is).
- This is ~480x the 7.59 KiB icon-free baseline, and ~8x the single-icon 457 KiB figure from
  ADR-0003. One chart control alone would consume most of a realistic solution-level size budget.

### Copilot

Checked the real, live npm `peerDependencies` (not assumed) for two representative Copilot
packages:

| Package | Requires (peer) |
|---|---|
| `@fluentui-copilot/react-copilot-theme@0.1.11` | `@fluentui/react-components: >=9.69.0 <10.0.0` |
| `@fluentui-copilot/react-provider` | `@fluentui/react-components: >=9.69.0 <10.0.0` |

**This is above both the documented manifest ceiling (`<=9.46.2`) and the version actually loaded
by the platform at runtime (`9.68.0`)** (ADR-0002). We confirmed this is a hard conflict, not a
theoretical one: installing `@fluentui-copilot/react-copilot-theme` into a project that already
has `@fluentui/react-components@9.46.2` (the version we'd pin for platform-library type-checking)
fails outright:
```
npm error ERESOLVE unable to resolve dependency tree
npm error peer @fluentui/react-components@">=9.69.0 <10.0.0" from @fluentui-copilot/react-copilot-theme@0.1.11
```

**Conclusion, verified, not inferred:** a Copilot control cannot use the platform-library Fluent
mechanism at all. It must bundle its own private `@fluentui/react-components` (>=9.69.0) plus
whichever Copilot packages it needs. If a canvas app/model-driven form places both a platform-
library control (or any Fluent-v9-platform control) and a Copilot control on the same page, the
page now contains **two independent React/Fluent/Griffel module instances** — the platform's and
the Copilot control's privately bundled one. They do not share React context, so:
- Theme changes applied through the platform's `FluentProvider`/tokenTheme do **not** propagate
  into the Copilot control's private Fluent tree.
- Any attempt to nest a platform-library Fluent component inside a Copilot-bundled tree (or vice
  versa) risks duplicate/conflicting `FluentProvider` context, which is exactly the "two copies of
  Fluent contexts means no theme" failure mode the brief named as a risk to check — now confirmed
  empirically rather than assumed.

## Decision

1. **Charts and Copilot both go in their own solutions** (brief section 7/9: `solutions/charts`,
   `solutions/copilot`), never sharing a bundle budget tier with ordinary platform-library
   `Components/*` controls (ADR-0003's "none"/"icons" tiers).
2. **Charts size budget: 4 MiB per control**, set just above the measured 3.69 MiB single-
   `DonutChart` baseline, pending a second data point from a more complex chart (e.g.
   `VerticalBarChart` grouped/stacked) before Phase 4 locks the number. `react-dom` is bundled
   whether or not the control needs it — investigate in Phase 4 whether it can be externalized
   via a custom `webpack.config.js` `externals` entry aliasing it to the platform's own
   `Reactv16`/DOM global, which would materially shrink this; not attempted in this spike (out of
   scope for Phase 0, flagged for Phase 4's first review).
3. **Copilot controls always bundle their own Fluent v9 (>=9.69.0), never declare
   `<platform-library name="Fluent">`.** Every Copilot control's manifest and README must
   document, explicitly and visibly, that it renders in its own Fluent context and will not pick
   up host app theme changes live — this is the gap the brief's `docs/copilot-support-notice.md`
   and "mark every Copilot control experimental" instruction (section 4.3) exist to cover.
4. **Do not mix a Copilot control and a platform-library-Fluent control inside the same visual
   container expecting shared theming.** Document this as a hard constraint in
   `docs/container-pattern.md` once that doc exists (Phase 2+), not just a note.
5. Per the brief's explicit instruction (section 4.3), this ADR itself is the "stop and ask" point
   for Copilot: several `@fluentui-copilot/*` packages are marked "internal use only" by their
   maintainers and `flair` is explicitly "not production-ready." Phase 5 (Copilot) must not start
   without the user's separate, explicit confirmation, even though this spike's technical findings
   are complete.

## Consequences

- `tools/size-report.mjs` needs a third tier (`charts`) with its own budget, and a fourth
  (`copilot`) once Phase 5 numbers exist.
- The generator's `ComponentSpec.fluentDelivery` field (ADR-0002) gains a third value for charts/
  Copilot: `"bundled-private"`, distinct from ADR-0002's generic `"bundled"` (which covers
  Preview/Compat `Components/*` members still compatible with a *recent* `@fluentui/react-
  components`, just not the manifest's `<=9.46.2` ceiling) — Copilot and charts bundle an
  entirely separate Fluent major-compatible range, with real context-isolation consequences, not
  just a size cost.

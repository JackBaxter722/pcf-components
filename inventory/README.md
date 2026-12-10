# Inventory — live-source extraction

Extracted 2026-12-10 from live sources. Raw source snapshots are kept alongside the derived
JSON for traceability.

## Storybook components (`storybook-components.json`)

Source: `https://react.fluentui.dev/index.json` (417 KB, 1149 story entries), saved verbatim as
`storybook-raw-index.json`.

| Family | Count |
| --- | --- |
| Components | 68 |
| Preview Components | 3 |
| Compat Components | 3 |
| Utilities (renderable only) | 1 |
| **Total** | **75** |

Skipped per the mission brief's rules: `Concepts/` (173 entries), `Theme/` (8), `Migration
Shims/` (64), `Motion/` (89, not mentioned in the brief but clearly non-UI motion-hook docs, same
treatment as "pure hooks"). Within `Utilities/` (42 entries), only `AriaLiveAnnouncer` is a
renderable component; `useAnnounce`, `useTypingAnnounce`, all of `Focus Management/*`,
`Positioning/useSafeZoneArea`, and `Theme/createCSSRuleFromTheme` are hooks/functions and were
excluded.

**Grouping note:** several `Components/` entries nest a further level in the Storybook nav (e.g.
`Components/Button/CompoundButton`, `Components/Badge/PresenceBadge`, `Components/Tag/TagGroup`).
Each of those is recorded as its own component with a `group` field pointing at the parent nav
node, matching the brief's explicit sub-lists (Button family, Badge family, Card family,
Carousel family, Menu family, Tag family). `Components/Portal/toMountNodeProps` is flagged with a
`notes` field — it's a utility function, not a renderable component, and should probably be
excluded from the real control count during spec-writing.

This exceeds the brief's "floor" list (which enumerated ~60 names) by a handful, mostly because
the brief's list undercounted a few Preview/Compat items and collapsed some sub-family members.

**Everything in this file has `"status": "unverified"`** — per the brief, status should only
flip to verified once `argTypes`/story source has actually been read from
`packages/react-components/*/stories/` in the `microsoft/fluentui` monorepo (a separate,
heavier task than this inventory pass).

## Charts (`charts.json`)

Source: `https://unpkg.com/@fluentui/react-charts@9.3.30/dist/index.d.ts` (real, fetched type
declarations — 5815 lines), package metadata from the same version's `package.json`
(`charts-package.json`). **Not** sourced from Storybook: the main Fluent v9 Storybook
(`react.fluentui.dev`) contains **no Charts section browsable the same way as other
components** — searching its full index for any title or id containing "chart" turns up only a
single Concepts migration-guide doc page (`Concepts/Migration/from v8/Components/Charts
Migration`).

**Gap resolved**: a chart-specific docs/intro route does exist inside the main Storybook, linked
from the `@fluentui/react-charts` npm README as `aka.ms/fluentcharting` —
`https://react.fluentui.dev/?path=/docs/charts_introduction--docs` — but it's a client-rendered
SPA route, not separately crawlable the way `index.json` is. The real, substantive per-chart
docs/story-equivalent content lives on a **separate dedicated site**:
`https://microsoft.github.io/fluentui-charting-contrib` (repo `microsoft/fluentui-charting-contrib`),
with per-concept pages such as `.../docs/Charting-Concepts/HorizontalBarChart` and
`.../docs/Charting-Concepts/StackedBarChart`. That host is **not yet on this environment's
network allowlist** (confirmed via a direct `curl` returning a proxy 403, after confirming via
search that the URLs themselves are real) — add `microsoft.github.io` to the allowlist before
Phase 4 if per-chart story-parity content from that site is needed; until then, treat the chart
inventory below as **npm-exports-only for API shape**, with that site as the known, real
source for story-equivalent parity content once reachable.

25 component-level exports verified directly in the real `.d.ts` (not guessed):

`AnnotationOnlyChart`, `AreaChart`, `CartesianChart`, `ChartAnnotationLayer`, `ChartPopover`,
`ChartTable`, `DeclarativeChart`, `DonutChart`, `FunnelChart`, `GanttChart`, `GaugeChart`,
`GroupedVerticalBarChart`, `HeatMapChart`, `HorizontalBarChart`, `HorizontalBarChartWithAxis`,
`Legends`, `LineChart`, `PolarChart`, `ResponsiveContainer`, `SankeyChart`, `ScatterChart`,
`Sparkline`, `VegaDeclarativeChart`, `VerticalBarChart`, `VerticalStackedBarChart`.

Cross-check against the brief's claimed list:

- **Confirmed unavailable, as the brief said**: `PieChart` (use `DonutChart`), `TreeChart` (not
  available) — neither exists in the `.d.ts`.
- **Confirmed present, as the brief said**: `AreaChart`, `DonutChart`, `GaugeChart`,
  `HeatMapChart`, `HorizontalBarChart`, `HorizontalBarChartWithAxis`, `Legends`, `LineChart`,
  `SankeyChart`, `Sparkline`, `VerticalBarChart`, `GroupedVerticalBarChart`,
  `VerticalStackedBarChart`, `ScatterChart`, `GanttChart`, `DeclarativeChart` (the
  "Plotly-schema" chart).
- **Gap resolved — no separate "multi-stacked" export exists.** `HorizontalBarChartVariant` is
  confirmed, directly from the real `.d.ts`, to be a two-member props enum on `HorizontalBarChart`
  itself (`PartToWhole`, `AbsoluteScale`) — not a stacked/multi-stacked rendering mode, and not a
  separate component. A grep of the real `.d.ts` for `MultiStackedBarChart` returns zero matches:
  that name does not exist anywhere in the package. The brief's "multi-stacked" reference
  resolves instead to two real, separate, already-listed exports: `VerticalStackedBarChart`
  (single-series stacked) and `GroupedVerticalBarChart` (grouped/multi-series) — both vertical-axis
  only. There is no horizontal-axis stacked or multi-series chart in this package at all. See the
  `notes` field on the `HorizontalBarChart` entry in `charts.json`.
- **Exported but NOT mentioned in the brief at all** (`verifiedInDts: true`,
  `inBriefList: false` in `charts.json`): `AnnotationOnlyChart`, `CartesianChart`,
  `ChartAnnotationLayer`, `ChartPopover`, `ChartTable`, `FunnelChart`, `PolarChart`,
  `ResponsiveContainer`, `VegaDeclarativeChart`. Most of these look like internal building
  blocks (`CartesianChart`, `PolarChart`, `ResponsiveContainer`, `ChartAnnotationLayer`,
  `ChartPopover`) rather than top-level chart controls a maker would wrap directly, but
  `FunnelChart` is a genuine chart type the brief's list missed entirely.

Every `minimumFluentVersion` field is `"UNVERIFIED"` — determining the exact version each chart
was introduced in requires walking `@fluentui/react-charts`'s npm version history / CHANGELOG,
which this pass did not do. Do not treat any `verifiedInDts: true` entry as implying a minimum
version; that still needs dedicated research before the Phase 0 ADR on platform-library version
limits (section 4, "per component record the minimum Fluent version").

## Not done in this pass

- `@fluentui-copilot/*` exports — already covered by prior research copied into
  `inventory/copilot-exports/` (see that folder's own README) from the `CodeApps` repo; not
  re-derived here.
- Story-level `argTypes` / parity extraction (`parity/*.json`) — out of scope for this inventory
  pass; needs the `microsoft/fluentui` source checkout, not just the Storybook index.
- No fetch failed or was blocked during this pass (`react.fluentui.dev` and `unpkg.com` were
  both reachable after the network allowlist was updated); the Charts-Storybook gap above was
  (as of this writing) a real finding about the data, not a network failure — it is now resolved
  to a specific, real URL (`microsoft.github.io/fluentui-charting-contrib`) that this
  environment's network allowlist does not yet cover; add that host before relying on it for
  per-chart story-parity content in Phase 4.

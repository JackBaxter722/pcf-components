# GaugeChart

Wraps Fluent UI v9 Charts GaugeChart as a dataset of (legend, size, colour) segments plus a current value.

![GaugeChart screenshot](../../../docs/screenshots/GaugeChart.png)

Family: Charts · Template: dataset · Fluent delivery: bundled-private

Storybook parity: not yet mapped — see `parity/GaugeChart.json`.

## Properties

| Name | Type | Usage | Required | Description |
|---|---|---|---|---|
| Title | SingleLine.Text | input | no | Chart title (accessible name only; not drawn visually). |
| Height | Whole.None | input | no | Chart height in px. 0 = use the height allocated to the control by the host. |
| Width | Whole.None | input | no | Chart width in px. 0 = use the width allocated to the control by the host. |
| ChartValue | Decimal | input | no | Current value of the gauge. |
| MinValue | Decimal | input | no | Minimum value of the gauge. |
| MaxValue | Decimal | input | no | Maximum value of the gauge. Empty = sum of segment sizes. |
| Sublabel | SingleLine.Text | input | no | Additional text shown below the chart value. |
| HideMinMax | TwoOptions | input | no | Hides the min and max value labels. |
| ChartValueFormat | Enum | input | no | Format of the chart value. |
| HideLegend | TwoOptions | input | no | Hides the legend. |
| HideTooltip | TwoOptions | input | no | Hides the hover callout. |
| Culture | SingleLine.Text | input | no | Culture (e.g. en-GB) used to localize numbers. |
| Variant | Enum | input | no | Gauge chart variant. |
| EnableGradient | TwoOptions | input | no | Enables gradient fill on the gauge arc. |
| RoundCorners | TwoOptions | input | no | Rounds the ends of the gauge arc. |
| AutoWidth | Whole.None | output | no | Rendered width of the control in pixels (responsive: follows the allocated width). |
| AutoHeight | Whole.None | output | no | Rendered content height of the control in pixels. |

## Events

| Name | Manifest element | Description |
|---|---|---|
_none declared_

## Datasets

### Segments

- `ItemCategory` (SingleLine.Text)
- `ItemValue` (Decimal)
- `ItemColor` (SingleLine.Text)

## Parity

Status: verified · Bundle tier: charts

Verified against the installed @fluentui/react-charts@9.3.30 dist/index.d.ts (GaugeChartProps is a standalone interface - it does NOT extend CartesianChartProps, unlike the 5 other charts in this batch; chartValue: number and segments: GaugeChartSegment[] are both required props; GaugeChartSegment {legend, size, color?, gradient?}; there is no onClick/callback anywhere in GaugeChartProps or GaugeChartSegment). Same bundled-private delivery as the other charts (ADR-0004). Segments dataset is a flat ItemCategory/ItemValue/ItemColor dataset reusing packages/core/chartData.ts readCategoryDataset (ItemCategory maps to legend, ItemValue to size - ItemKey is read but unused since there is nothing to select). This control has zero events (same precedent as Divider/Badge): confirmed purely presentational with no click/selection capability anywhere in the real component.

## Unmapped Fluent props

- `styles / titleStyles`: Griffel class overrides are not expressible in PCF; the control themes through the bundled FluentProvider.
- `onRenderCallout / calloutProps`: Render props are not expressible in PCF.
- `legendProps`: Advanced legend configuration is not mapped in this version.
- `chartValueFormat as a formatter function`: Only the built-in 'percentage'/'fraction' string formats are mapped; the (sweepFraction) => string custom formatter overload is a render prop and not expressible in PCF.
- `segments[].gradient / accessibilityData`: Per-segment two-colour gradient and accessibility overrides have no dataset column; ItemColor already covers per-segment colour, and the chart-level EnableGradient covers the simple gradient case.
- `componentRef`: Imperative ref; not expressible.

---
Generated from `specs/GaugeChart.json` by `tools/generate.mjs`. Do not hand-edit the tables
above — edit the spec and regenerate.

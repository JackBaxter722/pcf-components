# HorizontalBarChart

Wraps Fluent UI v9 Charts HorizontalBarChart (the simple part-to-whole / absolute-scale variant, no value axis) as a dataset of rows, each made of one or more coloured segments.

![HorizontalBarChart screenshot](../../../docs/screenshots/HorizontalBarChart.png)

Family: Charts · Template: dataset · Fluent delivery: bundled-private

Storybook parity: not yet mapped — see `parity/HorizontalBarChart.json`.

## Properties

| Name | Type | Usage | Required | Description |
|---|---|---|---|---|
| InputEvent | SingleLine.Text | input | no | Imperative command channel: ClearSelection. |
| Width | Whole.None | input | no | Chart width in px. 0 = use the width allocated to the control by the host. |
| Variant | Enum | input | no | Chart variant. |
| BarHeight | Whole.None | input | no | Height of each bar, in px. |
| HideLabels | TwoOptions | input | no | Hides the value label drawn next to each row. |
| HideTooltip | TwoOptions | input | no | Hides the hover callout. |
| ShowLegendForSinglePointBar | TwoOptions | input | no | Shows the legend even for a row that has only one segment. |
| Culture | SingleLine.Text | input | no | Culture (e.g. en-GB) used to localize numbers. |
| SelectedKey | SingleLine.Text | output | no | ItemKey (or record id) of the most recently clicked segment. |
| SelectedCategory | SingleLine.Text | output | no | Row (category) of the most recently clicked segment. |
| SelectedSeries | SingleLine.Text | output | no | Series (legend) of the most recently clicked segment. |
| SelectedValue | Decimal | output | no | Value of the most recently clicked segment. |
| EventName | SingleLine.Text | output | no | Name of the most recently raised event. |
| EventKey | SingleLine.Text | output | no | Item key involved in the most recent event. |
| EventValue | SingleLine.Text | output | no | Value involved in the most recent event. |
| AutoWidth | Whole.None | output | no | Rendered width of the control in pixels (responsive: follows the allocated width). |
| AutoHeight | Whole.None | output | no | Rendered content height of the control in pixels. |

## Events

| Name | Manifest element | Description |
|---|---|---|
| OnSelect | common-event | Raised when a bar segment is clicked. |

## Datasets

### Items

- `ItemCategory` (SingleLine.Text)
- `ItemSeries` (SingleLine.Text)
- `ItemValue` (Decimal)
- `ItemColor` (SingleLine.Text)
- `ItemKey` (SingleLine.Text)

## InputEvent commands

- `ClearSelection`: Resets the Selected* outputs.

## Parity

Status: verified · Bundle tier: charts

Verified against the installed @fluentui/react-charts@9.3.30 dist/index.d.ts (HorizontalBarChartProps extends React.RefAttributes<HTMLDivElement> only - it does NOT extend CartesianChartProps, unlike HorizontalBarChartWithAxis; data?: ChartProps[] where each entry is one row {chartTitle, chartData: ChartDataPoint[]} and ChartDataPoint {legend?, data?, color?, onClick?}). Also verified against the shipped component source (lib/components/HorizontalBarChart/HorizontalBarChart.js): the bar-width ratio is computed from chartData[].horizontalBarChartdata.{x,total} (not the plain .data field, despite the .d.ts listing .data as the documented value) so the control sets both; and the click handler is wired only once per row, at the <g> level, which always invokes chartData[0].onClick regardless of which segment's <rect> was actually clicked - so only the first segment per row is selectable by click (onClick is only set on index 0; documented as a real library limitation, not a mapping gap). Same bundled-private delivery as the other charts (ADR-0004). Items dataset is ItemCategory/ItemSeries/ItemValue/ItemColor/ItemKey rows grouped by category via packages/core/chartData.ts readGroupedCategoryDataset (same helper as GroupedVerticalBarChart/VerticalStackedBarChart - the row/segment shape is structurally identical: category=row, series=segment legend, value=segment value). Each category becomes one ChartProps row (chartTitle=category), each row within it one ChartDataPoint (legend=series), with the first segment onClick calling OnSelect (EventName=SegmentSelect, EventKey=ItemKey, EventValue=value). Outputs are set before notifyOutputChanged() and the event. ClearSelection resets the Selected* outputs. This chart has no CartesianChartProps axis inputs (no Title/Height/YAxisTitle/YMinValue/etc - unlike the other 4 bar charts in this batch), so its input surface is intentionally smaller.

## Unmapped Fluent props

- `styles / className`: Griffel class overrides are not expressible in PCF; the control themes through the bundled FluentProvider.
- `onRenderCalloutPerHorizontalBar / calloutPropsPerDataPoint / calloutProps`: Render props are not expressible in PCF.
- `hideRatio`: Per-row boolean array; not expressible as a dataset column in this version.
- `chartDataMode`: Left at the chart default ('default'); the fraction/percentage/hidden data-text variants are not mapped.
- `color / showTriangle / legendsOverflowText / legendProps`: Benchmark-triangle and legend-overflow features are not mapped in this version.
- `data[].chartTitleAccessibilityData / chartDataAccessibilityData / chartData[].xAxisCalloutData / yAxisCalloutData / callOutAccessibilityData / placeHolder`: Accessibility and callout overrides have no dataset column; not mapped in this version.
- `per-segment click (chartData[1+].onClick)`: The chart library itself only wires a single onClick per row (always chartData[0]); clicking anywhere on a row's bar always selects that row's first segment, never a later one. This is a real limitation of the installed chart component, not an unmapped PCF property.

---
Generated from `specs/HorizontalBarChart.json` by `tools/generate.mjs`. Do not hand-edit the tables
above — edit the spec and regenerate.

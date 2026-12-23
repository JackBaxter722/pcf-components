# VerticalStackedBarChart

Wraps Fluent UI v9 Charts VerticalStackedBarChart as a dataset of (category, series, value, colour) rows stacked by category.

![VerticalStackedBarChart screenshot](../../../docs/screenshots/VerticalStackedBarChart.png)

Family: Charts · Template: dataset · Fluent delivery: bundled-private

Storybook parity: not yet mapped — see `parity/VerticalStackedBarChart.json`.

## Properties

| Name | Type | Usage | Required | Description |
|---|---|---|---|---|
| InputEvent | SingleLine.Text | input | no | Imperative command channel: ClearSelection. |
| Title | SingleLine.Text | input | no | Chart title (accessible name only; not drawn visually). |
| Height | Whole.None | input | no | Chart height in px. 0 = use the height allocated to the control by the host. |
| Width | Whole.None | input | no | Chart width in px. 0 = use the width allocated to the control by the host. |
| YAxisTitle | SingleLine.Text | input | no | Y axis title. |
| HideLegend | TwoOptions | input | no | Hides the legend. |
| HideTooltip | TwoOptions | input | no | Hides the hover callout. |
| HideLabels | TwoOptions | input | no | Hides the value label drawn on each bar segment. |
| Culture | SingleLine.Text | input | no | Culture (e.g. en-GB) used to localize numbers. |
| YMinValue | Decimal | input | no | Minimum y axis value. Empty = automatic. |
| YMaxValue | Decimal | input | no | Maximum y axis value. Empty = automatic. |
| YAxisTickFormat | SingleLine.Text | input | no | d3-format specifier for y tick labels (e.g. .1f). Invalid specifiers are ignored. |
| RotateXAxisLabels | TwoOptions | input | no | Rotates x axis (category) labels by 45 degrees. |
| ShowXAxisLabelsTooltip | TwoOptions | input | no | Ellipsizes x axis labels and shows the full label in a tooltip. |
| EnableGradient | TwoOptions | input | no | Enables gradient fill on the bars. |
| RoundCorners | TwoOptions | input | no | Rounds the top corners of the top segment in each stack. |
| IsCalloutForStack | TwoOptions | input | no | Shows one combined callout for the whole stack instead of one per segment. |
| BarCornerRadius | Whole.None | input | no | Corner radius of the bar segments, in px. |
| BarGapMax | Whole.None | input | no | Maximum gap between stacked segments, in px. |
| SelectedKey | SingleLine.Text | output | no | ItemKey (or record id) of the most recently clicked bar segment. |
| SelectedCategory | SingleLine.Text | output | no | Category of the most recently clicked bar segment. |
| SelectedSeries | SingleLine.Text | output | no | Series of the most recently clicked bar segment. |
| SelectedValue | Decimal | output | no | Value of the most recently clicked bar segment. |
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

Verified against the installed @fluentui/react-charts@9.3.30 dist/index.d.ts (VerticalStackedBarChartProps extends CartesianChartProps; data: VerticalStackedChartProps[] (required) where each entry is {xAxisPoint, chartData: VSChartDataPoint[]} and VSChartDataPoint {data, legend, color?, barLabel?} has no per-point onClick/key - only the chart-level onBarClick(event, data: VerticalStackedChartProps | VSChartDataPoint) callback exists). Same bundled-private delivery as GroupedVerticalBarChart/AreaChart/LineChart (ADR-0004). Items dataset is ItemCategory/ItemSeries/ItemValue/ItemColor/ItemKey rows grouped by category via packages/core/chartData.ts readGroupedCategoryDataset (shared with GroupedVerticalBarChart); each category becomes one VerticalStackedChartProps entry (xAxisPoint=category), each row within it one VSChartDataPoint (legend=series), tagged with its ItemKey on a non-standard property the control reads back out of the onBarClick callback argument (VSChartDataPoint has no native key field). Shared cartesian inputs reuse readCartesianInputs/buildCartesianProps. Events: OnSelect fires on bar segment click (EventName=BarSelect, EventKey=ItemKey, EventValue=value). Outputs are set before notifyOutputChanged() and the event. ClearSelection resets the Selected* outputs.

## Unmapped Fluent props

- `styles / className / titleStyles`: Griffel class overrides are not expressible in PCF; the control themes through the bundled FluentProvider.
- `onRenderCalloutPerStack / onRenderCalloutPerDataPoint`: Render props are not expressible in PCF.
- `barWidth / maxBarWidth / xAxisInnerPadding / xAxisOuterPadding / xAxisPadding`: Fine bar-sizing tuning left at chart defaults; not mapped in this version.
- `barMinimumHeight`: Not mapped in this version; left at the chart default of 0.
- `mode`: Left at the chart default ('default'); 'plotly' spacing variant not mapped.
- `yMinValue`: Deprecated line-only alias of YMinValue; this control maps the shared YMinValue cartesian input instead.
- `allowHoverOnLegend`: Left at the chart default (true); not mapped in this version.
- `lineData / lineOptions / xAxisPoint-level lineData`: The optional overlay line on top of the stacked bars is a separate dataset shape; not mapped in this version.
- `tickValues / margins / xAxisTickPadding`: Advanced axis configuration (arrays/objects); not mapped, same precedent as GroupedVerticalBarChart.
- `componentRef / parentRef / href`: Imperative refs or hosting concerns; not expressible (size comes from the host allocation).
- `data[].chartData[].barLabel / culture / callOutAccessibilityData / stackCallOutAccessibilityData`: Per-segment custom label text, per-point culture override, and accessibility overrides have no dataset column; not mapped in this version.

---
Generated from `specs/VerticalStackedBarChart.json` by `tools/generate.mjs`. Do not hand-edit the tables
above — edit the spec and regenerate.

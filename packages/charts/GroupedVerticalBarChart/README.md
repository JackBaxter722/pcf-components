# GroupedVerticalBarChart

Wraps Fluent UI v9 Charts GroupedVerticalBarChart as a dataset of (category, series, value, colour) rows grouped by category.

![GroupedVerticalBarChart screenshot](../../../docs/screenshots/GroupedVerticalBarChart.png)

Family: Charts · Template: dataset · Fluent delivery: bundled-private

Storybook parity: not yet mapped — see `parity/GroupedVerticalBarChart.json`.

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
| HideLabels | TwoOptions | input | no | Hides the value label drawn on each bar. |
| Culture | SingleLine.Text | input | no | Culture (e.g. en-GB) used to localize numbers. |
| YMinValue | Decimal | input | no | Minimum y axis value. Empty = automatic. |
| YMaxValue | Decimal | input | no | Maximum y axis value. Empty = automatic. |
| YAxisTickFormat | SingleLine.Text | input | no | d3-format specifier for y tick labels (e.g. .1f). Invalid specifiers are ignored. |
| RotateXAxisLabels | TwoOptions | input | no | Rotates x axis (category) labels by 45 degrees. |
| ShowXAxisLabelsTooltip | TwoOptions | input | no | Ellipsizes x axis labels and shows the full label in a tooltip. |
| RoundCorners | TwoOptions | input | no | Rounds the top corners of each bar. |
| IsCalloutForStack | TwoOptions | input | no | Shows one combined callout for all series in a category instead of one per bar. |
| SelectedKey | SingleLine.Text | output | no | ItemKey (or record id) of the most recently clicked bar. |
| SelectedCategory | SingleLine.Text | output | no | Category of the most recently clicked bar. |
| SelectedSeries | SingleLine.Text | output | no | Series of the most recently clicked bar. |
| SelectedValue | Decimal | output | no | Value of the most recently clicked bar. |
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

Verified against the installed @fluentui/react-charts@9.3.30 dist/index.d.ts (GroupedVerticalBarChartProps extends CartesianChartProps; data?: GroupedVerticalBarChartData[] where each entry is {name, series: GVBarChartSeriesPoint[]} and GVBarChartSeriesPoint {key, data, color?, legend, onClick?, useSecondaryYScale?, barLabel?}). Same bundled-private delivery as VerticalBarChart/AreaChart/LineChart (ADR-0004). Items dataset is ItemCategory/ItemSeries/ItemValue/ItemColor/ItemKey rows grouped by category via packages/core/chartData.ts readGroupedCategoryDataset (shared with VerticalStackedBarChart); each category becomes one GroupedVerticalBarChartData entry (name=category), each row within it one GVBarChartSeriesPoint (key=series, legend=series). Shared cartesian inputs reuse readCartesianInputs/buildCartesianProps. Events: OnSelect fires when a bar segment is clicked (EventName=BarSelect, EventKey=ItemKey, EventValue=value). Outputs are set before notifyOutputChanged() and the event. ClearSelection resets the Selected* outputs.

## Unmapped Fluent props

- `styles / className / titleStyles`: Griffel class overrides are not expressible in PCF; the control themes through the bundled FluentProvider.
- `onRenderCalloutPerDataPoint / calloutProps`: Render props are not expressible in PCF.
- `barWidth / maxBarWidth / xAxisInnerPadding / xAxisOuterPadding`: Fine bar-sizing tuning left at chart defaults; not mapped in this version.
- `colors / useSingleColor`: Per-bar ItemColor already covers per-bar colour; the chart-level palette override is not mapped.
- `mode`: Left at the chart default ('default'); 'plotly' spacing variant not mapped.
- `tickValues / margins / xAxisTickPadding`: Advanced axis configuration (arrays/objects); not mapped, same precedent as VerticalBarChart.
- `componentRef / parentRef / href`: Imperative refs or hosting concerns; not expressible (size comes from the host allocation).
- `series[].barLabel / useSecondaryYScale / stackCallOutAccessibilityData`: Per-bar custom label text, secondary axis assignment, and accessibility overrides have no dataset column; not mapped in this version.
- `dataV2`: Alternate flexible bar/line-series data shape; this control models only the classic `data` shape (data/series + ItemSeries dataset).

---
Generated from `specs/GroupedVerticalBarChart.json` by `tools/generate.mjs`. Do not hand-edit the tables
above — edit the spec and regenerate.

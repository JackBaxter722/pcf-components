# HorizontalBarChartWithAxis

Wraps Fluent UI v9 Charts HorizontalBarChartWithAxis as a dataset of (category, value, colour) bars drawn along a value-scaled x axis.

![HorizontalBarChartWithAxis screenshot](../../../docs/screenshots/HorizontalBarChartWithAxis.png)

Family: Charts · Template: dataset · Fluent delivery: bundled-private

Storybook parity: not yet mapped — see `parity/HorizontalBarChartWithAxis.json`.

## Properties

| Name | Type | Usage | Required | Description |
|---|---|---|---|---|
| InputEvent | SingleLine.Text | input | no | Imperative command channel: ClearSelection. |
| Title | SingleLine.Text | input | no | Chart title (accessible name only; not drawn visually). |
| Height | Whole.None | input | no | Chart height in px. 0 = use the height allocated to the control by the host. |
| Width | Whole.None | input | no | Chart width in px. 0 = use the width allocated to the control by the host. |
| YAxisTitle | SingleLine.Text | input | no | Y axis (category) title. |
| HideLegend | TwoOptions | input | no | Hides the legend. |
| HideTooltip | TwoOptions | input | no | Hides the hover callout. |
| HideLabels | TwoOptions | input | no | Hides the value label drawn on each bar. |
| Culture | SingleLine.Text | input | no | Culture (e.g. en-GB) used to localize numbers. |
| YMinValue | Decimal | input | no | Minimum x axis (value) extent. Empty = automatic. |
| YMaxValue | Decimal | input | no | Maximum x axis (value) extent. Empty = automatic. |
| YAxisTickFormat | SingleLine.Text | input | no | d3-format specifier for x (value) tick labels (e.g. .1f). Invalid specifiers are ignored. |
| EnableGradient | TwoOptions | input | no | Enables gradient fill on the bars. |
| RoundCorners | TwoOptions | input | no | Rounds the end corners of each bar. |
| BarHeight | Whole.None | input | no | Height of each bar, in px. Empty = chart default. |
| SelectedKey | SingleLine.Text | output | no | ItemKey (or record id) of the most recently clicked bar. |
| SelectedCategory | SingleLine.Text | output | no | Category of the most recently clicked bar. |
| SelectedValue | Decimal | output | no | Value of the most recently clicked bar. |
| EventName | SingleLine.Text | output | no | Name of the most recently raised event. |
| EventKey | SingleLine.Text | output | no | Item key involved in the most recent event. |
| EventValue | SingleLine.Text | output | no | Value involved in the most recent event. |
| AutoWidth | Whole.None | output | no | Rendered width of the control in pixels (responsive: follows the allocated width). |
| AutoHeight | Whole.None | output | no | Rendered content height of the control in pixels. |

## Events

| Name | Manifest element | Description |
|---|---|---|
| OnSelect | common-event | Raised when a bar is clicked. |

## Datasets

### Bars

- `ItemCategory` (SingleLine.Text)
- `ItemValue` (Decimal)
- `ItemColor` (SingleLine.Text)
- `ItemKey` (SingleLine.Text)

## InputEvent commands

- `ClearSelection`: Resets the Selected* outputs.

## Parity

Status: verified · Bundle tier: charts

Verified against the installed @fluentui/react-charts@9.3.30 dist/index.d.ts (HorizontalBarChartWithAxisProps extends CartesianChartProps; data?: HorizontalBarChartWithAxisDataPoint[] where each point is {x:number, y:number|string, legend?, color?, onClick?, barLabel?}; note x is the bar length/value and y is the category, inverted from VerticalBarChartDataPoint's naming). Same bundled-private delivery as VerticalBarChart/AreaChart/LineChart (ADR-0004). Bars is a flat ItemCategory/ItemValue/ItemColor/ItemKey dataset reusing packages/core/chartData.ts readCategoryDataset (same helper as VerticalBarChart; ItemCategory maps to y, ItemValue to x). Shared cartesian inputs reuse readCartesianInputs/buildCartesianProps. Events: OnSelect fires on bar click (EventName=BarSelect, EventKey=ItemKey, EventValue=value). Outputs are set before notifyOutputChanged() and the event. ClearSelection resets the Selected* outputs.

## Unmapped Fluent props

- `styles / className / titleStyles`: Griffel class overrides are not expressible in PCF; the control themes through the bundled FluentProvider.
- `onRenderCalloutPerDataPoint`: Render props are not expressible in PCF.
- `colors / useSingleColor`: Per-bar ItemColor already covers per-bar colour; the chart-level palette override is not mapped.
- `yAxisPadding`: Fine bar-spacing tuning left at chart defaults; not mapped in this version.
- `tickValues / margins / xAxisTickPadding`: Advanced axis configuration (arrays/objects); not mapped, same precedent as VerticalBarChart.
- `componentRef / parentRef / href`: Imperative refs or hosting concerns; not expressible (size comes from the host allocation).
- `data[].barLabel / xAxisCalloutData / yAxisCalloutData / callOutAccessibilityData`: Per-bar custom label text and callout/accessibility overrides have no dataset column; not mapped in this version.

---
Generated from `specs/HorizontalBarChartWithAxis.json` by `tools/generate.mjs`. Do not hand-edit the tables
above — edit the spec and regenerate.

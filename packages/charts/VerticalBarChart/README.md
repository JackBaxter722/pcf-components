# VerticalBarChart

Wraps Fluent UI v9 Charts VerticalBarChart as a dataset of (category, value, colour) bars.

![VerticalBarChart screenshot](../../../docs/screenshots/VerticalBarChart.png)

Family: Charts · Template: dataset · Fluent delivery: bundled-private

Storybook parity: not yet mapped — see `parity/VerticalBarChart.json`.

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
| EnableGradient | TwoOptions | input | no | Enables gradient fill on the bars. |
| RoundCorners | TwoOptions | input | no | Rounds the top corners of each bar. |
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

Verified against the installed @fluentui/react-charts@9.3.30 dist/index.d.ts (VerticalBarChartProps extends CartesianChartProps; VerticalBarChartDataPoint {x:number|string|Date,y,legend,color,onClick}). Same bundled-private delivery as AreaChart/LineChart (ADR-0004): bundles its own @fluentui/react-components 9.68.0 + @fluentui/react-charts 9.3.30 in a disconnected FluentProvider(webLightTheme). Bars is a flat ItemCategory/ItemValue/ItemColor/ItemKey dataset (packages/core/chartData.ts readCategoryDataset, shared with HorizontalBarChartWithAxis); each row is one bar, x = ItemCategory (always treated as a string/categorical axis, never parsed as a number or date). Shared cartesian inputs (Title/Height/Width/HideLegend/HideTooltip/Culture/YMinValue/YMaxValue/YAxisTickFormat/RotateXAxisLabels/ShowXAxisLabelsTooltip) reuse the existing readCartesianInputs/buildCartesianProps helpers. Events: OnSelect fires on bar click (EventName=BarSelect, EventKey=ItemKey, EventValue=value). Outputs are set before notifyOutputChanged() and the event. ClearSelection resets the Selected* outputs (no chart-internal selection state to remount, unlike LineChart's legend).

## Unmapped Fluent props

- `styles / className / titleStyles`: Griffel class overrides are not expressible in PCF; the control themes through the bundled FluentProvider.
- `onRenderCalloutPerDataPoint / calloutProps`: Render props are not expressible in PCF.
- `barWidth / maxBarWidth / xAxisInnerPadding / xAxisOuterPadding / xAxisPadding`: Fine bar-sizing tuning left at chart defaults; not mapped in this version.
- `colors / useSingleColor`: Per-bar ItemColor already covers per-bar colour; the chart-level palette override is not mapped.
- `lineOptions / lineLegendText / lineLegendColor / data[].lineData`: The optional overlay line (bars + trend line) is a separate dataset shape; not mapped in this version.
- `mode`: Left at the chart default ('default'); 'plotly'/'histogram' spacing variants not mapped.
- `tickValues / margins / xAxisTickPadding`: Advanced axis configuration (arrays/objects); not mapped, same precedent as LineChart/AreaChart.
- `componentRef / parentRef / href`: Imperative refs or hosting concerns; not expressible (size comes from the host allocation).
- `data[].barLabel`: Per-bar custom label text has no dataset column; HideLabels toggles the default value label instead.

---
Generated from `specs/VerticalBarChart.json` by `tools/generate.mjs`. Do not hand-edit the tables
above — edit the spec and regenerate.

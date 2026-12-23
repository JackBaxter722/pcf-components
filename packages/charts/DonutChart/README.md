# DonutChart

Wraps Fluent UI v9 Charts DonutChart as a dataset of (legend, value, colour) arcs.

![DonutChart screenshot](../../../docs/screenshots/DonutChart.png)

Family: Charts · Template: dataset · Fluent delivery: bundled-private

Storybook parity: not yet mapped — see `parity/DonutChart.json`.

## Properties

| Name | Type | Usage | Required | Description |
|---|---|---|---|---|
| InputEvent | SingleLine.Text | input | no | Imperative command channel: ClearSelection. |
| Title | SingleLine.Text | input | no | Chart title (accessible name only; not drawn visually). |
| Height | Whole.None | input | no | Chart height in px. 0 = use the height allocated to the control by the host. |
| Width | Whole.None | input | no | Chart width in px. 0 = use the width allocated to the control by the host. |
| InnerRadius | Whole.None | input | no | Inner radius of the donut, in px. Empty = chart default. |
| ValueInsideDonut | SingleLine.Text | input | no | Text/value shown in the centre of the donut. |
| ShowLabelsInPercent | TwoOptions | input | no | Shows arc labels as a percentage of the total instead of the raw value. |
| HideLabels | TwoOptions | input | no | Hides the arc value labels. |
| HideLegend | TwoOptions | input | no | Hides the legend. |
| HideTooltip | TwoOptions | input | no | Hides the hover callout. |
| Culture | SingleLine.Text | input | no | Culture (e.g. en-GB) used to localize numbers. |
| RoundCorners | TwoOptions | input | no | Rounds the ends of each arc. |
| Order | Enum | input | no | Legend/arc rendering order. |
| SelectedKey | SingleLine.Text | output | no | ItemKey (or record id) of the most recently clicked arc. |
| SelectedLegend | SingleLine.Text | output | no | Legend of the most recently clicked arc. |
| SelectedValue | Decimal | output | no | Value of the most recently clicked arc. |
| EventName | SingleLine.Text | output | no | Name of the most recently raised event. |
| EventKey | SingleLine.Text | output | no | Item key involved in the most recent event. |
| EventValue | SingleLine.Text | output | no | Value involved in the most recent event. |
| AutoWidth | Whole.None | output | no | Rendered width of the control in pixels (responsive: follows the allocated width). |
| AutoHeight | Whole.None | output | no | Rendered content height of the control in pixels. |

## Events

| Name | Manifest element | Description |
|---|---|---|
| OnSelect | common-event | Raised when an arc is clicked. |

## Datasets

### Arcs

- `ItemCategory` (SingleLine.Text)
- `ItemValue` (Decimal)
- `ItemColor` (SingleLine.Text)
- `ItemKey` (SingleLine.Text)

## InputEvent commands

- `ClearSelection`: Resets the Selected* outputs.

## Parity

Status: verified · Bundle tier: charts

Verified against the installed @fluentui/react-charts@9.3.30 dist/index.d.ts (DonutChartProps extends CartesianChartProps but its own height/width/hideLegend/hideTooltip/culture props are what actually drive rendering - the inherited axis-only members of CartesianChartProps (tickValues, xAxisTickPadding, secondaryYScaleOptions, etc) do not apply to a pie/donut chart, so this control talks to DonutChartProps' own fields directly instead of reusing readCartesianInputs/buildCartesianProps, unlike the 4 cartesian bar charts in this batch). data?: ChartProps (a single object, not an array) where ChartProps.chartData?: ChartDataPoint[] and ChartDataPoint {legend?, data?, color?, onClick?}. Same bundled-private delivery as the other charts (ADR-0004). Arcs dataset is a flat ItemCategory/ItemValue/ItemColor/ItemKey dataset reusing packages/core/chartData.ts readCategoryDataset (ItemCategory maps to legend, ItemValue to data - same helper as VerticalBarChart/HorizontalBarChartWithAxis). Events: OnSelect fires on arc click (EventName=ArcSelect, EventKey=ItemKey, EventValue=value). Outputs are set before notifyOutputChanged() and the event. ClearSelection resets the Selected* outputs.

## Unmapped Fluent props

- `styles / className / titleStyles`: Griffel class overrides are not expressible in PCF; the control themes through the bundled FluentProvider.
- `onRenderCalloutPerDataPoint / calloutPropsPerDataPoint / calloutProps`: Render props are not expressible in PCF.
- `legendsOverflowText / legendProps`: Legend-overflow text and advanced legend configuration are not mapped in this version.
- `href`: Chart-level redirect URL is not mapped; use OnSelect + a Power Fx Navigate instead.
- `componentRef / parentRef`: Imperative refs or hosting concerns; not expressible (size comes from the host allocation).

---
Generated from `specs/DonutChart.json` by `tools/generate.mjs`. Do not hand-edit the tables
above — edit the spec and regenerate.

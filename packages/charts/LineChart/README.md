# LineChart

Wraps Fluent UI v9 Charts LineChart as a dataset of (series, x, y, colour) points, e.g. plant sensor readings over time.

![LineChart screenshot](../../../docs/screenshots/LineChart.png)

Family: Charts · Template: dataset · Fluent delivery: bundled-private

Storybook parity: not yet mapped — see `parity/LineChart.json`.

## Properties

| Name | Type | Usage | Required | Description |
|---|---|---|---|---|
| InputEvent | SingleLine.Text | input | no | Imperative command channel: ClearSelection. |
| Title | SingleLine.Text | input | no | Chart title. In 9.3.30 the chart only uses it for its accessible name (aria-label); it is not drawn visually. |
| Height | Whole.None | input | no | Chart height in px. 0 = use the height allocated to the control by the host. |
| Width | Whole.None | input | no | Chart width in px. 0 = use the width allocated to the control by the host. |
| XAxisTitle | SingleLine.Text | input | no | X axis title. The chart needs >= 55 px bottom margin for it (installed d.ts). |
| YAxisTitle | SingleLine.Text | input | no | Y axis title. The chart needs >= 60 px left margin for it (installed d.ts). |
| HideLegend | TwoOptions | input | no | Hides the legend. |
| HideTooltip | TwoOptions | input | no | Hides the hover callout. |
| EnabledLegendsWrapLines | TwoOptions | input | no | Wraps legends onto several lines instead of an overflow menu. |
| LegendsOverflowText | SingleLine.Text | input | no | Text of the legend overflow button. |
| Culture | SingleLine.Text | input | no | Culture (e.g. en-GB) used to localize numbers and dates. |
| UseUTC | TwoOptions | input | no | Treat date x values as UTC for axis scale, ticks and callouts (chart default true). |
| YMinValue | Decimal | input | no | Minimum y axis value. Empty = automatic. |
| YMaxValue | Decimal | input | no | Maximum y axis value. Empty = automatic. |
| XAxisTickCount | Whole.None | input | no | Approximate number of x axis ticks. 0 = chart default (6). |
| YAxisTickCount | Whole.None | input | no | Number of y axis ticks. 0 = chart default (4). |
| TickFormat | SingleLine.Text | input | no | d3-format (numeric axis) or d3-time-format (date axis, e.g. %d/%m %H:%M) specifier for x tick labels. |
| YAxisTickFormat | SingleLine.Text | input | no | d3-format specifier for y tick labels (e.g. .1f). Invalid specifiers are ignored. |
| StrokeWidth | Whole.None | input | no | Line stroke width in px. 0 = chart default. |
| RotateXAxisLabels | TwoOptions | input | no | Rotates x axis labels by 45 degrees. |
| ShowXAxisLabelsTooltip | TwoOptions | input | no | Ellipsizes x axis labels and shows the full label in a tooltip. |
| Curve | Enum | input | no | Line interpolation. Non-linear curves disable per-point click selection (chart limitation). |
| LineMode | Enum | input | no | Whether lines, markers or both are drawn. |
| AllowMultipleShapes | TwoOptions | input | no | Uses a distinct marker shape per series (up to 8) for colour-blind friendliness. |
| EnablePerfOptimization | TwoOptions | input | no | Enables the chart's performance optimization for large series. |
| OptimizeLargeData | TwoOptions | input | no | Trades some rendering detail for performance on very large datasets. Distinct from EnablePerfOptimization -- a separate real prop confirmed to change rendering (including line-curve fallback and per-point aria-label suppression) in the installed react-charts source. |
| SelectedSeries | SingleLine.Text | output | no | Series (legend) of the most recently selected point or legend; empty after a legend is deselected. |
| SelectedKey | SingleLine.Text | output | no | ItemKey (or record id) of the most recently clicked point; empty for legend selections. |
| SelectedX | SingleLine.Text | output | no | X value of the most recently clicked point (ISO 8601 for date axes). |
| SelectedY | Decimal | output | no | Y value of the most recently clicked point. |
| EventName | SingleLine.Text | output | no | Name of the most recently raised event. |
| EventKey | SingleLine.Text | output | no | Item key involved in the most recent event. |
| EventValue | SingleLine.Text | output | no | Value involved in the most recent event. |
| AutoWidth | Whole.None | output | no | Rendered width of the control in pixels (responsive: follows the allocated width). |
| AutoHeight | Whole.None | output | no | Rendered content height of the control in pixels. |

## Events

| Name | Manifest element | Description |
|---|---|---|
| OnSelect | common-event | Raised when a legend is selected/deselected, a point is clicked (linear curve) or a line is clicked. |

## Datasets

### Points

- `ItemSeries` (SingleLine.Text)
- `ItemX` (SingleLine.Text)
- `ItemXLabel` (SingleLine.Text)
- `ItemY` (Decimal)
- `ItemColor` (SingleLine.Text)
- `ItemKey` (SingleLine.Text)

## InputEvent commands

- `ClearSelection`: Resets the chart's legend selection and the Selected* outputs.

## Parity

Status: verified · Bundle tier: charts

Verified against the installed @fluentui/react-charts@9.3.30 dist/index.d.ts and lib sources (LineChartProps extends CartesianChartProps; ChartProps.lineChartData: LineChartPoints[] {legend,color,data,lineOptions{curve,mode},onLegendClick}; LineChartDataPoint {x:number|Date,y,xAxisCalloutData,onDataPointClick}). Cross-checked with inventory/charts-index.d.ts. Delivery: bundled-private (ADR-0004). The manifest declares no Fluent platform-library (react-charts is not a platform library); the control bundles its own @fluentui/react-components 9.68.0 + @fluentui/react-charts 9.3.30 and wraps the chart in its own FluentProvider(webLightTheme), so host theme changes do NOT propagate (a second, disconnected Fluent context). It belongs in a separate Charts solution; solutions/charts packaging is NOT set up in this repo yet (there is no solutions/ directory). Measured bundle.js (real pcf-scripts build): LineChart 4,193,759 B (4095.5 KiB, dev default build) / 715,142 B (698.4 KiB, --buildMode production); AreaChart 4,130,912 B (4034.1 KiB dev) / 696,476 B (680.2 KiB production). The ADR-0004 3.69 MiB figure is a development-mode build; production is ~6x smaller. Fluent 2 guidance (fluent2.microsoft.design) was not consultable (DNS-blocked); no guidance divergences are asserted. X axis: the chart's x axis supports both number and Date (LineChartDataPoint.x: number | Date, verified in the installed d.ts). ItemX is a text property-set: numeric text becomes a numeric axis, ISO 8601 / parsable date text or a bound date column becomes a time axis (UTC by default, UseUTC=false for local); the first valid point decides, and points of the other kind or with invalid y are dropped. Points are sorted by x inside each series. Ready-made colour/token values are passed through as-is (ItemColor is text, not TwoOptions as in the original DonutChart). Curve maps to lineOptions.curve (linear|natural|step|stepAfter|stepBefore); LineMode maps to lineOptions.mode (lines, lines+markers, markers). Legend selection uses LineChartPoints.onLegendClick; point selection uses onDataPointClick; line selection uses onLineClick (EventName LineSelect). Verified in lib/LineChart.js: any lineOptions.curve switches the chart to its path renderer whose markers have no click handler, so the control only sets curve for non-linear curves and per-point OnSelect is NOT available for natural/step curves (line click still works). Events: OnSelect (common event) fires on legend select/deselect (EventName LegendSelect; EventKey/SelectedSeries = series, empty when deselected) and on point click (EventName PointSelect; EventKey = ItemKey or record id, EventValue = y, SelectedX/SelectedY set). Outputs are set before notifyOutputChanged() and the event. ClearSelection remounts the chart to reset its internal legend selection. Size is taken from context.mode.allocatedWidth/Height (trackContainerResize) unless Height/Width are set.

## Unmapped Fluent props

- `styles / className / titleStyles`: Griffel class overrides are not expressible in PCF; the control themes through the bundled FluentProvider.
- `onRenderCalloutPerDataPoint / onRenderCalloutPerStack / calloutProps / calloutPropsPerDataPoint / getCalloutDescriptionMessage`: Render props are not expressible in PCF.
- `annotations / xAxisAnnotation / yAxisAnnotation / eventAnnotationProps / colorFillBars`: Structured overlay objects have no flat dataset shape; not mapped in this version.
- `secondaryYScaleOptions / secondaryYAxistitle / data.lineChartData[].useSecondaryYScale`: Would need a per-series flag and extra axis props; not mapped.
- `tickValues / yAxisTickValues / xAxis / yAxis / xScaleType / yScaleType / *CategoryOrder / xMinValue / xMaxValue`: Advanced axis configuration (arrays/objects); only tick counts, y bounds and tick formats are mapped.
- `margins / xAxisTickPadding / xAxistickSize / tickPadding / noOfCharsToTruncate / wrapXAxisLables / hideTickOverlap / roundedTicks / showYAxisLables(Tooltip)`: Fine layout tuning left at chart defaults.
- `legendProps (canSelectMultipleLegends, selectedLegends, ...)`: Legend selection is chart-internal; the control reports it through OnSelect and resets it with the ClearSelection InputEvent. Multi-select/controlled selection not mapped.
- `svgProps / componentRef / parentRef / href / dateLocalizeOptions / timeFormatLocale / customDateTimeFormatter / enableReflow / reflowProps`: Imperative refs, functions or hosting concerns; not expressible or not needed (size comes from the host allocation).
- `data.lineChartData[].legendShape / opacity / gaps / hideNonActiveDots / lineOptions.strokeDasharray etc.`: Per-series styling beyond colour has no dataset column; not mapped.
- `data.scatterChartData / chartData / SankeyChartData / pointOptions / pointLineOptions`: Belong to other chart types.
- `isCalloutForStack`: Left at chart default (true).

---
Generated from `specs/LineChart.json` by `tools/generate.mjs`. Do not hand-edit the tables
above — edit the spec and regenerate.

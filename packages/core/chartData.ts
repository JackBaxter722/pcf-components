// Shared dataset -> series mapping for the Cartesian chart controls (LineChart, AreaChart).
// Pure functions only, so the mapping is unit-testable without rendering a chart.

type DataSet = ComponentFramework.PropertyTypes.DataSet;

export type XAxisType = 'date' | 'number';

export interface ChartPoint {
  key: string;
  series: string;
  x: number | Date;
  xLabel?: string;
  y: number;
  color?: string;
}

export interface ChartSeries {
  legend: string;
  color?: string;
  points: ChartPoint[];
}

export interface ChartDataset {
  axis: XAxisType;
  series: ChartSeries[];
}

// d3-format specifier; d3 throws on an invalid one, which would crash the chart render.
const D3_FORMAT = /^(?:.?[<>=^])?[-+ ]?[$#]?0?\d*,?(?:\.\d+)?~?[a-z%]?$/i;
const NUMERIC = /^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?$/i;

function str(raw: unknown): string | undefined {
  if (raw === null || raw === undefined) return undefined;
  const s = String(raw).trim();
  return s === '' ? undefined : s;
}

/** Numbers and numeric text stay numbers; Dates and ISO/parsable date text become Dates; else undefined. */
export function parseX(raw: unknown): number | Date | undefined {
  if (typeof raw === 'number') return Number.isFinite(raw) ? raw : undefined;
  if (raw instanceof Date) return Number.isNaN(raw.getTime()) ? undefined : raw;
  const s = str(raw);
  if (s === undefined) return undefined;
  if (NUMERIC.test(s)) return Number(s);
  const t = Date.parse(s);
  return Number.isNaN(t) ? undefined : new Date(t);
}

export function parseY(raw: unknown): number | undefined {
  if (typeof raw === 'number') return Number.isFinite(raw) ? raw : undefined;
  const s = str(raw);
  if (s === undefined || !NUMERIC.test(s)) return undefined;
  return Number(s);
}

const asTime = (x: number | Date): number => (x instanceof Date ? x.getTime() : x);

/**
 * Reads ItemSeries/ItemX/ItemXLabel/ItemY/ItemColor/ItemKey records. The x-axis type is decided by the first
 * valid point (Date => time axis, number => numeric axis); points of the other type, or with a missing/invalid
 * y, are dropped. Points are sorted by x inside each series; series keep first-seen order.
 */
export function readChartDataset(dataset: DataSet | undefined): ChartDataset {
  const empty: ChartDataset = { axis: 'number', series: [] };
  if (!dataset || dataset.loading) return empty;
  const parsed: ChartPoint[] = [];
  for (const id of dataset.sortedRecordIds) {
    const r = dataset.records[id];
    const x = parseX(r.getValue('ItemX'));
    const y = parseY(r.getValue('ItemY'));
    if (x === undefined || y === undefined) continue;
    const series = str(r.getValue('ItemSeries')) ?? 'Series';
    parsed.push({
      key: str(r.getValue('ItemKey')) ?? id,
      series,
      x,
      xLabel: str(r.getValue('ItemXLabel')),
      y,
      color: str(r.getValue('ItemColor')),
    });
  }
  if (!parsed.length) return empty;
  const axis: XAxisType = parsed[0].x instanceof Date ? 'date' : 'number';
  const bySeries = new Map<string, ChartSeries>();
  for (const p of parsed) {
    if ((p.x instanceof Date ? 'date' : 'number') !== axis) continue;
    let s = bySeries.get(p.series);
    if (!s) bySeries.set(p.series, (s = { legend: p.series, points: [] }));
    s.color ??= p.color;
    s.points.push(p);
  }
  const series = Array.from(bySeries.values());
  series.forEach((s) => s.points.sort((a, b) => asTime(a.x) - asTime(b.x)));
  return { axis, series };
}

export interface CartesianInputs {
  height?: number | null;
  width?: number | null;
  title?: string | null;
  xAxisTitle?: string | null;
  yAxisTitle?: string | null;
  hideLegend?: boolean | null;
  hideTooltip?: boolean | null;
  enabledLegendsWrapLines?: boolean | null;
  legendsOverflowText?: string | null;
  culture?: string | null;
  yMinValue?: number | null;
  yMaxValue?: number | null;
  xAxisTickCount?: number | null;
  yAxisTickCount?: number | null;
  tickFormat?: string | null;
  yAxisTickFormat?: string | null;
  useUTC?: boolean | null;
  strokeWidth?: number | null;
  rotateXAxisLabels?: boolean | null;
  showXAxisLabelsTooltip?: boolean | null;
}

const positive = (n: number | null | undefined): number | undefined => (typeof n === 'number' && n > 0 ? n : undefined);
const present = (s: string | null | undefined): string | undefined => (s ? s : undefined);
const number = (n: number | null | undefined): number | undefined => (typeof n === 'number' ? n : undefined);

/** Maps the shared chart inputs to Cartesian props; unset values stay undefined so chart defaults apply. */
export function buildCartesianProps(i: CartesianInputs): Record<string, unknown> {
  const props: Record<string, unknown> = {
    height: positive(i.height),
    width: positive(i.width),
    xAxisTitle: present(i.xAxisTitle),
    yAxisTitle: present(i.yAxisTitle),
    hideLegend: i.hideLegend === true,
    hideTooltip: i.hideTooltip === true,
    enabledLegendsWrapLines: i.enabledLegendsWrapLines === true,
    legendsOverflowText: present(i.legendsOverflowText),
    culture: present(i.culture),
    yMinValue: number(i.yMinValue),
    yMaxValue: number(i.yMaxValue),
    xAxisTickCount: positive(i.xAxisTickCount),
    yAxisTickCount: positive(i.yAxisTickCount),
    tickFormat: present(i.tickFormat),
    yAxisTickFormat: i.yAxisTickFormat && D3_FORMAT.test(i.yAxisTickFormat) ? i.yAxisTickFormat : undefined,
    useUTC: i.useUTC !== false,
    strokeWidth: positive(i.strokeWidth),
    rotateXAxisLabels: i.rotateXAxisLabels === true,
    showXAxisLablesTooltip: i.showXAxisLabelsTooltip === true,
  };
  for (const k of Object.keys(props)) if (props[k] === undefined) delete props[k];
  return props;
}

type Params = Record<string, { raw: unknown } | undefined>;

/** Reads the shared chart inputs (manifest names Title, Height, ... ) from context.parameters. */
export function readCartesianInputs(parameters: object): CartesianInputs {
  const p = parameters as Params;
  const raw = (name: string): unknown => p[name]?.raw;
  const s = (name: string) => raw(name) as string | null | undefined;
  const n = (name: string) => raw(name) as number | null | undefined;
  const b = (name: string) => raw(name) as boolean | null | undefined;
  return {
    height: n('Height'),
    width: n('Width'),
    title: s('Title'),
    xAxisTitle: s('XAxisTitle'),
    yAxisTitle: s('YAxisTitle'),
    hideLegend: b('HideLegend'),
    hideTooltip: b('HideTooltip'),
    enabledLegendsWrapLines: b('EnabledLegendsWrapLines'),
    legendsOverflowText: s('LegendsOverflowText'),
    culture: s('Culture'),
    yMinValue: n('YMinValue'),
    yMaxValue: n('YMaxValue'),
    xAxisTickCount: n('XAxisTickCount'),
    yAxisTickCount: n('YAxisTickCount'),
    tickFormat: s('TickFormat'),
    yAxisTickFormat: s('YAxisTickFormat'),
    useUTC: b('UseUTC'),
    strokeWidth: n('StrokeWidth'),
    rotateXAxisLabels: b('RotateXAxisLabels'),
    showXAxisLabelsTooltip: b('ShowXAxisLabelsTooltip'),
  };
}

/** Point -> output text for SelectedX (ISO 8601 for dates). */
export function formatX(x: number | Date): string {
  return x instanceof Date ? x.toISOString() : String(x);
}

// Shared mapping for the category-based bar/pie/gauge charts (VerticalBarChart, HorizontalBarChartWithAxis,
// DonutChart, GaugeChart segments): a flat ItemCategory/ItemValue/ItemColor/ItemKey row per bar/slice/segment.

export interface CategoryPoint {
  key: string;
  category: string;
  value: number;
  color?: string;
}

/** Reads ItemCategory/ItemValue/ItemColor/ItemKey records in dataset order; rows with a missing/invalid value are dropped. */
export function readCategoryDataset(dataset: DataSet | undefined): CategoryPoint[] {
  if (!dataset || dataset.loading) return [];
  const points: CategoryPoint[] = [];
  for (const id of dataset.sortedRecordIds) {
    const r = dataset.records[id];
    const value = parseY(r.getValue('ItemValue'));
    if (value === undefined) continue;
    points.push({
      key: str(r.getValue('ItemKey')) ?? id,
      category: str(r.getValue('ItemCategory')) ?? id,
      value,
      color: str(r.getValue('ItemColor')),
    });
  }
  return points;
}

// Shared mapping for the grouped/stacked bar charts (GroupedVerticalBarChart, VerticalStackedBarChart): a flat
// ItemCategory/ItemSeries/ItemValue/ItemColor/ItemKey row per bar segment, regrouped by category.

export interface GroupedSeriesPoint {
  key: string;
  series: string;
  value: number;
  color?: string;
}

export interface GroupedCategory {
  category: string;
  series: GroupedSeriesPoint[];
}

/** Groups ItemCategory/ItemSeries/ItemValue/ItemColor/ItemKey rows by category, categories and series in first-seen order. */
export function readGroupedCategoryDataset(dataset: DataSet | undefined): GroupedCategory[] {
  if (!dataset || dataset.loading) return [];
  const byCategory = new Map<string, GroupedCategory>();
  for (const id of dataset.sortedRecordIds) {
    const r = dataset.records[id];
    const value = parseY(r.getValue('ItemValue'));
    if (value === undefined) continue;
    const category = str(r.getValue('ItemCategory')) ?? id;
    const series = str(r.getValue('ItemSeries')) ?? 'Series';
    let g = byCategory.get(category);
    if (!g) byCategory.set(category, (g = { category, series: [] }));
    g.series.push({
      key: str(r.getValue('ItemKey')) ?? id,
      series,
      value,
      color: str(r.getValue('ItemColor')),
    });
  }
  return Array.from(byCategory.values());
}

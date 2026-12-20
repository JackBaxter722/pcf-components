import {
  buildCartesianProps,
  formatX,
  parseX,
  parseY,
  readCartesianInputs,
  readCategoryDataset,
  readChartDataset,
  readGroupedCategoryDataset,
} from "../chartData";
import { mockDataset } from "../testing";

describe("parseX / parseY", () => {
  it("keeps numbers and numeric text numeric, turns ISO text and Dates into Dates", () => {
    expect(parseX(3)).toBe(3);
    expect(parseX(" 2.5 ")).toBe(2.5);
    expect(parseX("2024-05-01T10:00:00Z")).toEqual(new Date("2024-05-01T10:00:00Z"));
    const d = new Date(1000);
    expect(parseX(d)).toBe(d);
  });
  it("rejects garbage", () => {
    expect(parseX("not a date")).toBeUndefined();
    expect(parseX("")).toBeUndefined();
    expect(parseX(null)).toBeUndefined();
    expect(parseX(NaN)).toBeUndefined();
    expect(parseY("12.5")).toBe(12.5);
    expect(parseY("abc")).toBeUndefined();
    expect(parseY(null)).toBeUndefined();
  });
});

describe("readChartDataset", () => {
  it("groups by series in first-seen order, sorts by x and takes the first colour", () => {
    const ds = readChartDataset(
      mockDataset([
        { id: "1", ItemSeries: "Temp", ItemX: 3, ItemY: 30, ItemColor: "#ff0000" },
        { id: "2", ItemSeries: "Pressure", ItemX: 1, ItemY: 5 },
        { id: "3", ItemSeries: "Temp", ItemX: 1, ItemY: 10, ItemColor: "#00ff00", ItemKey: "k3", ItemXLabel: "start" },
      ]),
    );
    expect(ds.axis).toBe("number");
    expect(ds.series.map((s) => s.legend)).toEqual(["Temp", "Pressure"]);
    expect(ds.series[0].color).toBe("#ff0000");
    expect(ds.series[0].points.map((p) => [p.x, p.y, p.key, p.xLabel])).toEqual([
      [1, 10, "k3", "start"],
      [3, 30, "1", undefined],
    ]);
  });

  it("uses a date axis when the first valid point is a date and drops numeric / invalid points", () => {
    const ds = readChartDataset(
      mockDataset([
        { id: "1", ItemSeries: "A", ItemX: "2024-05-01T10:00:00Z", ItemY: 1 },
        { id: "2", ItemSeries: "A", ItemX: 5, ItemY: 2 },
        { id: "3", ItemSeries: "A", ItemX: "2024-05-01T09:00:00Z", ItemY: "x" },
        { id: "4", ItemSeries: "A", ItemX: "2024-05-01T08:00:00Z", ItemY: 3 },
      ]),
    );
    expect(ds.axis).toBe("date");
    expect(ds.series[0].points.map((p) => p.y)).toEqual([3, 1]);
  });

  it("returns an empty chart for missing or loading datasets", () => {
    expect(readChartDataset(undefined).series).toEqual([]);
    expect(readChartDataset({ ...mockDataset([]), loading: true }).series).toEqual([]);
  });

  it("defaults the series name when ItemSeries is empty", () => {
    expect(readChartDataset(mockDataset([{ id: "1", ItemX: 1, ItemY: 1 }])).series[0].legend).toBe("Series");
  });
});

describe("buildCartesianProps", () => {
  it("omits unset values so chart defaults apply, and keeps UseUTC true by default", () => {
    expect(buildCartesianProps({})).toEqual({
      hideLegend: false,
      hideTooltip: false,
      enabledLegendsWrapLines: false,
      useUTC: true,
      rotateXAxisLabels: false,
      showXAxisLablesTooltip: false,
    });
  });
  it("maps values, treating non-positive sizes as unset and invalid d3 formats as unset", () => {
    const p = buildCartesianProps({ height: 0, width: 300, yMinValue: 0, yMaxValue: 100, yAxisTickFormat: "not a format!", tickFormat: "%H:%M", useUTC: false, showXAxisLabelsTooltip: true });
    expect(p).toMatchObject({ width: 300, yMinValue: 0, yMaxValue: 100, tickFormat: "%H:%M", useUTC: false, showXAxisLablesTooltip: true });
    expect(p).not.toHaveProperty("height");
    expect(p).not.toHaveProperty("yAxisTickFormat");
    expect(buildCartesianProps({ yAxisTickFormat: ".1f" })).toMatchObject({ yAxisTickFormat: ".1f" });
  });
  it("reads manifest parameter names", () => {
    const i = readCartesianInputs({ Height: { raw: 200 }, YAxisTitle: { raw: "°C" }, HideLegend: { raw: true } });
    expect(i).toMatchObject({ height: 200, yAxisTitle: "°C", hideLegend: true });
  });
  it("formats x for outputs", () => {
    expect(formatX(new Date("2024-05-01T10:00:00Z"))).toBe("2024-05-01T10:00:00.000Z");
    expect(formatX(4)).toBe("4");
  });
});

describe("readCategoryDataset", () => {
  it("reads ItemCategory/ItemValue/ItemColor/ItemKey rows in dataset order, dropping invalid values", () => {
    const points = readCategoryDataset(
      mockDataset([
        { id: "1", ItemCategory: "Q1", ItemValue: 10, ItemColor: "#ff0000" },
        { id: "2", ItemCategory: "Q2", ItemValue: "abc" },
        { id: "3", ItemCategory: "Q3", ItemValue: 30, ItemKey: "k3" },
      ]),
    );
    expect(points).toEqual([
      { key: "1", category: "Q1", value: 10, color: "#ff0000" },
      { key: "k3", category: "Q3", value: 30, color: undefined },
    ]);
  });
});

describe("readGroupedCategoryDataset", () => {
  it("groups rows by category, categories and series in first-seen order", () => {
    const groups = readGroupedCategoryDataset(
      mockDataset([
        { id: "1", ItemCategory: "Q1", ItemSeries: "Actual", ItemValue: 10 },
        { id: "2", ItemCategory: "Q1", ItemSeries: "Plan", ItemValue: 12 },
        { id: "3", ItemCategory: "Q2", ItemSeries: "Actual", ItemValue: 20, ItemColor: "#00ff00" },
        { id: "4", ItemCategory: "Q2", ItemSeries: "Plan", ItemValue: "bad" },
      ]),
    );
    expect(groups.map((g) => g.category)).toEqual(["Q1", "Q2"]);
    expect(groups[0].series).toEqual([
      { key: "1", series: "Actual", value: 10, color: undefined },
      { key: "2", series: "Plan", value: 12, color: undefined },
    ]);
    expect(groups[1].series).toEqual([{ key: "3", series: "Actual", value: 20, color: "#00ff00" }]);
  });
});

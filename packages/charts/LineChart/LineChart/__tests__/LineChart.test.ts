import * as React from "react";
import { FluentProvider, webDarkTheme } from "@fluentui/react-components";
import { installChartPolyfills } from "../../../../core/chartTesting";
import { LineChart } from "../index";
import { mockContext, mockDataset, render, act } from "../../../../core/testing";

beforeAll(installChartPolyfills);

const rows = [
    { id: "1", ItemSeries: "Temp", ItemX: "2024-05-01T10:00:00Z", ItemY: 71.5, ItemColor: "#d13438", ItemKey: "t1" },
    { id: "2", ItemSeries: "Temp", ItemX: "2024-05-01T11:00:00Z", ItemY: 74, ItemKey: "t2" },
    { id: "3", ItemSeries: "Pressure", ItemX: "2024-05-01T10:00:00Z", ItemY: 3.1, ItemKey: "p1" },
    { id: "4", ItemSeries: "Pressure", ItemX: "2024-05-01T11:00:00Z", ItemY: 3.4, ItemKey: "p2" },
];

function setup(params: Record<string, unknown> = {}) {
    const control = new LineChart();
    const notify = jest.fn();
    const ctx = mockContext<never>({ Points: mockDataset(rows), Height: 300, Width: 500, ...params });
    control.init(ctx as never, notify);
    const view = render(control.updateView(ctx as never));
    return { control, notify, ctx, view };
}

describe("LineChart", () => {
    it("renders an svg with one legend per series and the axis titles", () => {
        const { view } = setup({ YAxisTitle: "Degrees", Title: "Reactor 1" });
        expect(view.container.querySelector("svg")).not.toBeNull();
        const text = view.container.textContent ?? "";
        expect(text).toContain("Temp");
        expect(text).toContain("Pressure");
        expect(text).toContain("Degrees");
        const labels = Array.from(view.container.querySelectorAll("[aria-label]")).map((e) => e.getAttribute("aria-label"));
        expect(labels.some((l) => l?.startsWith("Reactor 1."))).toBe(true);
        view.unmount();
    });

    it("hides the legend when HideLegend is set and renders an empty dataset without throwing", () => {
        const { view } = setup({ HideLegend: true, Points: mockDataset([]) });
        expect(view.container.textContent).not.toContain("Temp");
        view.unmount();
    });

    it("sets outputs before raising OnSelect when a point is clicked", () => {
        const { control, notify, ctx, view } = setup({ LineMode: "linesandmarkers" });
        const order: string[] = [];
        notify.mockImplementation(() => order.push("notify"));
        ctx.events.OnSelect.mockImplementation(() => order.push("event"));
        const circle = view.container.querySelector("circle[role=option]");
        expect(circle).not.toBeNull();
        act(() => {
            circle?.dispatchEvent(new MouseEvent("click", { bubbles: true }));
        });
        const out = control.getOutputs();
        expect(out.EventName).toBe("PointSelect");
        expect(["t1", "t2", "p1", "p2"]).toContain(out.SelectedKey);
        expect(out.SelectedX).toMatch(/^2024-05-01T1[01]:00:00\.000Z$/);
        expect(order).toEqual(["notify", "event"]);
        view.unmount();
    });

    it("selects the series on a line click when a non-linear curve disables point clicks", () => {
        const { control, ctx, view } = setup({ Curve: "step" });
        act(() => {
            view.container.querySelectorAll("path").forEach((p) => p.dispatchEvent(new MouseEvent("click", { bubbles: true })));
        });
        expect(control.getOutputs()).toMatchObject({ EventName: "LineSelect", SelectedSeries: expect.stringMatching(/^(Temp|Pressure)$/) as string });
        expect(ctx.events.OnSelect).toHaveBeenCalled();
        view.unmount();
    });

    it("renders numeric x values on a numeric axis", () => {
        const numeric = mockDataset([
            { id: "1", ItemSeries: "S", ItemX: 1, ItemY: 2 },
            { id: "2", ItemSeries: "S", ItemX: 2, ItemY: 4 },
        ]);
        const { view } = setup({ Points: numeric });
        expect(view.container.querySelector("svg")).not.toBeNull();
        expect(view.container.textContent).not.toMatch(/AM|PM/);
        view.unmount();
    });

    it("reports legend selection and clears it with the ClearSelection InputEvent (deduplicated)", () => {
        const { control, notify, ctx, view } = setup();
        const legend = Array.from(view.container.querySelectorAll("button")).find((b) => b.textContent === "Temp");
        expect(legend).toBeDefined();
        act(() => {
            legend?.click();
        });
        expect(control.getOutputs()).toMatchObject({ EventName: "LegendSelect", SelectedSeries: "Temp", EventKey: "Temp", SelectedKey: "" });
        expect(ctx.events.OnSelect).toHaveBeenCalledTimes(1);

        const withCommand = mockContext<never>({ Points: mockDataset(rows), Height: 300, Width: 500, InputEvent: "ClearSelection" });
        notify.mockClear();
        view.rerender(control.updateView(withCommand as never));
        expect(control.getOutputs()).toMatchObject({ EventName: "ClearSelection", SelectedSeries: "" });
        expect(notify).toHaveBeenCalledTimes(1);
        view.rerender(control.updateView(withCommand as never));
        expect(notify).toHaveBeenCalledTimes(1);
        view.unmount();
    });

    it("wraps the chart in its own FluentProvider that a host provider does not override", () => {
        const control = new LineChart();
        const ctx = mockContext<never>({ Points: mockDataset(rows), Height: 300, Width: 500 });
        control.init(ctx as never, jest.fn());
        const view = render(
            React.createElement(FluentProvider, { theme: webDarkTheme, className: "host-provider" }, control.updateView(ctx as never)),
        );
        const svg = view.container.querySelector("svg") as SVGElement;
        const nearest = svg.closest(".fui-FluentProvider") as HTMLElement;
        expect(nearest).not.toBeNull();
        expect(nearest.classList.contains("host-provider")).toBe(false);
        // The provider's tokens live in a <style> tag keyed by its own class; the chart's classes resolve from it.
        const id = Array.from(nearest.classList).find((c) => /^fui-FluentProvider\d/.test(c)) as string;
        const rules = Array.from((document.querySelector(`style[id="${id}"]`) as HTMLStyleElement).sheet?.cssRules ?? []);
        expect(rules[0].cssText).toContain("--colorNeutralBackground1: #ffffff");
        view.unmount();
    });

    it("renders with OptimizeLargeData, a real react-charts prop distinct from EnablePerfOptimization", () => {
        const { view } = setup({ OptimizeLargeData: true });
        expect(view.container.querySelector("svg")).not.toBeNull();
        view.unmount();
    });

    it("reports its measured size through AutoWidth/AutoHeight and fills the allocated width", () => {
        const spy = jest.spyOn(HTMLElement.prototype, "offsetWidth", "get").mockReturnValue(640);
        const spyH = jest.spyOn(HTMLElement.prototype, "offsetHeight", "get").mockReturnValue(320);
        const { control, notify, view } = setup();
        expect(control.getOutputs()).toMatchObject({ AutoWidth: 640, AutoHeight: 320 });
        expect(notify).toHaveBeenCalled();
        expect((view.container.firstElementChild as HTMLElement).style.width).toBe("100%");
        view.unmount();
        spy.mockRestore();
        spyH.mockRestore();
    });
});

import { installChartPolyfills } from "../../../../core/chartTesting";
import { AreaChart } from "../index";
import { mockContext, mockDataset, render, act } from "../../../../core/testing";

beforeAll(installChartPolyfills);

const rows = [
    { id: "1", ItemSeries: "Inflow", ItemX: "2024-05-01T10:00:00Z", ItemY: 10, ItemColor: "#0078d4", ItemKey: "i1" },
    { id: "2", ItemSeries: "Inflow", ItemX: "2024-05-01T11:00:00Z", ItemY: 14, ItemKey: "i2" },
    { id: "3", ItemSeries: "Outflow", ItemX: "2024-05-01T10:00:00Z", ItemY: 8, ItemKey: "o1" },
    { id: "4", ItemSeries: "Outflow", ItemX: "2024-05-01T11:00:00Z", ItemY: 9, ItemKey: "o2" },
];

function setup(params: Record<string, unknown> = {}) {
    const control = new AreaChart();
    const notify = jest.fn();
    const ctx = mockContext<never>({ Points: mockDataset(rows), Height: 300, Width: 500, ...params });
    control.init(ctx as never, notify);
    const view = render(control.updateView(ctx as never));
    return { control, notify, ctx, view };
}

describe("AreaChart", () => {
    it("renders an svg with one legend per series for both fill modes", () => {
        for (const Mode of ["tonexty", "tozeroy"]) {
            const { view } = setup({ Mode, YAxisTitle: "m3/h" });
            expect(view.container.querySelector("svg")).not.toBeNull();
            const text = view.container.textContent ?? "";
            expect(text).toContain("Inflow");
            expect(text).toContain("Outflow");
            expect(text).toContain("m3/h");
            view.unmount();
        }
    });

    it("renders an empty dataset without throwing", () => {
        const { view } = setup({ Points: mockDataset([]) });
        expect(view.container.textContent).not.toContain("Inflow");
        view.unmount();
    });

    it("sets outputs before raising OnSelect when a point is clicked", () => {
        const { control, notify, ctx, view } = setup();
        const order: string[] = [];
        notify.mockImplementation(() => order.push("notify"));
        ctx.events.OnSelect.mockImplementation(() => order.push("event"));
        const circles = Array.from(view.container.querySelectorAll("circle"));
        act(() => {
            circles.forEach((c) => c.dispatchEvent(new MouseEvent("click", { bubbles: true })));
        });
        const out = control.getOutputs();
        expect(out.EventName).toBe("PointSelect");
        expect(["i1", "i2", "o1", "o2"]).toContain(out.SelectedKey);
        expect(out.SelectedX).toMatch(/^2024-05-01T1[01]:00:00\.000Z$/);
        expect(order.slice(0, 2)).toEqual(["notify", "event"]);
        view.unmount();
    });

    it("reports legend selection and clears it with the ClearSelection InputEvent (deduplicated)", () => {
        const { control, notify, ctx, view } = setup();
        const legend = Array.from(view.container.querySelectorAll("button")).find((b) => b.textContent === "Inflow");
        expect(legend).toBeDefined();
        act(() => {
            legend?.click();
        });
        expect(control.getOutputs()).toMatchObject({ EventName: "LegendSelect", SelectedSeries: "Inflow", EventKey: "Inflow", SelectedKey: "" });
        expect(ctx.events.OnSelect).toHaveBeenCalledTimes(1);

        const withCommand = mockContext<never>({ Points: mockDataset(rows), Height: 300, Width: 500, InputEvent: "ClearSelection" });
        notify.mockClear();
        view.rerender(control.updateView(withCommand as never));
        expect(control.getOutputs()).toMatchObject({ EventName: "ClearSelection", SelectedSeries: "" });
        view.rerender(control.updateView(withCommand as never));
        expect(notify).toHaveBeenCalledTimes(1);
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

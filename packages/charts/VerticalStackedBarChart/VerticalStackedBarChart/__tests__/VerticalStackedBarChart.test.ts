import { installChartPolyfills } from "../../../../core/chartTesting";
import { VerticalStackedBarChart } from "../index";
import { mockContext, mockDataset, render, act } from "../../../../core/testing";

beforeAll(installChartPolyfills);

const rows = [
    { id: "1", ItemCategory: "Q1", ItemSeries: "Actual", ItemValue: 10, ItemColor: "#0078d4", ItemKey: "q1-actual" },
    { id: "2", ItemCategory: "Q1", ItemSeries: "Plan", ItemValue: 12, ItemKey: "q1-plan" },
    { id: "3", ItemCategory: "Q2", ItemSeries: "Actual", ItemValue: 20, ItemKey: "q2-actual" },
    { id: "4", ItemCategory: "Q2", ItemSeries: "Plan", ItemValue: 18, ItemKey: "q2-plan" },
];

function setup(params: Record<string, unknown> = {}) {
    const control = new VerticalStackedBarChart();
    const notify = jest.fn();
    const ctx = mockContext<never>({ Items: mockDataset(rows), Height: 300, Width: 500, ...params });
    control.init(ctx as never, notify);
    const view = render(control.updateView(ctx as never));
    return { control, notify, ctx, view };
}

describe("VerticalStackedBarChart", () => {
    it("renders an svg with one stacked bar per category", () => {
        const { view } = setup({ YAxisTitle: "Units" });
        expect(view.container.querySelector("svg")).not.toBeNull();
        expect(view.container.querySelector("rect[aria-label*='Q1']")).not.toBeNull();
        const text = view.container.textContent ?? "";
        expect(text).toContain("Units");
        view.unmount();
    });

    it("renders an empty dataset without throwing", () => {
        expect(() => {
            const { view } = setup({ Items: mockDataset([]) });
            view.unmount();
        }).not.toThrow();
    });

    it("sets outputs before raising OnSelect when a bar segment is clicked", () => {
        const { control, notify, ctx, view } = setup();
        const order: string[] = [];
        notify.mockImplementation(() => order.push("notify"));
        ctx.events.OnSelect.mockImplementation(() => order.push("event"));
        const bars = Array.from(view.container.querySelectorAll("rect[aria-label]"));
        expect(bars.length).toBeGreaterThan(0);
        act(() => {
            bars.forEach((b) => b.dispatchEvent(new MouseEvent("click", { bubbles: true })));
        });
        const out = control.getOutputs();
        expect(out.EventName).toBe("BarSelect");
        expect(["q1-actual", "q1-plan", "q2-actual", "q2-plan"]).toContain(out.SelectedKey);
        expect(order.slice(0, 2)).toEqual(["notify", "event"]);
        view.unmount();
    });

    it("clears the selection with the ClearSelection InputEvent (deduplicated)", () => {
        const { control, notify, view } = setup();
        const bar = view.container.querySelector("rect[aria-label]") as SVGRectElement;
        act(() => {
            bar.dispatchEvent(new MouseEvent("click", { bubbles: true }));
        });
        expect(control.getOutputs().SelectedKey).not.toBe("");

        const withCommand = mockContext<never>({ Items: mockDataset(rows), Height: 300, Width: 500, InputEvent: "ClearSelection" });
        notify.mockClear();
        view.rerender(control.updateView(withCommand as never));
        expect(control.getOutputs()).toMatchObject({ EventName: "ClearSelection", SelectedKey: "" });
        view.rerender(control.updateView(withCommand as never));
        expect(notify).toHaveBeenCalledTimes(1);
        view.unmount();
    });

    it("reports its measured size through AutoWidth/AutoHeight", () => {
        const spy = jest.spyOn(HTMLElement.prototype, "offsetWidth", "get").mockReturnValue(640);
        const spyH = jest.spyOn(HTMLElement.prototype, "offsetHeight", "get").mockReturnValue(320);
        const { control, view } = setup();
        expect(control.getOutputs()).toMatchObject({ AutoWidth: 640, AutoHeight: 320 });
        view.unmount();
        spy.mockRestore();
        spyH.mockRestore();
    });
});

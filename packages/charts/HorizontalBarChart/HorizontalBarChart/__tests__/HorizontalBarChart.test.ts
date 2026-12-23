import { installChartPolyfills } from "../../../../core/chartTesting";
import { HorizontalBarChart } from "../index";
import { mockContext, mockDataset, render, act } from "../../../../core/testing";

beforeAll(installChartPolyfills);

const rows = [
    { id: "1", ItemCategory: "Row 1", ItemSeries: "Used", ItemValue: 10, ItemColor: "#0078d4", ItemKey: "r1-used" },
    { id: "2", ItemCategory: "Row 1", ItemSeries: "Free", ItemValue: 5, ItemKey: "r1-free" },
    { id: "3", ItemCategory: "Row 2", ItemSeries: "Used", ItemValue: 8, ItemKey: "r2-used" },
];

function setup(params: Record<string, unknown> = {}) {
    const control = new HorizontalBarChart();
    const notify = jest.fn();
    const ctx = mockContext<never>({ Items: mockDataset(rows), Width: 500, ...params });
    control.init(ctx as never, notify);
    const view = render(control.updateView(ctx as never));
    return { control, notify, ctx, view };
}

describe("HorizontalBarChart", () => {
    it("renders a row per category with its segments", () => {
        const { view } = setup();
        const text = view.container.textContent ?? "";
        expect(text).toContain("Row 1");
        expect(text).toContain("Row 2");
        expect(view.container.querySelectorAll("rect, path").length).toBeGreaterThan(0);
        view.unmount();
    });

    it("renders an empty dataset without throwing", () => {
        expect(() => {
            const { view } = setup({ Items: mockDataset([]) });
            view.unmount();
        }).not.toThrow();
    });

    it("sets outputs before raising OnSelect when a segment is clicked", () => {
        const { control, notify, ctx, view } = setup();
        const order: string[] = [];
        notify.mockImplementation(() => order.push("notify"));
        ctx.events.OnSelect.mockImplementation(() => order.push("event"));
        const segments = Array.from(view.container.querySelectorAll("rect, path"));
        expect(segments.length).toBeGreaterThan(0);
        act(() => {
            segments.forEach((s) => s.dispatchEvent(new MouseEvent("click", { bubbles: true })));
        });
        const out = control.getOutputs();
        expect(out.EventName).toBe("SegmentSelect");
        expect(["r1-used", "r1-free", "r2-used"]).toContain(out.SelectedKey);
        expect(order.slice(0, 2)).toEqual(["notify", "event"]);
        view.unmount();
    });

    it("clears the selection with the ClearSelection InputEvent (deduplicated)", () => {
        const { control, notify, ctx, view } = setup();
        ctx.events.OnSelect.mockImplementation(() => undefined);
        const segments = Array.from(view.container.querySelectorAll("rect, path"));
        act(() => {
            segments.forEach((s) => s.dispatchEvent(new MouseEvent("click", { bubbles: true })));
        });
        expect(control.getOutputs().SelectedKey).not.toBe("");

        const withCommand = mockContext<never>({ Items: mockDataset(rows), Width: 500, InputEvent: "ClearSelection" });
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

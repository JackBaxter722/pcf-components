import { installChartPolyfills } from "../../../../core/chartTesting";
import { HorizontalBarChartWithAxis } from "../index";
import { mockContext, mockDataset, render, act } from "../../../../core/testing";

beforeAll(() => {
    installChartPolyfills();
    // HorizontalBarChartWithAxis measures its container via getBoundingClientRect (not offsetWidth/Height
    // like the other charts) and skips rendering bars entirely when that reports a zero width, which jsdom
    // always does. Give it a realistic non-zero size so bars render.
    jest.spyOn(Element.prototype, "getBoundingClientRect").mockReturnValue({
        width: 500,
        height: 300,
        top: 0,
        left: 0,
        right: 500,
        bottom: 300,
        x: 0,
        y: 0,
        toJSON: () => ({}),
    });
});

const rows = [
    { id: "1", ItemCategory: "Q1", ItemValue: 10, ItemColor: "#0078d4", ItemKey: "q1" },
    { id: "2", ItemCategory: "Q2", ItemValue: 14, ItemKey: "q2" },
];

function setup(params: Record<string, unknown> = {}) {
    const control = new HorizontalBarChartWithAxis();
    const notify = jest.fn();
    const ctx = mockContext<never>({ Bars: mockDataset(rows), Height: 300, Width: 500, ...params });
    control.init(ctx as never, notify);
    const view = render(control.updateView(ctx as never));
    return { control, notify, ctx, view };
}

describe("HorizontalBarChartWithAxis", () => {
    it("renders an svg with one bar category per row", () => {
        const { view } = setup({ YAxisTitle: "Units" });
        expect(view.container.querySelector("svg")).not.toBeNull();
        const text = view.container.textContent ?? "";
        expect(text).toContain("Q1");
        expect(view.container.querySelectorAll("rect").length).toBeGreaterThan(0);
        view.unmount();
    });

    it("renders an empty dataset without throwing", () => {
        expect(() => {
            const { view } = setup({ Bars: mockDataset([]) });
            view.unmount();
        }).not.toThrow();
    });

    it("sets outputs before raising OnSelect when a bar is clicked", () => {
        const { control, notify, ctx, view } = setup();
        const order: string[] = [];
        notify.mockImplementation(() => order.push("notify"));
        ctx.events.OnSelect.mockImplementation(() => order.push("event"));
        const bars = Array.from(view.container.querySelectorAll("rect"));
        expect(bars.length).toBeGreaterThan(0);
        act(() => {
            bars.forEach((b) => b.dispatchEvent(new MouseEvent("click", { bubbles: true })));
        });
        const out = control.getOutputs();
        expect(out.EventName).toBe("BarSelect");
        expect(["q1", "q2"]).toContain(out.SelectedKey);
        expect(order.slice(0, 2)).toEqual(["notify", "event"]);
        view.unmount();
    });

    it("clears the selection with the ClearSelection InputEvent (deduplicated)", () => {
        const { control, notify, view } = setup();
        const bar = view.container.querySelector("rect") as SVGRectElement;
        act(() => {
            bar.dispatchEvent(new MouseEvent("click", { bubbles: true }));
        });
        expect(control.getOutputs().SelectedKey).not.toBe("");

        const withCommand = mockContext<never>({ Bars: mockDataset(rows), Height: 300, Width: 500, InputEvent: "ClearSelection" });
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

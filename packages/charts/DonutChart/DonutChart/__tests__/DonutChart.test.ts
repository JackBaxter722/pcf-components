import { installChartPolyfills } from "../../../../core/chartTesting";
import { DonutChart } from "../index";
import { mockContext, mockDataset, render, act } from "../../../../core/testing";

beforeAll(installChartPolyfills);

const rows = [
    { id: "1", ItemCategory: "Red", ItemValue: 10, ItemColor: "#d13438", ItemKey: "red" },
    { id: "2", ItemCategory: "Blue", ItemValue: 14, ItemKey: "blue" },
];

function setup(params: Record<string, unknown> = {}) {
    const control = new DonutChart();
    const notify = jest.fn();
    const ctx = mockContext<never>({ Arcs: mockDataset(rows), Height: 300, Width: 500, ...params });
    control.init(ctx as never, notify);
    const view = render(control.updateView(ctx as never));
    return { control, notify, ctx, view };
}

describe("DonutChart", () => {
    it("renders an svg with one arc per row", () => {
        const { view } = setup();
        expect(view.container.querySelector("svg")).not.toBeNull();
        const text = view.container.textContent ?? "";
        expect(text).toContain("Red");
        expect(text).toContain("Blue");
        view.unmount();
    });

    it("renders an empty dataset without throwing", () => {
        expect(() => {
            const { view } = setup({ Arcs: mockDataset([]) });
            view.unmount();
        }).not.toThrow();
    });

    it("sets outputs before raising OnSelect when an arc is clicked", () => {
        const { control, notify, ctx, view } = setup();
        const order: string[] = [];
        notify.mockImplementation(() => order.push("notify"));
        ctx.events.OnSelect.mockImplementation(() => order.push("event"));
        const arcs = Array.from(view.container.querySelectorAll("path"));
        expect(arcs.length).toBeGreaterThan(0);
        act(() => {
            arcs.forEach((a) => a.dispatchEvent(new MouseEvent("click", { bubbles: true })));
        });
        const out = control.getOutputs();
        expect(out.EventName).toBe("ArcSelect");
        expect(["red", "blue"]).toContain(out.SelectedKey);
        expect(order.slice(0, 2)).toEqual(["notify", "event"]);
        view.unmount();
    });

    it("clears the selection with the ClearSelection InputEvent (deduplicated)", () => {
        const { control, notify, view } = setup();
        const arc = view.container.querySelector("path") as SVGPathElement;
        act(() => {
            arc.dispatchEvent(new MouseEvent("click", { bubbles: true }));
        });
        expect(control.getOutputs().SelectedKey).not.toBe("");

        const withCommand = mockContext<never>({ Arcs: mockDataset(rows), Height: 300, Width: 500, InputEvent: "ClearSelection" });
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

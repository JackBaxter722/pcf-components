import { installChartPolyfills } from "../../../../core/chartTesting";
import { GaugeChart } from "../index";
import { mockContext, mockDataset, render } from "../../../../core/testing";

beforeAll(installChartPolyfills);

const rows = [
    { id: "1", ItemCategory: "Low", ItemValue: 30, ItemColor: "#107c10" },
    { id: "2", ItemCategory: "High", ItemValue: 70, ItemKey: "high" },
];

function setup(params: Record<string, unknown> = {}) {
    const control = new GaugeChart();
    const notify = jest.fn();
    const ctx = mockContext<never>({ Segments: mockDataset(rows), Height: 300, Width: 300, ChartValue: 45, ...params });
    control.init(ctx as never, notify);
    const view = render(control.updateView(ctx as never));
    return { control, notify, ctx, view };
}

describe("GaugeChart", () => {
    it("renders an svg with the configured segments", () => {
        const { view } = setup();
        expect(view.container.querySelector("svg")).not.toBeNull();
        const text = view.container.textContent ?? "";
        expect(text).toContain("Low");
        expect(text).toContain("High");
        view.unmount();
    });

    it("renders an empty segments dataset without throwing", () => {
        expect(() => {
            const { view } = setup({ Segments: mockDataset([]) });
            view.unmount();
        }).not.toThrow();
    });

    it("has no events (purely presentational)", () => {
        const { ctx } = setup();
        expect(Object.keys(ctx.events)).toHaveLength(0);
    });

    it("reports its measured size through AutoWidth/AutoHeight", () => {
        const spy = jest.spyOn(HTMLElement.prototype, "offsetWidth", "get").mockReturnValue(300);
        const spyH = jest.spyOn(HTMLElement.prototype, "offsetHeight", "get").mockReturnValue(300);
        const { control, view } = setup();
        expect(control.getOutputs()).toMatchObject({ AutoWidth: 300, AutoHeight: 300 });
        view.unmount();
        spy.mockRestore();
        spyH.mockRestore();
    });
});

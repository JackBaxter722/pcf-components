import { Breadcrumb } from "../index";
import { mockContext, mockDataset, render, act } from "../../../../core/testing";

const rows = [
    { id: "1", ItemKey: "plant", ItemText: "Plant" },
    { id: "2", ItemKey: "area", ItemText: "Area 2" },
    { id: "3", ItemKey: "line", ItemText: "Line 4" },
    { id: "4", ItemKey: "asset", ItemText: "Pump P-101" },
];

function setup(params: Record<string, unknown> = {}) {
    const control = new Breadcrumb();
    const notify = jest.fn();
    const ctx = mockContext<never>({ Items: mockDataset(rows), ...params });
    control.init(ctx as never, notify);
    const view = render(control.updateView(ctx as never));
    return { control, notify, ctx, view };
}

describe("Breadcrumb", () => {
    it("renders every segment and marks the last as current", () => {
        const { view } = setup();
        const buttons = Array.from(view.container.querySelectorAll("button"));
        expect(buttons.map((b) => b.textContent)).toEqual(["Plant", "Area 2", "Line 4", "Pump P-101"]);
        expect(buttons[3].getAttribute("aria-current")).toBe("page");
        view.unmount();
    });

    it("sets outputs before raising OnSelect when a segment is clicked", () => {
        const { control, notify, ctx, view } = setup();
        const order: string[] = [];
        notify.mockImplementation(() => order.push("notify"));
        ctx.events.OnSelect.mockImplementation(() => order.push("event"));
        act(() => {
            (view.container.querySelectorAll("button")[1] as HTMLButtonElement).click();
        });
        expect(control.getOutputs()).toMatchObject({ SelectedKey: "area", EventName: "Select", EventKey: "area", EventValue: "Area 2" });
        expect(order).toEqual(["notify", "event"]);
        view.unmount();
    });

    it("does not raise OnSelect for the current segment", () => {
        const { ctx, view } = setup();
        act(() => {
            (view.container.querySelectorAll("button")[3] as HTMLButtonElement).click();
        });
        expect(ctx.events.OnSelect).not.toHaveBeenCalled();
        view.unmount();
    });

    it("collapses middle segments into an overflow trigger when MaxDisplayedItems is set", () => {
        const { view } = setup({ MaxDisplayedItems: 3 });
        const labels = Array.from(view.container.querySelectorAll("button")).map((b) => b.textContent);
        expect(labels).toContain("…");
        expect(labels).toContain("Pump P-101");
        expect(labels).not.toContain("Area 2");
        view.unmount();
    });

    it("keeps OverflowIndex leading segments visible outside the collapse", () => {
        const { view } = setup({ MaxDisplayedItems: 3, OverflowIndex: 2 });
        const labels = Array.from(view.container.querySelectorAll("button")).map((b) => b.textContent);
        expect(labels).toEqual(["Plant", "Area 2", "…", "Pump P-101"]);
        view.unmount();
    });

    it("moves focus on the SetFocus input event and ignores repeats", () => {
        const { control, ctx, view } = setup();
        const first = view.container.querySelector("button") as HTMLButtonElement;
        const spy = jest.spyOn(first, "focus");
        const ctx2 = mockContext<never>({ Items: mockDataset(rows), InputEvent: "SetFocus" });
        control.updateView(ctx2 as never);
        expect(spy).toHaveBeenCalledTimes(1);
        control.updateView(ctx2 as never);
        expect(spy).toHaveBeenCalledTimes(1);
        expect(ctx).toBeDefined();
        view.unmount();
    });
});

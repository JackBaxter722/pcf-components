import { KPITile } from "../index";
import { mockContext, render, act } from "../../../../core/testing";

function setup(params: Record<string, unknown> = {}) {
    const control = new KPITile();
    const notify = jest.fn();
    const ctx = mockContext<never>({ Label: "Open Work Orders", Value: "128", ...params });
    control.init(ctx as never, notify);
    const view = render(control.updateView(ctx as never));
    return { control, notify, ctx, view };
}

describe("KPITile", () => {
    it("renders the label and value, with no trend row when TrendValue is empty", () => {
        const { view } = setup();
        expect(view.container.textContent).toContain("Open Work Orders");
        expect(view.container.textContent).toContain("128");
        expect(view.container.querySelector("button")).toBeNull();
        view.unmount();
    });

    it("renders the description when provided", () => {
        const { view } = setup({ Description: "vs last week" });
        expect(view.container.textContent).toContain("vs last week");
        view.unmount();
    });

    it("renders the trend arrow and value when TrendValue is set", () => {
        const { view } = setup({ TrendValue: "+12%", TrendDirection: "up", TrendSentiment: "positive" });
        expect(view.container.textContent).toContain("+12%");
        expect(view.container.textContent).toContain("\u25b2");
        view.unmount();
    });

    it("renders as a plain, non-interactive element when Clickable is false", () => {
        const { view } = setup({ Clickable: false });
        expect(view.container.querySelector("button")).toBeNull();
        view.unmount();
    });

    it("renders as a button and raises OnSelect when Clickable is true", () => {
        const { ctx, view } = setup({ Clickable: true });
        const button = view.container.querySelector("button") as HTMLButtonElement;
        expect(button).not.toBeNull();
        act(() => {
            button.click();
        });
        expect(ctx.events.OnSelect).toHaveBeenCalledTimes(1);
        view.unmount();
    });

    it("renders a known icon and nothing for an unknown icon name", () => {
        const { view: withIcon } = setup({ IconName: "Chart" });
        expect(withIcon.container.querySelector("svg")).not.toBeNull();
        withIcon.unmount();

        const { view: withoutIcon } = setup({ IconName: "NotARealIcon" });
        expect(withoutIcon.container.querySelector("svg")).toBeNull();
        withoutIcon.unmount();
    });
});

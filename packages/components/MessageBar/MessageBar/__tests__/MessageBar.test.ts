import { MessageBar } from "../index";
import { mockContext, render, act } from "../../../../core/testing";

beforeAll(() => {
    // jsdom has no ResizeObserver; the shared size-reporting hook needs one.
    (window as unknown as { ResizeObserver: unknown }).ResizeObserver = class {
        observe(): void {}
        unobserve(): void {}
        disconnect(): void {}
    };
});

function setup(params: Record<string, unknown> = {}) {
    const control = new MessageBar();
    const notify = jest.fn();
    const ctx = mockContext<never>({ Text: "Pump tripped", Title: "Alarm", Intent: "error", ...params });
    control.init(ctx as never, notify);
    const view = render(control.updateView(ctx as never));
    const rerender = (extra: Record<string, unknown> = {}) => {
        const next = mockContext<never>({ Text: "Pump tripped", Title: "Alarm", Intent: "error", ...params, ...extra });
        next.events = ctx.events;
        act(() => {
            view.rerender(control.updateView(next as never));
        });
        return next;
    };
    return { control, notify, ctx, view, rerender };
}

describe("MessageBar", () => {
    it("renders one message with title, body and reports it visible", () => {
        const { control, view } = setup();
        const bar = view.container.querySelector("[role='group']");
        expect(bar?.textContent).toContain("Alarm");
        expect(bar?.textContent).toContain("Pump tripped");
        expect(control.getOutputs()).toMatchObject({ IsVisible: true });
        view.unmount();
    });

    it("hides when Visible is false and renders nothing", () => {
        const { control, view } = setup({ Visible: false });
        expect(view.container.querySelector("[role='group']")).toBeNull();
        expect(control.getOutputs().IsVisible).toBe(false);
        view.unmount();
    });

    it("only shows the dismiss button when Dismissible is true", () => {
        const { view } = setup({ Dismissible: false });
        expect(view.container.querySelector("button[aria-label='Dismiss']")).toBeNull();
        view.unmount();

        const dismissible = setup({ Dismissible: true });
        expect(dismissible.view.container.querySelector("button[aria-label='Dismiss']")).not.toBeNull();
        dismissible.view.unmount();
    });

    it("dismiss sets IsVisible before notify, raises OnDismiss and hides the message", () => {
        const { control, notify, ctx, view } = setup({ Dismissible: true });
        const order: string[] = [];
        notify.mockImplementation(() => order.push("notify"));
        ctx.events.OnDismiss.mockImplementation(() => order.push("event"));
        act(() => {
            (view.container.querySelector("button[aria-label='Dismiss']") as HTMLButtonElement).click();
        });
        expect(control.getOutputs()).toMatchObject({ IsVisible: false, EventName: "Dismiss" });
        expect(order).toEqual(["notify", "event"]);
        expect(view.container.querySelector("[role='group']")).toBeNull();
        view.unmount();
    });

    it("action button raises the common OnSelect with Href as EventValue", () => {
        const { control, ctx, view } = setup({ ActionLabel: "Open", Href: "asset/p101" });
        const open = Array.from(view.container.querySelectorAll("button")).find((b) => b.textContent === "Open") as HTMLButtonElement;
        act(() => {
            open.click();
        });
        expect(control.getOutputs()).toMatchObject({ EventName: "Select", EventValue: "asset/p101" });
        expect(ctx.events.OnSelect).toHaveBeenCalledTimes(1);
        view.unmount();
    });

    it("Show/Hide/Toggle InputEvents drive IsVisible", () => {
        const { control, view, rerender } = setup({ Visible: false });
        expect(control.getOutputs().IsVisible).toBe(false);
        rerender({ InputEvent: "Show" });
        expect(control.getOutputs().IsVisible).toBe(true);
        rerender({ InputEvent: "Toggle" });
        expect(control.getOutputs().IsVisible).toBe(false);
        rerender({ InputEvent: "Hide" });
        expect(control.getOutputs().IsVisible).toBe(false);
        view.unmount();
    });

    it("does not reopen on an unchanged Visible input after a user dismiss", () => {
        const { control, ctx, view } = setup({ Visible: true, Dismissible: true });
        act(() => {
            (view.container.querySelector("button[aria-label='Dismiss']") as HTMLButtonElement).click();
        });
        control.updateView(ctx as never);
        expect(control.getOutputs().IsVisible).toBe(false);
        view.unmount();
    });
});

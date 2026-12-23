import { EmptyState } from "../index";
import { mockContext, render, act } from "../../../../core/testing";

function setup(params: Record<string, unknown> = {}) {
    const control = new EmptyState();
    const notify = jest.fn();
    const ctx = mockContext<never>({ Title: "No records found", ...params });
    control.init(ctx as never, notify);
    const view = render(control.updateView(ctx as never));
    return { control, notify, ctx, view };
}

describe("EmptyState", () => {
    it("renders the title and description, with no action buttons when both labels are empty", () => {
        const { view } = setup({ Description: "Try adjusting your filters." });
        expect(view.container.textContent).toContain("No records found");
        expect(view.container.textContent).toContain("Try adjusting your filters.");
        expect(view.container.querySelectorAll("button").length).toBe(0);
        view.unmount();
    });

    it("renders an icon from the shared registry and ignores an unknown icon name", () => {
        const { view, control, ctx } = setup({ IconName: "Search" });
        expect(view.container.querySelector("svg")).not.toBeNull();
        view.unmount();

        const unknown = mockContext<never>({ Title: "No records found", IconName: "NotARealIcon" });
        const view2 = render(control.updateView(unknown as never));
        expect(view2.container.querySelector("svg")).toBeNull();
        view2.unmount();
        void ctx;
    });

    it("raises OnPrimaryAction and OnSecondaryAction independently", () => {
        const { ctx, view } = setup({ PrimaryActionLabel: "Add item", SecondaryActionLabel: "Learn more" });
        const buttons = view.container.querySelectorAll("button");
        expect(buttons.length).toBe(2);
        act(() => {
            (buttons[0] as HTMLButtonElement).click();
        });
        expect(ctx.events.OnPrimaryAction).toHaveBeenCalledTimes(1);
        expect(ctx.events.OnSecondaryAction).toHaveBeenCalledTimes(0);
        act(() => {
            (buttons[1] as HTMLButtonElement).click();
        });
        expect(ctx.events.OnSecondaryAction).toHaveBeenCalledTimes(1);
        view.unmount();
    });

    it("disables an action button via its Disabled property", () => {
        const { view } = setup({ PrimaryActionLabel: "Add item", PrimaryActionDisabled: true });
        const button = view.container.querySelector("button") as HTMLButtonElement;
        expect(button.disabled).toBe(true);
        view.unmount();
    });
});

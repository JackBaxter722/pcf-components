import { Card } from "../index";
import { mockContext, render, act } from "../../../../core/testing";

function setup(params: Record<string, unknown> = {}, opts: { disabled?: boolean } = {}) {
    const control = new Card();
    const notify = jest.fn();
    const ctx = mockContext<never>({ Title: "Pump Station 4", ...params }, opts);
    control.init(ctx as never, notify);
    const view = render(control.updateView(ctx as never));
    return { control, notify, ctx, view };
}

describe("Card", () => {
    it("renders the title with no actions when both action labels are empty", () => {
        const { view } = setup();
        expect(view.container.textContent).toContain("Pump Station 4");
        expect(view.container.querySelectorAll("button").length).toBe(0);
        view.unmount();
    });

    it("renders subtitle, body and a badge when provided", () => {
        const { view } = setup({ Subtitle: "Zone A", Body: "Last serviced 3 days ago", BadgeText: "OK", BadgeColor: "success" });
        expect(view.container.textContent).toContain("Zone A");
        expect(view.container.textContent).toContain("Last serviced 3 days ago");
        expect(view.container.textContent).toContain("OK");
        view.unmount();
    });

    it("raises OnPrimaryAction and OnSecondaryAction independently without raising OnSelect", () => {
        const { ctx, view } = setup({ PrimaryActionLabel: "View", SecondaryActionLabel: "Dismiss", Clickable: true });
        const buttons = view.container.querySelectorAll("button");
        expect(buttons.length).toBe(2);
        act(() => {
            (buttons[0] as HTMLButtonElement).click();
        });
        expect(ctx.events.OnPrimaryAction).toHaveBeenCalledTimes(1);
        expect(ctx.events.OnSecondaryAction).not.toHaveBeenCalled();
        expect(ctx.events.OnSelect).not.toHaveBeenCalled();
        act(() => {
            (buttons[1] as HTMLButtonElement).click();
        });
        expect(ctx.events.OnSecondaryAction).toHaveBeenCalledTimes(1);
        expect(ctx.events.OnSelect).not.toHaveBeenCalled();
        view.unmount();
    });

    it("disables an action button via its Disabled property", () => {
        const { view } = setup({ PrimaryActionLabel: "View", PrimaryActionDisabled: true });
        const button = view.container.querySelector("button") as HTMLButtonElement;
        expect(button.disabled).toBe(true);
        view.unmount();
    });

    it("raises OnSelect when the card itself is clicked and Clickable is true", () => {
        const { ctx, view } = setup({ Clickable: true });
        act(() => {
            view.container.querySelector('[role="button"]')!.dispatchEvent(new MouseEvent("click", { bubbles: true }));
        });
        expect(ctx.events.OnSelect).toHaveBeenCalledTimes(1);
        view.unmount();
    });

    it("activates on Enter/Space, the ARIA authoring-practices recipe for a div[role=button]", () => {
        const { ctx, view } = setup({ Clickable: true });
        const card = view.container.querySelector('[role="button"]') as HTMLElement;
        act(() => {
            card.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true }));
        });
        expect(ctx.events.OnSelect).toHaveBeenCalledTimes(1);
        act(() => {
            card.dispatchEvent(new KeyboardEvent("keydown", { key: " ", bubbles: true }));
        });
        expect(ctx.events.OnSelect).toHaveBeenCalledTimes(2);
        view.unmount();
    });

    it("does not double-activate when Enter is pressed on a nested action button", () => {
        const { ctx, view } = setup({ Clickable: true, PrimaryActionLabel: "View" });
        const button = view.container.querySelector("button") as HTMLButtonElement;
        act(() => {
            button.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true }));
        });
        expect(ctx.events.OnSelect).not.toHaveBeenCalled();
        view.unmount();
    });

    it("never raises OnSelect when Clickable is false", () => {
        const { ctx, view } = setup({ Clickable: false });
        act(() => {
            view.container.firstElementChild!.dispatchEvent(new MouseEvent("click", { bubbles: true }));
        });
        expect(ctx.events.OnSelect).not.toHaveBeenCalled();
        view.unmount();
    });

    const cardRoot = (view: ReturnType<typeof setup>["view"]) => view.container.querySelector(".fui-Card") as HTMLElement;

    it("gives Appearance a visibly different class per value", () => {
        const { view: filled } = setup({ Appearance: "filled" });
        const { view: outline } = setup({ Appearance: "outline" });
        expect(cardRoot(filled).className).not.toBe(cardRoot(outline).className);
        filled.unmount();
        outline.unmount();
    });

    it("gives Orientation and Size a visibly different class per value", () => {
        const { view: vertical } = setup({ Orientation: "vertical" });
        const { view: horizontal } = setup({ Orientation: "horizontal" });
        expect(cardRoot(vertical).className).not.toBe(cardRoot(horizontal).className);
        vertical.unmount();
        horizontal.unmount();

        const { view: medium } = setup({ Size: "medium" });
        const { view: large } = setup({ Size: "large" });
        expect(cardRoot(medium).className).not.toBe(cardRoot(large).className);
        medium.unmount();
        large.unmount();
    });

    it("marks the card aria-disabled and drops click activation when the canvas control is disabled", () => {
        const { ctx, view } = setup({ Clickable: true }, { disabled: true });
        const card = cardRoot(view);
        expect(card.getAttribute("aria-disabled")).toBe("true");
        expect(card.getAttribute("role")).not.toBe("button");
        act(() => {
            card.dispatchEvent(new MouseEvent("click", { bubbles: true }));
        });
        expect(ctx.events.OnSelect).not.toHaveBeenCalled();
        view.unmount();
    });

    it("applies tabster focusable-group attributes only when FocusMode is not off", () => {
        const { view: off } = setup({ FocusMode: "off", PrimaryActionLabel: "View" });
        expect(cardRoot(off).hasAttribute("data-tabster")).toBe(false);
        off.unmount();

        const { view: tabExit } = setup({ FocusMode: "tab-exit", PrimaryActionLabel: "View" });
        expect(cardRoot(tabExit).hasAttribute("data-tabster")).toBe(true);
        tabExit.unmount();
    });
});

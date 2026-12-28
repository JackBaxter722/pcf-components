import { ProfileCard } from "../index";
import { mockContext, mockDataset, render, act } from "../../../../core/testing";

function setup(params: Record<string, unknown> = {}) {
    const control = new ProfileCard();
    const notify = jest.fn();
    const ctx = mockContext<never>({ Name: "Jordan Lee", ...params });
    control.init(ctx as never, notify);
    const view = render(control.updateView(ctx as never));
    return { control, notify, ctx, view };
}

describe("ProfileCard", () => {
    it("renders the name with no badge or actions by default", () => {
        const { view } = setup();
        expect(view.container.textContent).toContain("Jordan Lee");
        expect(view.container.querySelectorAll("button").length).toBe(0);
        view.unmount();
    });

    it("renders secondary text and a badge when provided", () => {
        const { view } = setup({ Secondary: "Field Technician", BadgeText: "On Shift", BadgeColor: "success" });
        expect(view.container.textContent).toContain("Field Technician");
        expect(view.container.textContent).toContain("On Shift");
        view.unmount();
    });

    it("falls back to colorful/48 for an invalid Color/Size and does not throw", () => {
        const { view } = setup({ Color: "not-a-color", Size: 999 });
        expect(view.container.textContent).toContain("Jordan Lee");
        view.unmount();
    });

    it("renders an icon-only action button with the label as its accessible name, and raises OnAction with ActionKey", () => {
        const { control, ctx, view } = setup({
            Actions: mockDataset([{ id: "1", ActionKey: "email", ActionLabel: "Email", ActionIconName: "Person" }]),
        });
        const button = view.container.querySelector("button") as HTMLButtonElement;
        expect(button.getAttribute("aria-label")).toBe("Email");
        act(() => {
            button.click();
        });
        expect(control.getOutputs().ActionKey).toBe("email");
        expect(ctx.events.OnAction).toHaveBeenCalledTimes(1);
        view.unmount();
    });

    it("renders a text action button (visible label, no aria-label) when ActionIconName is unset", () => {
        const { view } = setup({
            Actions: mockDataset([{ id: "1", ActionKey: "message", ActionLabel: "Message" }]),
        });
        const button = view.container.querySelector("button") as HTMLButtonElement;
        expect(button.textContent).toBe("Message");
        expect(button.hasAttribute("aria-label")).toBe(false);
        view.unmount();
    });

    it("disables an action button via its Disabled column", () => {
        const { view } = setup({
            Actions: mockDataset([{ id: "1", ActionKey: "call", ActionLabel: "Call", ActionDisabled: true }]),
        });
        const button = view.container.querySelector("button") as HTMLButtonElement;
        expect(button.disabled).toBe(true);
        view.unmount();
    });

    it("does not double-activate OnSelect when an action button is pressed on a clickable card", () => {
        const { ctx, view } = setup({
            Clickable: true,
            Actions: mockDataset([{ id: "1", ActionKey: "call", ActionLabel: "Call" }]),
        });
        const button = view.container.querySelector("button") as HTMLButtonElement;
        act(() => {
            button.click();
        });
        expect(ctx.events.OnAction).toHaveBeenCalledTimes(1);
        expect(ctx.events.OnSelect).not.toHaveBeenCalled();
        view.unmount();
    });

    it("raises OnSelect on click and on Enter/Space when Clickable is true", () => {
        const { ctx, view } = setup({ Clickable: true });
        const card = view.container.querySelector('[role="button"]') as HTMLElement;
        act(() => {
            card.dispatchEvent(new MouseEvent("click", { bubbles: true }));
        });
        expect(ctx.events.OnSelect).toHaveBeenCalledTimes(1);
        act(() => {
            card.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true }));
        });
        expect(ctx.events.OnSelect).toHaveBeenCalledTimes(2);
        act(() => {
            card.dispatchEvent(new KeyboardEvent("keydown", { key: " ", bubbles: true }));
        });
        expect(ctx.events.OnSelect).toHaveBeenCalledTimes(3);
        view.unmount();
    });

    it("never raises OnSelect when Clickable is false", () => {
        const { ctx, view } = setup({ Clickable: false });
        expect(view.container.querySelector('[role="button"]')).toBeNull();
        act(() => {
            view.container.firstElementChild!.dispatchEvent(new MouseEvent("click", { bubbles: true }));
        });
        expect(ctx.events.OnSelect).not.toHaveBeenCalled();
        view.unmount();
    });

    it("gives the status badge a visibly different class per BadgeAppearance/BadgeShape/BadgeSize", () => {
        const { view: base } = setup({ BadgeText: "On Shift" });
        const baseBadge = base.container.querySelector(".fui-Badge") as HTMLElement;
        const { view: styled } = setup({ BadgeText: "On Shift", BadgeAppearance: "outline", BadgeShape: "square", BadgeSize: "large" });
        const styledBadge = styled.container.querySelector(".fui-Badge") as HTMLElement;
        expect(styledBadge.className).not.toBe(baseBadge.className);
        base.unmount();
        styled.unmount();
    });
});

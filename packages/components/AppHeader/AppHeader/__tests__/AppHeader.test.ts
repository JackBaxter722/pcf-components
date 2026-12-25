import { AppHeader } from "../index";
import { mockContext, render, act } from "../../../../core/testing";

function setup(params: Record<string, unknown> = {}) {
    const control = new AppHeader();
    const notify = jest.fn();
    const ctx = mockContext<never>({ Title: "Plant Ops", ...params });
    control.init(ctx as never, notify);
    const view = render(control.updateView(ctx as never));
    return { control, notify, ctx, view };
}

describe("AppHeader", () => {
    it("renders the title and hides optional sections by default", () => {
        const { view } = setup();
        expect(view.container.textContent).toContain("Plant Ops");
        expect(view.container.querySelector("input")).toBeNull();
        view.unmount();
    });

    it("raises OnMenuToggle when the menu button is pressed", () => {
        const { ctx, view } = setup({ ShowMenuButton: true });
        act(() => {
            (view.container.querySelector("button") as HTMLButtonElement).click();
        });
        expect(ctx.events.OnMenuToggle).toHaveBeenCalledTimes(1);
        view.unmount();
    });

    it("updates SearchValue on keystroke and raises OnSearchSubmit on Enter", () => {
        const { control, ctx, view } = setup({ ShowSearch: true, SearchValue: "" });
        const input = view.container.querySelector("input") as HTMLInputElement;
        act(() => {
            const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")!.set!;
            setter.call(input, "pump");
            input.dispatchEvent(new Event("input", { bubbles: true }));
        });
        expect(control.getOutputs().SearchValue).toBe("pump");
        expect(ctx.events.OnChange).toHaveBeenCalledTimes(1);
        act(() => {
            input.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true }));
        });
        expect(ctx.events.OnSearchSubmit).toHaveBeenCalledTimes(1);
        view.unmount();
    });

    it("shows a notification badge only when the count is greater than zero", () => {
        const { view, control } = setup({ ShowNotifications: true, NotificationCount: 0 });
        expect(view.container.textContent).not.toMatch(/\d/);
        view.unmount();

        const withCount = render(control.updateView(mockContext<never>({ Title: "Plant Ops", ShowNotifications: true, NotificationCount: 5 }) as never));
        expect(withCount.container.textContent).toContain("5");
        withCount.unmount();
    });

    it("includes the unread count in the notifications button's accessible name, per Badge's own guidance", () => {
        const { view, control } = setup({ ShowNotifications: true, NotificationCount: 0 });
        expect(view.container.querySelector("button")?.getAttribute("aria-label")).toBe("Notifications");
        view.unmount();

        const withCount = render(control.updateView(mockContext<never>({ Title: "Plant Ops", ShowNotifications: true, NotificationCount: 5 }) as never));
        expect(withCount.container.querySelector("button")?.getAttribute("aria-label")).toBe("Notifications, 5 unread");
        withCount.unmount();
    });

    it("shows the user's initials-based avatar and name, and raises OnUserClick", () => {
        const { ctx, view } = setup({ ShowUser: true, UserDisplayName: "Jamie Lee" });
        expect(view.container.textContent).toContain("Jamie Lee");
        act(() => {
            (view.container.querySelector("button") as HTMLButtonElement).click();
        });
        expect(ctx.events.OnUserClick).toHaveBeenCalledTimes(1);
        view.unmount();
    });
});

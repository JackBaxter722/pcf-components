import { act } from "react-dom/test-utils";
import { Switch } from "../index";
import { mockContext, render } from "../../../../core/testing";

describe("Switch", () => {
    it("renders the label and reflects the bound Checked value", () => {
        const control = new Switch();
        const ctx = mockContext<never>({ Label: "Notifications", Checked: false });
        control.init(ctx as never, jest.fn());
        const view = render(control.updateView(ctx as never));
        expect(view.container.textContent).toContain("Notifications");
        const input = view.container.querySelector("input[type=checkbox]") as HTMLInputElement;
        expect(input.checked).toBe(false);
        expect(control.getOutputs()).toMatchObject({ Checked: false, AutoWidth: expect.any(Number) as number });
        view.unmount();
    });

    it("toggles Checked and raises OnChange on click, with outputs set before the event fires", () => {
        const control = new Switch();
        const notify = jest.fn();
        const ctx = mockContext<never>({ Label: "Notifications", Checked: false });
        control.init(ctx as never, notify);
        const view = render(control.updateView(ctx as never));
        const input = view.container.querySelector("input[type=checkbox]") as HTMLInputElement;

        act(() => input.click());

        expect(control.getOutputs().Checked).toBe(true);
        expect(notify).toHaveBeenCalledTimes(1);
        expect(ctx.events.OnChange).toHaveBeenCalledTimes(1);
        expect(notify.mock.invocationCallOrder[0]).toBeLessThan(ctx.events.OnChange.mock.invocationCallOrder[0]);
        view.unmount();
    });

    it("keeps a disabled switch focusable when DisabledFocusable is set", () => {
        const control = new Switch();
        const ctx = mockContext<never>({ Label: "Notifications", Checked: false, Disabled: true, DisabledFocusable: true });
        control.init(ctx as never, jest.fn());
        const view = render(control.updateView(ctx as never));
        const input = view.container.querySelector("input[type=checkbox]") as HTMLInputElement;
        expect(input.getAttribute("aria-disabled")).toBe("true");
        expect(input.tabIndex).toBe(0);
        view.unmount();
    });
});

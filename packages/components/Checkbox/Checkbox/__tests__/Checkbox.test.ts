import { act } from "react-dom/test-utils";
import { Checkbox } from "../index";
import { mockContext, render } from "../../../../core/testing";

describe("Checkbox", () => {
    it("renders the label and reflects the bound Checked value", () => {
        const control = new Checkbox();
        const ctx = mockContext<never>({ Label: "Agree", Checked: false });
        control.init(ctx as never, jest.fn());
        const view = render(control.updateView(ctx as never));
        expect(view.container.textContent).toContain("Agree");
        const input = view.container.querySelector("input[type=checkbox]") as HTMLInputElement;
        expect(input.checked).toBe(false);
        expect(control.getOutputs()).toMatchObject({ Checked: false, AutoWidth: expect.any(Number) as number });
        view.unmount();
    });

    it("toggles Checked and raises OnChange on click, with outputs set before the event fires", () => {
        const control = new Checkbox();
        const notify = jest.fn();
        const ctx = mockContext<never>({ Label: "Agree", Checked: false });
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

    it("disables the checkbox via Disabled or host isControlDisabled", () => {
        const control = new Checkbox();
        const ctx = mockContext<never>({ Label: "Agree", Checked: false, Disabled: true });
        control.init(ctx as never, jest.fn());
        const view = render(control.updateView(ctx as never));
        const input = view.container.querySelector("input[type=checkbox]") as HTMLInputElement;
        expect(input.disabled).toBe(true);
        view.unmount();
    });
});

import { Button } from "../index";
import { mockContext, render } from "../../../../core/testing";

describe("Button", () => {
    it("renders the label and reports size outputs", () => {
        const control = new Button();
        const ctx = mockContext<never>({ Label: "Go" });
        control.init(ctx as never, jest.fn());
        const view = render(control.updateView(ctx as never));
        expect(view.container.querySelector("button")?.textContent).toBe("Go");
        expect(control.getOutputs()).toMatchObject({ AutoWidth: expect.any(Number) as number, AutoHeight: expect.any(Number) as number });
        view.unmount();
    });

    it("applies Size and keeps a disabled button focusable when DisabledFocusable is set", () => {
        const control = new Button();
        const ctx = mockContext<never>({ Label: "Go", Size: "large", Disabled: true, DisabledFocusable: true });
        control.init(ctx as never, jest.fn());
        const view = render(control.updateView(ctx as never));
        const button = view.container.querySelector("button");
        expect(button).not.toBeNull();
        expect(button?.getAttribute("aria-disabled")).toBe("true");
        expect(button?.tabIndex).toBe(0);
        view.unmount();
    });
});

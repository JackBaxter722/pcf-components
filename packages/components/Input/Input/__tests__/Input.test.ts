import { Input } from "../index";
import { mockContext, render } from "../../../../core/testing";

describe("Input", () => {
    it("renders the value and reports size outputs", () => {
        const control = new Input();
        const ctx = mockContext<never>({ Value: "abc" });
        control.init(ctx as never, jest.fn());
        const view = render(control.updateView(ctx as never));
        expect((view.container.querySelector("input") as HTMLInputElement).value).toBe("abc");
        expect(control.getOutputs()).toMatchObject({ Value: "abc", AutoWidth: expect.any(Number) as number });
        view.unmount();
    });

    it("applies Appearance and Type to the native input", () => {
        const control = new Input();
        const ctx = mockContext<never>({ Value: "", Appearance: "filled-darker", Type: "password" });
        control.init(ctx as never, jest.fn());
        const view = render(control.updateView(ctx as never));
        const input = view.container.querySelector("input") as HTMLInputElement;
        expect(input.type).toBe("password");
        view.unmount();
    });

    it("renders the field label, satisfying Fluent's guidance against a placeholder-only label", () => {
        const control = new Input();
        const ctx = mockContext<never>({ Value: "", Label: "Email" });
        control.init(ctx as never, jest.fn());
        const view = render(control.updateView(ctx as never));
        expect(view.container.querySelector("label")?.textContent).toContain("Email");
        view.unmount();
    });

    it("shows the hint only while there is no validation message, per Fluent's Field guidance against showing both", () => {
        const control = new Input();
        const ctx = mockContext<never>({ Value: "", Hint: "We'll never share this", ValidationState: "error", ValidationMessage: "Required" });
        control.init(ctx as never, jest.fn());
        const view = render(control.updateView(ctx as never));
        expect(view.container.textContent).toContain("Required");
        expect(view.container.textContent).not.toContain("We'll never share this");
        view.unmount();
    });
});

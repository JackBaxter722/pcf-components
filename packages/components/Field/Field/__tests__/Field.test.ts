import { Field } from "../index";
import { mockContext, render } from "../../../../core/testing";

describe("Field", () => {
    it("renders the value and reports size outputs", () => {
        const control = new Field();
        const ctx = mockContext<never>({ Value: "abc" });
        control.init(ctx as never, jest.fn());
        const view = render(control.updateView(ctx as never));
        expect((view.container.querySelector("input") as HTMLInputElement).value).toBe("abc");
        expect(control.getOutputs()).toMatchObject({ Value: "abc", AutoWidth: expect.any(Number) as number });
        view.unmount();
    });

    it("applies Appearance and Type to the native input", () => {
        const control = new Field();
        const ctx = mockContext<never>({ Value: "", Appearance: "filled-darker", Type: "password" });
        control.init(ctx as never, jest.fn());
        const view = render(control.updateView(ctx as never));
        const input = view.container.querySelector("input") as HTMLInputElement;
        expect(input.type).toBe("password");
        view.unmount();
    });

    it("renders a plain label when Info is empty", () => {
        const control = new Field();
        const ctx = mockContext<never>({ Value: "", Label: "Email" });
        control.init(ctx as never, jest.fn());
        const view = render(control.updateView(ctx as never));
        expect(view.container.querySelector("label")?.textContent).toBe("Email");
        expect(view.container.querySelector("button")).toBeNull();
        view.unmount();
    });

    it("swaps in an InfoLabel info button next to the label when Info is set, keeping the label text", () => {
        const control = new Field();
        const ctx = mockContext<never>({ Value: "", Label: "Email", Info: "We use this to send receipts" });
        control.init(ctx as never, jest.fn());
        const view = render(control.updateView(ctx as never));
        expect(view.container.textContent).toContain("Email");
        expect(view.container.querySelector("button")).not.toBeNull();
        view.unmount();
    });

    it("shows the hint only while there is no validation message, per Fluent's Field guidance against showing both", () => {
        const control = new Field();
        const ctx = mockContext<never>({ Value: "", Hint: "We'll never share this", ValidationState: "error", ValidationMessage: "Required" });
        control.init(ctx as never, jest.fn());
        const view = render(control.updateView(ctx as never));
        expect(view.container.textContent).toContain("Required");
        expect(view.container.textContent).not.toContain("We'll never share this");
        view.unmount();
    });
});

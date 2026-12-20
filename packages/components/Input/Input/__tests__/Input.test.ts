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
});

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
});

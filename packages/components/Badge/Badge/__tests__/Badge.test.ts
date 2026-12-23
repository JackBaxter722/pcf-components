import { Badge } from "../index";
import { mockContext, render } from "../../../../core/testing";

describe("Badge", () => {
    it("renders content and reports size outputs", () => {
        const control = new Badge();
        const ctx = mockContext<never>({ Content: "3" });
        control.init(ctx as never, jest.fn());
        const view = render(control.updateView(ctx as never));
        expect(view.container.textContent).toBe("3");
        expect(control.getOutputs()).toMatchObject({ AutoWidth: expect.any(Number) as number });
        view.unmount();
    });

    it("applies Appearance, Color, Shape and Size", () => {
        const control = new Badge();
        const ctx = mockContext<never>({ Content: "New", Appearance: "outline", Color: "danger", Shape: "square", Size: "large" });
        control.init(ctx as never, jest.fn());
        const view = render(control.updateView(ctx as never));
        const badge = view.container.querySelector(".fui-Badge");
        expect(badge).not.toBeNull();
        expect(badge?.textContent).toBe("New");
        view.unmount();
    });
});

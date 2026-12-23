import { Divider } from "../index";
import { mockContext, render } from "../../../../core/testing";

describe("Divider", () => {
    it("renders inline content and reports size outputs", () => {
        const control = new Divider();
        const ctx = mockContext<never>({ Content: "OR" });
        control.init(ctx as never, jest.fn());
        const view = render(control.updateView(ctx as never));
        expect(view.container.textContent).toContain("OR");
        expect(control.getOutputs()).toMatchObject({ AutoWidth: expect.any(Number) as number });
        view.unmount();
    });

    it("renders vertically with no content", () => {
        const control = new Divider();
        const ctx = mockContext<never>({ Vertical: true });
        control.init(ctx as never, jest.fn());
        const view = render(control.updateView(ctx as never));
        expect(view.container.textContent).toBe("");
        expect(view.container.querySelector(".fui-Divider")).not.toBeNull();
        view.unmount();
    });
});

import { SectionHeader } from "../index";
import { mockContext, render, act } from "../../../../core/testing";

describe("SectionHeader", () => {
    it("renders title, count and raises OnAction from the action link", () => {
        const control = new SectionHeader();
        const ctx = mockContext<never>({ Title: "Findings", Count: 3, ActionLabel: "Add", Description: "Open items" });
        control.init(ctx as never);
        const view = render(control.updateView(ctx as never));
        expect(view.container.textContent).toContain("Findings");
        expect(view.container.textContent).toContain("3");
        expect(view.container.textContent).toContain("Open items");
        act(() => {
            (view.container.querySelector("button") as HTMLButtonElement).click();
        });
        expect(ctx.events.OnAction).toHaveBeenCalledTimes(1);
        view.unmount();
    });
});

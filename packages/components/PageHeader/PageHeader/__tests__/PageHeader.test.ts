import { PageHeader } from "../index";
import { mockContext, mockDataset, render, act } from "../../../../core/testing";

describe("PageHeader", () => {
    it("renders title, badge and meta, and reports the pressed action", () => {
        const control = new PageHeader();
        const notify = jest.fn();
        const ctx = mockContext<never>({
            Title: "Inspection #42",
            BadgeText: "Open",
            Meta: mockDataset([{ id: "1", MetaLabel: "Plant", MetaValue: "North" }]),
            Actions: mockDataset([{ id: "1", ActionKey: "save", ActionLabel: "Save" }]),
        });
        control.init(ctx as never, notify);
        const view = render(control.updateView(ctx as never));
        expect(view.container.querySelector("h1")?.textContent).toBe("Inspection #42");
        expect(view.container.textContent).toContain("Open");
        expect(view.container.textContent).toContain("Plant:North");
        act(() => {
            (view.container.querySelector("button") as HTMLButtonElement).click();
        });
        expect(control.getOutputs()).toEqual({ ActionKey: "save" });
        expect(ctx.events.OnAction).toHaveBeenCalledTimes(1);
        view.unmount();
    });
});

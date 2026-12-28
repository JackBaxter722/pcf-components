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

    it("gives the status badge a visibly different class per BadgeAppearance/BadgeShape/BadgeSize", () => {
        const base = new PageHeader();
        const baseCtx = mockContext<never>({ Title: "A", BadgeText: "Open", Meta: mockDataset([]), Actions: mockDataset([]) });
        base.init(baseCtx as never, jest.fn());
        const baseView = render(base.updateView(baseCtx as never));
        const baseBadge = baseView.container.querySelector(".fui-Badge") as HTMLElement;

        const styled = new PageHeader();
        const styledCtx = mockContext<never>({
            Title: "A",
            BadgeText: "Open",
            Meta: mockDataset([]),
            Actions: mockDataset([]),
            BadgeAppearance: "outline",
            BadgeShape: "square",
            BadgeSize: "large",
        });
        styled.init(styledCtx as never, jest.fn());
        const styledView = render(styled.updateView(styledCtx as never));
        const styledBadge = styledView.container.querySelector(".fui-Badge") as HTMLElement;

        expect(styledBadge.className).not.toBe(baseBadge.className);
        baseView.unmount();
        styledView.unmount();
    });
});

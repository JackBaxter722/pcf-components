import { Drawer } from "../index";
import { mockContext, mockDataset, render, act } from "../../../../core/testing";

const rows = [
    { id: "1", ItemKey: "a", ItemText: "Pump P-101", ItemSecondaryText: "Running" },
    { id: "2", ItemKey: "b", ItemText: "Valve V-7" },
];

function setup(params: Record<string, unknown> = {}) {
    const control = new Drawer();
    const notify = jest.fn();
    const ctx = mockContext<never>({ Title: "Asset", Body: "Details", Items: mockDataset(rows), ...params });
    control.init(ctx as never, notify);
    const view = render(control.updateView(ctx as never));
    return { control, notify, ctx, view };
}

describe("Drawer", () => {
    it("renders title, body and items when Open is true", () => {
        const { view, control } = setup({ Open: true });
        expect(view.container.querySelector("h2")?.textContent).toBe("Asset");
        expect(view.container.textContent).toContain("Details");
        expect(view.container.querySelectorAll("li")).toHaveLength(2);
        expect(view.container.textContent).toContain("Running");
        expect(control.getOutputs().IsOpen).toBe(true);
        view.unmount();
    });

    it("renders Fluent's Dismiss icon on the close button, not a literal character", () => {
        const { view } = setup({ Open: true });
        const closeButton = view.container.querySelector("button[aria-label='Close']") as HTMLButtonElement;
        expect(closeButton.querySelector("svg")).not.toBeNull();
        expect(closeButton.textContent).toBe("");
        view.unmount();
    });

    it("gives the drawer a region role and labelledby pointing at the title, per Fluent's own InlineDrawer accessibility guidance", () => {
        const { view } = setup({ Open: true });
        const root = view.container.querySelector(".fui-InlineDrawer") as HTMLElement;
        expect(root.getAttribute("role")).toBe("region");
        const titleId = root.getAttribute("aria-labelledby");
        expect(titleId).toBeTruthy();
        expect(document.getElementById(titleId as string)?.textContent).toBe("Asset");
        view.unmount();
    });

    it("omits role and aria-labelledby when there is no title", () => {
        const { view } = setup({ Open: true, Title: "" });
        const root = view.container.querySelector(".fui-InlineDrawer") as HTMLElement;
        expect(root.getAttribute("role")).toBeNull();
        expect(root.getAttribute("aria-labelledby")).toBeNull();
        view.unmount();
    });

    it("is closed by default, unmounts content on close when asked, and applies the custom size variable when open", () => {
        const closed = setup({ UnmountOnClose: true });
        expect(closed.control.getOutputs().IsOpen).toBe(false);
        expect(closed.view.container.querySelector("li")).toBeNull();
        closed.view.unmount();
        const { view } = setup({ Open: true, CustomSize: 400 });
        expect((view.container.querySelector(".fui-InlineDrawer") as HTMLElement).style.getPropertyValue("--fui-Drawer--size")).toBe("400px");
        view.unmount();
    });

    it("close button sets outputs before notify, closes and raises OnDismiss", () => {
        const { control, notify, ctx, view } = setup({ Open: true });
        const order: string[] = [];
        notify.mockImplementation(() => order.push("notify"));
        ctx.events.OnDismiss.mockImplementation(() => order.push("event"));
        act(() => {
            (view.container.querySelector("button[aria-label='Close']") as HTMLButtonElement).click();
        });
        expect(control.getOutputs()).toMatchObject({ IsOpen: false, EventName: "Dismiss" });
        expect(order).toEqual(["notify", "event"]);
        view.unmount();
    });

    it("does not reopen on an unchanged Open input after a user close", () => {
        const { control, ctx, view } = setup({ Open: true });
        act(() => {
            (view.container.querySelector("button[aria-label='Close']") as HTMLButtonElement).click();
        });
        control.updateView(ctx as never);
        expect(control.getOutputs().IsOpen).toBe(false);
        view.unmount();
    });

    it("runs Open/Toggle/Close InputEvents once each", () => {
        const { control, notify, view } = setup();
        const run = (cmd: string) => control.updateView(mockContext<never>({ InputEvent: cmd, Items: mockDataset([]) }) as never);
        run("Open");
        expect(control.getOutputs().IsOpen).toBe(true);
        run("Open");
        expect(notify).toHaveBeenCalledTimes(1);
        run("Toggle");
        expect(control.getOutputs().IsOpen).toBe(false);
        run("Open");
        run("Close");
        expect(control.getOutputs().IsOpen).toBe(false);
        view.unmount();
    });

    it("hides the close button when ShowCloseButton is false and tolerates an empty dataset", () => {
        const { view } = setup({ Open: true, ShowCloseButton: false, Items: mockDataset([]) });
        expect(view.container.querySelector("button")).toBeNull();
        expect(view.container.querySelectorAll("li")).toHaveLength(0);
        view.unmount();
    });

    it("clicking an item sets outputs before notify and raises OnSelect; disabled/header items aren't clickable", () => {
        const { control, notify, ctx, view } = setup({
            Open: true,
            Items: mockDataset([
                { id: "1", ItemKey: "a", ItemText: "Pump P-101" },
                { id: "2", ItemKey: "b", ItemText: "Section", ItemType: "header" },
                { id: "3", ItemKey: "c", ItemText: "Valve V-7", ItemDisabled: true },
            ]),
        });
        const order: string[] = [];
        notify.mockImplementation(() => order.push("notify"));
        ctx.events.OnSelect.mockImplementation(() => order.push("event"));
        const buttons = Array.from(view.container.querySelectorAll("li button"));
        expect(buttons).toHaveLength(1);
        act(() => {
            (buttons[0] as HTMLButtonElement).click();
        });
        expect(control.getOutputs()).toMatchObject({ EventName: "Select", EventKey: "a", EventValue: "Pump P-101" });
        expect(order).toEqual(["notify", "event"]);
        view.unmount();
    });
});

describe("Drawer sizing", () => {
    it("fills the allocated width and reports its measured size through AutoWidth/AutoHeight", () => {
        const w = jest.spyOn(HTMLElement.prototype, "offsetWidth", "get").mockReturnValue(320);
        const h = jest.spyOn(HTMLElement.prototype, "offsetHeight", "get").mockReturnValue(48);
        try {
            const { control, notify, view } = setup();
            expect((view.container.firstElementChild as HTMLElement).style.width).toBe("100%");
            expect(control.getOutputs()).toMatchObject({ AutoWidth: 320, AutoHeight: 48 });
            expect(notify).toHaveBeenCalled();
            view.unmount();
        } finally {
            w.mockRestore();
            h.mockRestore();
        }
    });
});

import { Menu } from "../index";
import { mockContext, mockDataset, render, act } from "../../../../core/testing";

const rows = [
    { id: "1", ItemKey: "new", ItemText: "New file", ItemIconName: "Add", ItemSecondaryText: "Ctrl+N" },
    { id: "2", ItemKey: "recent", ItemText: "Recent" },
    { id: "3", ItemKey: "r1", ItemText: "Pump P-101", ItemParentKey: "recent" },
    { id: "4", ItemKey: "r2", ItemText: "Valve V-7", ItemParentKey: "recent" },
    { id: "5", ItemKey: "d1", ItemType: "divider" },
    { id: "6", ItemKey: "h1", ItemText: "View", ItemType: "header" },
    { id: "7", ItemKey: "grid", ItemText: "Gridlines", ItemType: "checkbox", ItemValue: "opts", ItemChecked: true },
    { id: "8", ItemKey: "ruler", ItemText: "Ruler", ItemType: "checkbox", ItemValue: "opts" },
    { id: "9", ItemKey: "sm", ItemText: "Small", ItemType: "radio", ItemValue: "size" },
    { id: "10", ItemKey: "lg", ItemText: "Large", ItemType: "radio", ItemValue: "size", ItemChecked: true },
    { id: "11", ItemKey: "off", ItemText: "Archive", ItemDisabled: true, ItemIconName: "Nope" },
];

function setup(params: Record<string, unknown> = {}, data = rows) {
    const control = new Menu();
    const notify = jest.fn();
    const ctx = mockContext<never>({ Items: mockDataset(data), Label: "Actions", ...params });
    control.init(ctx as never, notify);
    const view = render(control.updateView(ctx as never));
    const rerender = (extra: Record<string, unknown> = {}) => {
        const next = mockContext<never>({ Items: mockDataset(data), Label: "Actions", ...params, ...extra });
        view.rerender(control.updateView(next as never));
        return next;
    };
    return { control, notify, ctx, view, rerender };
}

const trigger = () => document.body.querySelector("button") as HTMLButtonElement;
const popover = () => document.body.querySelector(".fui-MenuPopover");
const text = (el: Element | null) => el?.textContent ?? "";

afterEach(() => {
    document.body.innerHTML = "";
});

describe("Menu", () => {
    it("renders only the trigger button until opened", () => {
        const { view, control } = setup();
        expect(trigger().textContent).toBe("Actions");
        expect(popover()).toBeNull();
        expect(control.getOutputs().IsOpen).toBe(false);
        view.unmount();
    });

    it("opens on click, raising OnOpenChange with outputs set before notify", () => {
        const { control, notify, ctx, view, rerender } = setup();
        const order: string[] = [];
        notify.mockImplementation(() => order.push("notify"));
        ctx.events.OnOpenChange.mockImplementation(() => order.push("event"));
        act(() => trigger().click());
        expect(control.getOutputs()).toMatchObject({ IsOpen: true, EventName: "OpenChange", EventValue: "true" });
        expect(order).toEqual(["notify", "event"]);
        rerender();
        expect(popover()).not.toBeNull();
        view.unmount();
    });

    it("renders items, groups, dividers, icons, secondary text and a submenu trigger", () => {
        const { view } = setup({ InputEvent: "Open" });
        const pop = popover() as Element;
        expect(pop).not.toBeNull();
        expect(pop.querySelectorAll("[role=menuitemcheckbox]")).toHaveLength(2);
        expect(pop.querySelectorAll("[role=menuitemradio]")).toHaveLength(2);
        expect(pop.querySelectorAll("[role=group]")).toHaveLength(1);
        expect(pop.querySelectorAll(".fui-MenuDivider")).toHaveLength(1);
        expect(text(pop)).toContain("Ctrl+N");
        expect(pop.querySelector(".fui-MenuItem__icon svg")).not.toBeNull();
        // submenu children are not rendered until the submenu opens
        expect(text(pop)).not.toContain("Pump P-101");
        expect(pop.querySelector("[aria-haspopup]")?.textContent).toContain("Recent");
        view.unmount();
    });

    it("opens/closes/toggles via InputEvent and ignores repeats", () => {
        const { control, view, rerender } = setup({ InputEvent: "Open" });
        expect(control.getOutputs().IsOpen).toBe(true);
        rerender({ InputEvent: "Open" });
        rerender({ InputEvent: "Close" });
        expect(control.getOutputs().IsOpen).toBe(false);
        rerender({ InputEvent: "Toggle" });
        expect(control.getOutputs().IsOpen).toBe(true);
        expect(popover()).not.toBeNull();
        view.unmount();
    });

    it("sets outputs before raising OnSelect when an item is activated", () => {
        const { control, notify, ctx, view } = setup({ InputEvent: "Open" });
        const order: string[] = [];
        notify.mockImplementation(() => order.push("notify"));
        ctx.events.OnSelect.mockImplementation(() => order.push("event"));
        const item = Array.from(document.body.querySelectorAll("[role=menuitem]")).find((e) => text(e).includes("New file")) as HTMLElement;
        act(() => item.click());
        expect(control.getOutputs()).toMatchObject({ SelectedKey: "new", EventName: "Select", EventKey: "new", EventValue: "New file" });
        expect(order).toContain("event");
        expect(order[order.length - 2]).toBe("notify");
        expect(order[order.length - 1]).toBe("event");
        expect(order.filter((o) => o === "event")).toHaveLength(1);
        view.unmount();
    });

    it("seeds CheckedKeys from ItemChecked and raises OnChange on checkbox/radio changes", () => {
        const { control, ctx, view, rerender } = setup({ InputEvent: "Open" });
        expect(control.getOutputs().CheckedKeys).toBe("grid,lg");
        const ruler = document.body.querySelector("[role=menuitemcheckbox]:not([aria-checked=true])") as HTMLElement;
        act(() => ruler.click());
        expect(control.getOutputs()).toMatchObject({ CheckedKeys: "grid,ruler,lg", EventName: "Change", EventKey: "ruler", EventValue: "true" });
        expect(ctx.events.OnChange).toHaveBeenCalledTimes(1);
        rerender({ InputEvent: "Open" });
        const small = Array.from(document.body.querySelectorAll("[role=menuitemradio]")).find((e) => text(e).includes("Small")) as HTMLElement;
        act(() => small.click());
        expect(control.getOutputs().CheckedKeys).toBe("grid,ruler,sm");
        expect(control.getOutputs().EventKey).toBe("sm");
        view.unmount();
    });

    it("renders with non-default Position/Align without error", () => {
        // jsdom has no real layout engine, so the actual placement Fluent computes isn't observable here;
        // this only confirms the {position, align} object reaches the root Menu without throwing.
        const { view } = setup({ InputEvent: "Open", Position: "before", Align: "end" });
        expect(popover()).not.toBeNull();
        view.unmount();
    });

    it("nests a hierarchy deeper than one level as real submenus, not flattened into the first level", () => {
        const data = [
            { id: "1", ItemKey: "file", ItemText: "File" },
            { id: "2", ItemKey: "export", ItemText: "Export", ItemParentKey: "file" },
            { id: "3", ItemKey: "pdf", ItemText: "As PDF", ItemParentKey: "export" },
            { id: "4", ItemKey: "png", ItemText: "As PNG", ItemParentKey: "export" },
        ];
        const { view } = setup({ InputEvent: "Open" }, data);
        const openSubmenu = (label: string) => {
            const trig = Array.from(document.body.querySelectorAll("[aria-haspopup]")).find((e) => text(e).includes(label)) as HTMLElement;
            act(() => trig.click());
        };
        const allText = () => text(document.body);
        // Only the first level is visible until its submenu is opened.
        expect(allText()).not.toContain("Export");
        openSubmenu("File");
        // A real nested submenu, not the first level's own list: a second, separate MenuPopover appears.
        expect(document.body.querySelectorAll(".fui-MenuPopover")).toHaveLength(2);
        expect(allText()).toContain("Export");
        // The second level stays a real nested submenu too, not flattened into the first.
        expect(allText()).not.toContain("As PDF");
        openSubmenu("Export");
        expect(document.body.querySelectorAll(".fui-MenuPopover")).toHaveLength(3);
        expect(allText()).toContain("As PDF");
        expect(allText()).toContain("As PNG");
        view.unmount();
    });

    it("disables the trigger when the control is disabled and tolerates an empty dataset", () => {
        const control = new Menu();
        const ctx = mockContext<never>({ Items: mockDataset([]), Label: "x" }, { disabled: true });
        control.init(ctx as never, jest.fn());
        const view = render(control.updateView(ctx as never));
        expect(trigger().disabled).toBe(true);
        expect(control.getOutputs().CheckedKeys).toBe("");
        view.unmount();
    });
});

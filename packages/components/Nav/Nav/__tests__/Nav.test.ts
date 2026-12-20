import { Nav } from "../index";
import { mockContext, mockDataset, render, act } from "../../../../core/testing";

const rows = [
    { id: "1", ItemKey: "home", ItemText: "Home", ItemIconName: "Home" },
    { id: "2", ItemKey: "h1", ItemText: "Inspections", ItemType: "header" },
    { id: "3", ItemKey: "plant", ItemText: "Plants", ItemType: "category", ItemIconName: "Building" },
    { id: "4", ItemKey: "p1", ItemText: "Plant A", ItemParentKey: "plant", ItemType: "subitem" },
    { id: "5", ItemKey: "p2", ItemText: "Plant B", ItemParentKey: "plant", ItemType: "subitem", ItemDisabled: true },
    { id: "6", ItemKey: "d1", ItemType: "divider" },
    { id: "7", ItemKey: "set", ItemText: "Settings", ItemIconName: "Not-An-Icon" },
];

function setup(params: Record<string, unknown> = {}, data = rows) {
    const control = new Nav();
    const notify = jest.fn();
    const ctx = mockContext<never>({ Items: mockDataset(data), ...params });
    control.init(ctx as never, notify);
    const view = render(control.updateView(ctx as never));
    const rerender = (extra: Record<string, unknown> = {}) => {
        const next = mockContext<never>({ Items: mockDataset(data), ...params, ...extra });
        view.rerender(control.updateView(next as never));
        return next;
    };
    return { control, notify, ctx, view, rerender };
}

const q = (sel: string) => Array.from(document.body.querySelectorAll<HTMLElement>(sel));
const byText = (t: string) => q("a, button").find((e) => e.textContent === t) as HTMLElement;

afterEach(() => {
    document.body.innerHTML = "";
});

describe("Nav", () => {
    it("renders items, section header, divider, category with sub-items and a hamburger in the drawer header", () => {
        const { view, control } = setup();
        expect(q(".fui-NavDrawerHeader .fui-Hamburger")).toHaveLength(1);
        expect(q(".fui-NavItem").map((e) => e.textContent)).toEqual(["Home", "Settings"]);
        expect(q(".fui-NavSectionHeader")[0].textContent).toBe("Inspections");
        expect(q(".fui-NavDivider")).toHaveLength(1);
        expect(q(".fui-NavCategoryItem")[0].textContent).toContain("Plants");
        expect(q(".fui-NavItem__icon svg")).toHaveLength(1);
        expect(control.getOutputs().IsOpen).toBe(true);
        view.unmount();
    });

    it("expands a category on click and raises OnSelect for a sub-item with outputs set before notify", () => {
        const { control, notify, view, rerender } = setup();
        act(() => byText("Plants").click());
        const ctx = rerender();
        const order: string[] = [];
        notify.mockImplementation(() => order.push("notify"));
        ctx.events.OnSelect.mockImplementation(() => order.push("event"));
        act(() => byText("Plant A").click());
        expect(control.getOutputs()).toMatchObject({ SelectedKey: "p1", EventName: "Select", EventKey: "p1", EventValue: "Plant A" });
        expect(order).toEqual(["notify", "event"]);
        view.unmount();
    });

    it("selects a top-level item and marks it selected after the host re-renders", () => {
        const { control, view, rerender } = setup();
        act(() => byText("Home").click());
        expect(control.getOutputs().SelectedKey).toBe("home");
        rerender();
        expect(byText("Home").getAttribute("aria-current")).toBe("page");
        view.unmount();
    });

    it("applies a bound SelectedKey from Power Fx only when it changes, expanding the parent category", () => {
        const { control, view, rerender } = setup({ SelectedKey: "p2" });
        expect(control.getOutputs().SelectedKey).toBe("p2");
        expect(byText("Plant B")).toBeDefined();
        act(() => byText("Settings").click());
        rerender({ SelectedKey: "p2" });
        expect(control.getOutputs().SelectedKey).toBe("set");
        rerender({ SelectedKey: "home" });
        expect(control.getOutputs().SelectedKey).toBe("home");
        view.unmount();
    });

    it("expands and collapses a category on click, raising OnCategoryToggle with ExpandedKeys set first", () => {
        const { control, notify, ctx, view, rerender } = setup();
        expect(byText("Plant A")).toBeUndefined();
        act(() => byText("Plants").click());
        expect(control.getOutputs()).toMatchObject({ ExpandedKeys: "plant", EventName: "CategoryToggle", EventKey: "plant", EventValue: "true" });
        expect(ctx.events.OnCategoryToggle).toHaveBeenCalledTimes(1);
        const next = rerender();
        expect(byText("Plant A")).toBeDefined();
        const order: string[] = [];
        notify.mockImplementation(() => order.push("notify"));
        next.events.OnCategoryToggle.mockImplementation(() => order.push("event"));
        act(() => byText("Plants").click());
        expect(control.getOutputs()).toMatchObject({ ExpandedKeys: "", EventKey: "plant", EventValue: "false" });
        expect(order).toEqual(["notify", "event"]);
        view.unmount();
    });

    it("sets the expanded categories via the SetExpanded InputEvent without raising OnCategoryToggle", () => {
        const { control, ctx, view, rerender } = setup();
        rerender({ InputEvent: "SetExpanded:plant" });
        expect(control.getOutputs().ExpandedKeys).toBe("plant");
        expect(ctx.events.OnCategoryToggle).not.toHaveBeenCalled();
        expect(byText("Plant A")).toBeDefined();
        view.unmount();
    });

    it("toggles via the hamburger (OnOpenChange) and keeps a hamburger visible when collapsed", () => {
        const { control, ctx, view, rerender } = setup();
        act(() => q(".fui-NavDrawerHeader .fui-Hamburger")[0].click());
        expect(control.getOutputs()).toMatchObject({ IsOpen: false, EventName: "OpenChange", EventValue: "false" });
        expect(ctx.events.OnOpenChange).toHaveBeenCalledTimes(1);
        rerender();
        const hamburgers = q(".fui-Hamburger");
        expect(hamburgers).toHaveLength(1);
        expect(hamburgers[0].closest(".fui-NavDrawer")).toBeNull();
        act(() => hamburgers[0].click());
        expect(control.getOutputs().IsOpen).toBe(true);
        view.unmount();
    });

    it("honours DefaultOpen=false and the Open/Close/Toggle InputEvent commands (with dedup)", () => {
        const { control, view, rerender } = setup({ DefaultOpen: false });
        expect(control.getOutputs().IsOpen).toBe(false);
        rerender({ InputEvent: "Open" });
        expect(control.getOutputs().IsOpen).toBe(true);
        rerender({ InputEvent: "Close" });
        expect(control.getOutputs().IsOpen).toBe(false);
        rerender({ InputEvent: "Toggle" });
        rerender({ InputEvent: "Toggle" });
        expect(control.getOutputs().IsOpen).toBe(true);
        view.unmount();
    });

    it("renders an empty dataset with only the hamburger", () => {
        const { view } = setup({}, []);
        expect(q(".fui-NavItem")).toHaveLength(0);
        expect(q(".fui-Hamburger")).toHaveLength(1);
        view.unmount();
    });
});

import { Tree } from "../index";
import { mockContext, mockDataset, render, act } from "../../../../core/testing";

const rows = [
    { id: "1", ItemKey: "plant", ItemText: "Plant", ItemIconName: "Building" },
    { id: "2", ItemKey: "line1", ItemText: "Line 1", ItemParentKey: "plant" },
    { id: "3", ItemKey: "pump", ItemText: "Pump", ItemParentKey: "line1" },
    { id: "4", ItemKey: "line2", ItemText: "Line 2", ItemParentKey: "plant", ItemDisabled: true },
    { id: "5", ItemKey: "orphan", ItemText: "Orphan", ItemParentKey: "missing" },
    { id: "6", ItemKey: "a", ItemText: "Cycle A", ItemParentKey: "b" },
    { id: "7", ItemKey: "b", ItemText: "Cycle B", ItemParentKey: "a" },
];

function setup(params: Record<string, unknown> = {}, data = rows) {
    const control = new Tree();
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

const items = () => Array.from(document.body.querySelectorAll<HTMLElement>("[role=treeitem]"));
const labels = () => items().map((e) => e.textContent);
const item = (t: string) => items().find((e) => e.textContent === t) as HTMLElement;

afterEach(() => {
    document.body.innerHTML = "";
});

describe("Tree", () => {
    it("renders only visible roots (orphans and cycles become roots) with levels from ItemParentKey", () => {
        const { view } = setup();
        expect(labels()).toEqual(["Plant", "Orphan", "Cycle A", "Cycle B"]);
        view.unmount();
    });

    it("expands via DefaultExpandAll and sets aria-level by depth", () => {
        const { view } = setup({ DefaultExpandAll: true });
        expect(labels()).toEqual(["Plant", "Line 1", "Pump", "Line 2", "Orphan", "Cycle A", "Cycle B"]);
        expect(item("Pump").getAttribute("aria-level")).toBe("3");
        view.unmount();
    });

    it("raises OnOpenChange on expand and collapse with ExpandedKeys updated", () => {
        const { control, ctx, view } = setup();
        act(() => item("Plant").click());
        expect(ctx.events.OnOpenChange).toHaveBeenCalledTimes(1);
        expect(control.getOutputs().ExpandedKeys).toBe("plant");
        expect(labels()).toContain("Line 1");
        act(() => item("Plant").click());
        expect(ctx.events.OnOpenChange).toHaveBeenCalledTimes(2);
        expect(control.getOutputs().ExpandedKeys).toBe("");
        view.unmount();
    });

    it("selects on click (OnSelect), highlights it, and ignores disabled items", () => {
        const { control, ctx, view } = setup({ DefaultExpandAll: true });
        act(() => item("Pump").click());
        expect(control.getOutputs()).toMatchObject({ SelectedKey: "pump", EventName: "Select", EventKey: "pump" });
        expect(ctx.events.OnSelect).toHaveBeenCalledTimes(1);
        expect(item("Pump").getAttribute("aria-selected")).toBe("true");
        act(() => item("Line 2").click());
        expect(control.getOutputs().SelectedKey).toBe("pump");
        view.unmount();
    });

    it("handles InputEvent ExpandAll/CollapseAll/Expand:/Collapse:/Select:", () => {
        const { control, ctx, view, rerender } = setup();
        rerender({ InputEvent: "ExpandAll" });
        expect(control.getOutputs().ExpandedKeys).toBe("plant,line1");
        rerender({ InputEvent: "Collapse:line1" });
        expect(control.getOutputs().ExpandedKeys).toBe("plant");
        rerender({ InputEvent: "CollapseAll" });
        expect(control.getOutputs().ExpandedKeys).toBe("");
        rerender({ InputEvent: "Expand:plant" });
        expect(control.getOutputs().ExpandedKeys).toBe("plant");
        rerender({ InputEvent: "Select:line1" });
        expect(control.getOutputs().SelectedKey).toBe("line1");
        expect(ctx.events.OnSelect).not.toHaveBeenCalled();
        view.unmount();
    });

    it("applies a bound SelectedKey only when it changes", () => {
        const { control, view, rerender } = setup({ SelectedKey: "plant" });
        expect(control.getOutputs().SelectedKey).toBe("plant");
        act(() => item("Orphan").click());
        rerender({ SelectedKey: "plant" });
        expect(control.getOutputs().SelectedKey).toBe("orphan");
        view.unmount();
    });

    it("gives the tree a caller-provided accessible name, defaulting to 'Tree'", () => {
        const { view, rerender } = setup();
        expect(document.querySelector("[role=tree]")!.getAttribute("aria-label")).toBe("Tree");
        rerender({ Label: "Document folders" });
        expect(document.querySelector("[role=tree]")!.getAttribute("aria-label")).toBe("Document folders");
        view.unmount();
    });

    it("ignores Enter/Space keyboard activation on a disabled item, same as a click", () => {
        const { control, ctx, view } = setup({ DefaultExpandAll: true });
        act(() => {
            item("Line 2").dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true, cancelable: true }));
        });
        expect(control.getOutputs().SelectedKey).toBe("");
        expect(ctx.events.OnSelect).not.toHaveBeenCalled();
        view.unmount();
    });

    it("renders no checkbox and leaves CheckedKeys empty when SelectionType is none", () => {
        const { control, view } = setup({ DefaultExpandAll: true });
        expect(item("Plant").querySelector("input[type='checkbox']")).toBeNull();
        expect(control.getOutputs().CheckedKeys).toBe("");
        view.unmount();
    });

    it("checks a leaf under SelectionType multiselect, raises OnCheckedChange, and updates CheckedKeys", () => {
        const { control, ctx, view } = setup({ DefaultExpandAll: true, SelectionType: "multiselect" });
        const checkbox = item("Pump").querySelector("input[type='checkbox']") as HTMLElement;
        expect(checkbox).not.toBeNull();
        act(() => checkbox.click());
        expect(ctx.events.OnCheckedChange).toHaveBeenCalledTimes(1);
        // Checking pump (line1's only child) also fully checks line1 - Fluent's own checkbox cascade,
        // not a mixed/partial state since every child under line1 ends up checked.
        expect(control.getOutputs()).toMatchObject({ CheckedKeys: "pump,line1", EventName: "Check", EventKey: "pump" });
        view.unmount();
    });

    it("renders a radio indicator under SelectionType single", () => {
        const { view } = setup({ DefaultExpandAll: true, SelectionType: "single" });
        expect(item("Plant").querySelector("input[type='radio']")).not.toBeNull();
        view.unmount();
    });
});

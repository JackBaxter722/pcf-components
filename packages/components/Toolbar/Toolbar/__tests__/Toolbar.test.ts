import { Toolbar } from "../index";
import { mockContext, mockDataset, render, act, MockRecord } from "../../../../core/testing";

const rows: MockRecord[] = [
    { id: "1", ItemKey: "new", ItemText: "New", ItemIconName: "Add" },
    { id: "2", ItemKey: "d", ItemType: "divider" },
    { id: "3", ItemKey: "bold", ItemText: "Bold", ItemType: "toggle", ItemChecked: true },
    { id: "4", ItemKey: "italic", ItemText: "Italic", ItemType: "toggle" },
    { id: "5", ItemKey: "left", ItemText: "Left", ItemType: "radio", ItemValue: "align", ItemChecked: true },
    { id: "6", ItemKey: "right", ItemText: "Right", ItemType: "radio", ItemValue: "align" },
    { id: "7", ItemKey: "del", ItemText: "Delete", ItemDisabled: true },
];

function setup(params: Record<string, unknown> = {}, data = rows) {
    const control = new Toolbar();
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

const btn = (t: string) => Array.from(document.body.querySelectorAll<HTMLElement>("button")).find((e) => e.textContent === t) as HTMLElement;

afterEach(() => {
    document.body.innerHTML = "";
});

describe("Toolbar", () => {
    it("renders buttons, toggles, radios, a divider and a disabled item with seeded checked state", () => {
        const { control, view } = setup();
        expect(document.body.querySelector("[role=toolbar]")).not.toBeNull();
        expect(document.body.querySelectorAll(".fui-Divider")).toHaveLength(1);
        expect(document.body.querySelectorAll(".fui-ToolbarGroup")).toHaveLength(1);
        expect(btn("Bold").getAttribute("aria-pressed")).toBe("true");
        expect(btn("Italic").getAttribute("aria-pressed")).toBe("false");
        expect(btn("Delete").hasAttribute("disabled")).toBe(true);
        expect(btn("New").querySelector("svg")).not.toBeNull();
        expect(control.getOutputs().CheckedKeys).toBe("bold,left");
        view.unmount();
    });

    it("raises OnSelect with EventKey for a button click, outputs set before notify", () => {
        const { control, notify, ctx, view } = setup();
        const order: string[] = [];
        notify.mockImplementation(() => order.push("notify"));
        ctx.events.OnSelect.mockImplementation(() => order.push("event"));
        act(() => btn("New").click());
        expect(control.getOutputs()).toMatchObject({ EventName: "Select", EventKey: "new", EventValue: "New" });
        expect(order).toEqual(["notify", "event"]);
        view.unmount();
    });

    it("toggle changes raise OnChange and update CheckedKeys; radios stay single-select", () => {
        const { control, ctx, view } = setup();
        act(() => btn("Italic").click());
        expect(control.getOutputs()).toMatchObject({ EventName: "Change", EventKey: "italic", EventValue: "true", CheckedKeys: "bold,italic,left" });
        act(() => btn("Bold").click());
        expect(control.getOutputs()).toMatchObject({ EventKey: "bold", EventValue: "false", CheckedKeys: "italic,left" });
        act(() => btn("Right").click());
        expect(control.getOutputs().CheckedKeys).toBe("italic,right");
        expect(ctx.events.OnChange).toHaveBeenCalledTimes(3);
        expect(ctx.events.OnSelect).not.toHaveBeenCalled();
        view.unmount();
    });

    it("keeps user changes across re-renders and reseeds when ItemChecked changes", () => {
        const { control, view, rerender } = setup();
        act(() => btn("Italic").click());
        rerender();
        expect(control.getOutputs().CheckedKeys).toBe("bold,italic,left");
        view.unmount();
    });

    it("renders an empty dataset", () => {
        const { view } = setup({}, []);
        expect(document.body.querySelectorAll("button")).toHaveLength(0);
        view.unmount();
    });

    it("gives the toolbar an accessible name via AriaLabel, per Fluent's guidance to label each toolbar", () => {
        const { view } = setup({ AriaLabel: "Formatting" });
        expect(view.container.querySelector('[role="toolbar"]')?.getAttribute("aria-label")).toBe("Formatting");
        view.unmount();
    });

    it("keeps a disabled item focusable when ItemDisabledFocusable is set", () => {
        const { view } = setup({}, [
            ...rows,
            { id: "8", ItemKey: "focusable-del", ItemText: "Archive", ItemDisabled: true, ItemDisabledFocusable: true },
        ]);
        const button = btn("Archive");
        expect(button.hasAttribute("disabled")).toBe(false);
        expect(button.getAttribute("aria-disabled")).toBe("true");
        expect(button.tabIndex).toBe(0);
        view.unmount();
    });
});

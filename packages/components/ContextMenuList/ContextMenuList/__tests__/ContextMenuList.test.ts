import { ContextMenuList } from "../index";
import { mockContext, mockDataset, render, act } from "../../../../core/testing";

const items = [
    { id: "1", ItemKey: "a", ItemText: "Alpha", ItemIconName: "Document" },
    { id: "2", ItemKey: "b", ItemText: "Bravo", ItemSecondaryText: "second row" },
    { id: "3", ItemKey: "c", ItemText: "Charlie", ItemDisabled: true },
];

const actions = [
    { id: "r1", ActionKey: "rename", ActionLabel: "Rename", ActionIconName: "Edit" },
    { id: "d1", ActionKey: "delete", ActionLabel: "Delete", ActionIconName: "Delete" },
];

function setup(params: Record<string, unknown> = {}) {
    const control = new ContextMenuList();
    const notify = jest.fn();
    const ctx = mockContext<never>({ Items: mockDataset(items), Actions: mockDataset(actions), ...params });
    control.init(ctx as never, notify);
    const view = render(control.updateView(ctx as never));
    return { control, notify, ctx, view };
}

const q = (sel: string) => Array.from(document.body.querySelectorAll<HTMLElement>(sel));
const byText = (t: string) => q("[role=button], [role=menuitem]").find((e) => e.textContent?.startsWith(t)) as HTMLElement;

afterEach(() => {
    document.body.innerHTML = "";
});

describe("ContextMenuList", () => {
    it("renders each item's text and secondary text", () => {
        setup();
        expect(byText("Alpha")).toBeTruthy();
        expect(q("[role=button]").map((e) => e.textContent)).toEqual(["Alpha", "Bravosecond row", "Charlie"]);
    });

    it("raises OnSelect and sets SelectedKey when a row is clicked", () => {
        const { control, notify } = setup();
        act(() => byText("Alpha").click());
        expect(notify).toHaveBeenCalled();
        expect(control.getOutputs().SelectedKey).toBe("a");
    });

    it("raises OnSelect via Enter and Space on a focused row", () => {
        const { control } = setup();
        act(() => {
            byText("Bravo").dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true }));
        });
        expect(control.getOutputs().SelectedKey).toBe("b");
        act(() => {
            byText("Alpha").dispatchEvent(new KeyboardEvent("keydown", { key: " ", bubbles: true }));
        });
        expect(control.getOutputs().SelectedKey).toBe("a");
    });

    it("does not select a disabled row", () => {
        const { control } = setup();
        act(() => byText("Charlie").click());
        expect(control.getOutputs().SelectedKey).toBe("");
    });

    it("opens the context menu on right-click and raises OnAction with ActionKey/ActionItemKey", () => {
        const { control, notify } = setup();
        const row = byText("Alpha");
        act(() => {
            row.dispatchEvent(new MouseEvent("contextmenu", { bubbles: true, cancelable: true }));
        });
        const rename = q("[role=menuitem]").find((e) => e.textContent === "Rename") as HTMLElement;
        expect(rename).toBeTruthy();
        act(() => rename.click());
        expect(notify).toHaveBeenCalled();
        expect(control.getOutputs().ActionKey).toBe("rename");
        expect(control.getOutputs().ActionItemKey).toBe("a");
    });

    it("applies a bound SelectedKey from the input", () => {
        const { control } = setup({ SelectedKey: "b" });
        expect(control.getOutputs().SelectedKey).toBe("b");
    });

    it("renders no rows for an empty Items dataset", () => {
        const control = new ContextMenuList();
        const notify = jest.fn();
        const ctx = mockContext<never>({ Items: mockDataset([]), Actions: mockDataset(actions) });
        control.init(ctx as never, notify);
        render(control.updateView(ctx as never));
        expect(q("[role=button]")).toHaveLength(0);
    });
});

import { DragReorderList } from "../index";
import { mockContext, mockDataset, render, act } from "../../../../core/testing";

const items = [
    { id: "1", ItemKey: "a", ItemText: "Alpha" },
    { id: "2", ItemKey: "b", ItemText: "Bravo" },
    { id: "3", ItemKey: "c", ItemText: "Charlie" },
    { id: "4", ItemKey: "d", ItemText: "Delta", ItemDisabled: true },
];

function setup(data = items) {
    const control = new DragReorderList();
    const notify = jest.fn();
    const ctx = mockContext<never>({ Items: mockDataset(data) });
    control.init(ctx as never, notify);
    const view = render(control.updateView(ctx as never));
    return { control, notify, ctx, view };
}

const q = (sel: string) => Array.from(document.body.querySelectorAll<HTMLElement>(sel));
const rowFor = (text: string) => q("[role=listitem]").find((e) => e.textContent?.includes(text)) as HTMLElement;
const gripFor = (text: string) => rowFor(text).querySelector("button") as HTMLElement;

afterEach(() => {
    document.body.innerHTML = "";
});

describe("DragReorderList", () => {
    it("renders rows in dataset order with a grip button per row", () => {
        setup();
        expect(q("[role=listitem]")).toHaveLength(4);
        expect(gripFor("Alpha")).toBeTruthy();
    });

    it("moves a row up with Alt+ArrowUp and raises OnReorder/OrderedKeys", () => {
        const { control, notify } = setup();
        act(() => {
            rowFor("Charlie").dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowUp", altKey: true, bubbles: true }));
        });
        expect(notify).toHaveBeenCalled();
        expect(control.getOutputs().OrderedKeys).toBe("a,c,b,d");
    });

    it("moves a row down with Alt+ArrowDown", () => {
        const { control } = setup();
        act(() => {
            rowFor("Alpha").dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowDown", altKey: true, bubbles: true }));
        });
        expect(control.getOutputs().OrderedKeys).toBe("b,a,c,d");
    });

    it("does nothing at the top boundary (Alt+ArrowUp on the first row)", () => {
        const { control, notify } = setup();
        act(() => {
            rowFor("Alpha").dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowUp", altKey: true, bubbles: true }));
        });
        expect(notify).not.toHaveBeenCalled();
        expect(control.getOutputs().OrderedKeys).toBe("a,b,c,d");
    });

    it("ignores Alt+ArrowUp/Down without the Alt key", () => {
        const { control, notify } = setup();
        act(() => {
            rowFor("Charlie").dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowUp", bubbles: true }));
        });
        expect(notify).not.toHaveBeenCalled();
        expect(control.getOutputs().OrderedKeys).toBe("a,b,c,d");
    });

    it("does not move a disabled row via keyboard", () => {
        const { control, notify } = setup();
        act(() => {
            rowFor("Delta").dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowUp", altKey: true, bubbles: true }));
        });
        expect(notify).not.toHaveBeenCalled();
        expect(control.getOutputs().OrderedKeys).toBe("a,b,c,d");
    });

    it("reorders by dragging the grip with mouse events, tracked via document mousemove/mouseup", () => {
        const { control, notify } = setup();
        const rect = (top: number) => ({ top, height: 20, bottom: top + 20, left: 0, right: 100, width: 100 }) as DOMRect;
        jest.spyOn(rowFor("Bravo"), "getBoundingClientRect").mockReturnValue(rect(20));
        jest.spyOn(rowFor("Charlie"), "getBoundingClientRect").mockReturnValue(rect(40));
        jest.spyOn(rowFor("Delta"), "getBoundingClientRect").mockReturnValue(rect(60));

        act(() => {
            gripFor("Alpha").dispatchEvent(new MouseEvent("mousedown", { bubbles: true }));
        });
        act(() => {
            // Between Bravo's midpoint (30) and Charlie's (50): Alpha should land between them.
            document.dispatchEvent(new MouseEvent("mousemove", { clientY: 35 }));
        });
        act(() => {
            document.dispatchEvent(new MouseEvent("mouseup"));
        });

        expect(notify).toHaveBeenCalled();
        expect(control.getOutputs().OrderedKeys).toBe("b,a,c,d");
    });

    it("renders no rows for an empty Items dataset", () => {
        const control = new DragReorderList();
        const notify = jest.fn();
        const ctx = mockContext<never>({ Items: mockDataset([]) });
        control.init(ctx as never, notify);
        render(control.updateView(ctx as never));
        expect(q("[role=listitem]")).toHaveLength(0);
    });
});

import { MessageBar } from "../index";
import { mockContext, mockDataset, render, act } from "../../../../core/testing";

const rows = [
    { id: "1", ItemKey: "m1", ItemText: "Pump tripped", ItemTitle: "Alarm", ItemType: "error", ItemDismissible: true, ItemActionLabel: "Open", ItemHref: "asset/p101" },
    { id: "2", ItemKey: "m2", ItemText: "Inspection saved", ItemType: "success" },
    { id: "3", ItemKey: "m3", ItemText: "Odd type", ItemType: "bogus", ItemDismissible: true },
];

beforeAll(() => {
    // jsdom has no ResizeObserver; MessageBar's reflow hook needs one.
    (window as unknown as { ResizeObserver: unknown }).ResizeObserver = class {
        observe(): void {}
        unobserve(): void {}
        disconnect(): void {}
    };
});

function setup(params: Record<string, unknown> = {}) {
    const control = new MessageBar();
    const notify = jest.fn();
    const ctx = mockContext<never>({ Messages: mockDataset(rows), ...params });
    control.init(ctx as never, notify);
    const view = render(control.updateView(ctx as never));
    return { control, notify, ctx, view };
}

describe("MessageBar", () => {
    it("fills the allocated width and reports AutoWidth/AutoHeight outputs", () => {
        const { control, view } = setup();
        expect((view.container.firstElementChild as HTMLElement).style.width).toBe("100%");
        expect(control.getOutputs()).toEqual(expect.objectContaining({ AutoWidth: expect.any(Number), AutoHeight: expect.any(Number) }));
        view.unmount();
    });
    it("renders one stacked message per row with title and body", () => {
        const { view } = setup();
        const bars = view.container.querySelectorAll("[role='group']");
        expect(bars).toHaveLength(3);
        expect(bars[0].textContent).toContain("Alarm");
        expect(bars[0].textContent).toContain("Pump tripped");
        view.unmount();
    });

    it("only shows dismiss buttons on dismissible rows", () => {
        const { view } = setup();
        expect(view.container.querySelectorAll("button[aria-label='Dismiss']")).toHaveLength(2);
        view.unmount();
    });

    it("dismiss records the key, sets outputs before notify, raises OnDismiss and hides the row", () => {
        const { control, notify, ctx, view } = setup();
        const order: string[] = [];
        notify.mockImplementation(() => order.push("notify"));
        ctx.events.OnDismiss.mockImplementation(() => order.push("event"));
        act(() => {
            (view.container.querySelector("button[aria-label='Dismiss']") as HTMLButtonElement).click();
        });
        expect(control.getOutputs()).toMatchObject({ DismissedKeys: "m1", EventName: "Dismiss", EventKey: "m1" });
        expect(order).toEqual(["notify", "event"]);
        act(() => {
            (view.container.querySelector("button[aria-label='Dismiss']") as HTMLButtonElement).click();
        });
        expect(control.getOutputs().DismissedKeys).toBe("m1,m3");
        view.unmount();
    });

    it("action button raises the common OnSelect with the href as value", () => {
        const { control, ctx, view } = setup();
        const open = Array.from(view.container.querySelectorAll("button")).find((b) => b.textContent === "Open") as HTMLButtonElement;
        act(() => {
            open.click();
        });
        expect(control.getOutputs()).toMatchObject({ EventName: "Select", EventKey: "m1", EventValue: "asset/p101" });
        expect(ctx.events.OnSelect).toHaveBeenCalledTimes(1);
        view.unmount();
    });

    it("ResetDismissed clears the list once; empty dataset renders nothing", () => {
        const { control, view } = setup();
        act(() => {
            (view.container.querySelector("button[aria-label='Dismiss']") as HTMLButtonElement).click();
        });
        const ctx2 = mockContext<never>({ Messages: mockDataset([]), InputEvent: "ResetDismissed" });
        act(() => {
            control.updateView(ctx2 as never);
        });
        expect(control.getOutputs().DismissedKeys).toBe("");
        view.unmount();
        const empty = setup({ Messages: mockDataset([]) });
        expect(empty.view.container.querySelectorAll("[role='group']")).toHaveLength(0);
        empty.view.unmount();
    });
});

describe("MessageBar sizing", () => {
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

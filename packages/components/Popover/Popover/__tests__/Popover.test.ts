import { Popover } from "../index";
import { mockContext, mockDataset, render, act } from "../../../../core/testing";

const rows = [
    { id: "1", ItemKey: "ack", ItemText: "Acknowledge" },
    { id: "2", ItemKey: "esc", ItemText: "Escalate", ItemDisabled: true },
];

function setup(params: Record<string, unknown> = {}) {
    const control = new Popover();
    const notify = jest.fn();
    const base = { TriggerLabel: "Details", Title: "Pump P-101", Body: "Vibration high", Items: mockDataset(rows) };
    const ctx = mockContext<never>({ ...base, ...params });
    control.init(ctx as never, notify);
    const view = render(control.updateView(ctx as never));
    const send = (cmd: string) => {
        const next = mockContext<never>({ ...base, ...params, InputEvent: cmd });
        next.events = ctx.events;
        act(() => {
            control.updateView(next as never);
        });
    };
    return { control, notify, ctx, view, send };
}

const surface = () => document.body.querySelector(".fui-PopoverSurface");

describe("Popover", () => {
    it("renders the trigger and keeps the surface closed by default", () => {
        const { view, control } = setup();
        expect(view.container.querySelector("button")?.textContent).toBe("Details");
        expect(surface()).toBeNull();
        expect(control.getOutputs().IsOpen).toBe(false);
        view.unmount();
    });

    it("shows title, body and items in the portal when Open is true", () => {
        const { view, control } = setup({ Open: true });
        expect(control.getOutputs().IsOpen).toBe(true);
        expect(surface()?.textContent).toContain("Pump P-101");
        expect(surface()?.textContent).toContain("Vibration high");
        expect(surface()?.querySelectorAll("button")).toHaveLength(2);
        view.unmount();
    });

    it("trigger click opens it: IsOpen/outputs set before notify, then OnOpenChange", () => {
        const { view, control, notify, ctx } = setup();
        const order: string[] = [];
        notify.mockImplementation(() => order.push("notify"));
        ctx.events.OnOpenChange.mockImplementation(() => order.push("event"));
        act(() => {
            (view.container.querySelector("button") as HTMLButtonElement).click();
        });
        expect(control.getOutputs()).toMatchObject({ IsOpen: true, EventName: "OpenChange", EventValue: "true" });
        expect(order).toEqual(["notify", "event"]);
        view.unmount();
    });

    it("choosing an item closes the popover and raises the common OnSelect", () => {
        const { view, control, ctx } = setup({ Open: true });
        act(() => {
            (Array.from(surface()?.querySelectorAll("button") ?? []).find((b) => b.textContent === "Acknowledge") as HTMLButtonElement).click();
        });
        expect(control.getOutputs()).toMatchObject({ IsOpen: false, EventName: "Select", EventKey: "ack", EventValue: "Acknowledge" });
        expect(ctx.events.OnSelect).toHaveBeenCalledTimes(1);
        view.unmount();
    });

    it("does not select a disabled item", () => {
        const { view, ctx } = setup({ Open: true });
        const esc = Array.from(surface()?.querySelectorAll("button") ?? []).find((b) => b.textContent === "Escalate") as HTMLButtonElement;
        expect(esc.disabled).toBe(true);
        act(() => {
            esc.click();
        });
        expect(ctx.events.OnSelect).not.toHaveBeenCalled();
        view.unmount();
    });

    it("Open/Toggle/Close InputEvents change IsOpen once without OnOpenChange", () => {
        const { view, control, notify, ctx, send } = setup();
        send("Open");
        expect(control.getOutputs().IsOpen).toBe(true);
        send("Open");
        expect(notify).toHaveBeenCalledTimes(1);
        send("Toggle");
        expect(control.getOutputs().IsOpen).toBe(false);
        send("Close");
        expect(ctx.events.OnOpenChange).not.toHaveBeenCalled();
        view.unmount();
    });

    it("disables the trigger when the control is disabled and tolerates no items", () => {
        const control = new Popover();
        const ctx = mockContext<never>({ TriggerLabel: "x", Items: mockDataset([]) }, { disabled: true });
        control.init(ctx as never, jest.fn());
        const view = render(control.updateView(ctx as never));
        expect((view.container.querySelector("button") as HTMLButtonElement).disabled).toBe(true);
        view.unmount();
    });

    it("gives the surface tabIndex=-1 and an accessible name when it has no interactive items, per Fluent's guidance", () => {
        const { view } = setup({ Open: true, Items: mockDataset([]) });
        expect(surface()?.getAttribute("tabindex")).toBe("-1");
        expect(surface()?.getAttribute("aria-label")).toBe("Pump P-101");
        view.unmount();
    });

    it("does not set tabIndex/aria-label on the surface when it has interactive items", () => {
        const { view } = setup({ Open: true });
        expect(surface()?.hasAttribute("tabindex")).toBe(false);
        expect(surface()?.hasAttribute("aria-label")).toBe(false);
        view.unmount();
    });
});

describe("Popover sizing", () => {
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

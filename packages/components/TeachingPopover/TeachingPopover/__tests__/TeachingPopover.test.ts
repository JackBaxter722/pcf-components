import { TeachingPopover } from "../index";
import { mockContext, mockDataset, render, act } from "../../../../core/testing";

const steps = [
    { id: "1", ItemKey: "s1", ItemTitle: "Scan", ItemText: "Scan the asset tag" },
    { id: "2", ItemKey: "s2", ItemTitle: "Inspect", ItemText: "Record readings" },
    { id: "3", ItemKey: "s3", ItemText: "Submit" },
];

function setup(params: Record<string, unknown> = {}) {
    const control = new TeachingPopover();
    const notify = jest.fn();
    const base = {
        TriggerLabel: "Tips", HeaderText: "Tips", Title: "Welcome", Body: "Start here",
        PrimaryLabel: "Learn more", SecondaryLabel: "Got it", Steps: mockDataset([]),
    };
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
const button = (label: string) =>
    Array.from(surface()?.querySelectorAll("button") ?? []).find((b) => b.textContent === label) as HTMLButtonElement;

describe("TeachingPopover", () => {
    it("is closed by default and renders the single-step content when open", () => {
        const closed = setup();
        expect(surface()).toBeNull();
        closed.view.unmount();
        const { view, control } = setup({ Open: true });
        expect(control.getOutputs()).toMatchObject({ IsOpen: true, CurrentStep: "" });
        expect(surface()?.textContent).toContain("Welcome");
        expect(surface()?.textContent).toContain("Start here");
        expect(button("Learn more")).toBeDefined();
        expect(button("Got it")).toBeDefined();
        view.unmount();
    });

    it("primary button closes, sets outputs before notify and raises OnPrimary", () => {
        const { view, control, notify, ctx } = setup({ Open: true });
        const order: string[] = [];
        notify.mockImplementation(() => order.push("notify"));
        ctx.events.OnPrimary.mockImplementation(() => order.push("event"));
        act(() => {
            button("Learn more").click();
        });
        expect(control.getOutputs()).toMatchObject({ IsOpen: false, EventName: "Primary", EventKey: "primary" });
        expect(order).toEqual(["notify", "event"]);
        view.unmount();
    });

    it("secondary button raises OnSecondary", () => {
        const { view, ctx } = setup({ Open: true });
        act(() => {
            button("Got it").click();
        });
        expect(ctx.events.OnSecondary).toHaveBeenCalledTimes(1);
        view.unmount();
    });

    it("trigger click raises OnOpenChange with IsOpen already set", () => {
        const { view, control, ctx } = setup();
        act(() => {
            (view.container.querySelector("button") as HTMLButtonElement).click();
        });
        expect(control.getOutputs()).toMatchObject({ IsOpen: true, EventName: "OpenChange", EventValue: "true" });
        expect(ctx.events.OnOpenChange).toHaveBeenCalledTimes(1);
        view.unmount();
    });

    it("carousel mode shows the first step, advances, and reports CurrentStep", () => {
        const { view, control, ctx } = setup({ Open: true, Steps: mockDataset(steps) });
        expect(control.getOutputs().CurrentStep).toBe("s1");
        expect(surface()?.textContent).toContain("Scan the asset tag");
        act(() => {
            button("Next").click();
        });
        expect(control.getOutputs()).toMatchObject({ CurrentStep: "s2", EventName: "StepChange", EventKey: "s2" });
        expect(ctx.events.OnStepChange).toHaveBeenCalledTimes(1);
        view.unmount();
    });

    it("finishing the carousel closes the popover via OnOpenChange and reopening restarts at step 1", () => {
        const { view, control, ctx, send } = setup({ Open: true, Steps: mockDataset(steps) });
        act(() => {
            button("Next").click();
        });
        act(() => {
            button("Next").click();
        });
        expect(control.getOutputs().CurrentStep).toBe("s3");
        act(() => {
            button("Finish").click();
        });
        expect(control.getOutputs().IsOpen).toBe(false);
        expect(ctx.events.OnOpenChange).toHaveBeenCalled();
        send("Open");
        expect(control.getOutputs()).toMatchObject({ IsOpen: true, CurrentStep: "s1" });
        view.unmount();
    });

    it("Open/Toggle/Close InputEvents change IsOpen once without OnOpenChange", () => {
        const { view, control, notify, ctx, send } = setup();
        send("Open");
        send("Open");
        expect(notify).toHaveBeenCalledTimes(1);
        send("Toggle");
        expect(control.getOutputs().IsOpen).toBe(false);
        send("Close");
        expect(ctx.events.OnOpenChange).not.toHaveBeenCalled();
        view.unmount();
    });

    it("omits the footer when no primary label is set", () => {
        const { view } = setup({ Open: true, PrimaryLabel: "", SecondaryLabel: "" });
        expect(button("Got it")).toBeUndefined();
        view.unmount();
    });
});

describe("TeachingPopover sizing", () => {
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

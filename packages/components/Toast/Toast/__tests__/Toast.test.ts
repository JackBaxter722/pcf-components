import { Toast } from "../index";
import { parseShow, splitFields } from "../parseShow";
import { mockContext, render, act } from "../../../../core/testing";

function setup(params: Record<string, unknown> = {}) {
    const control = new Toast();
    const notify = jest.fn();
    const ctx = mockContext<never>({ ...params });
    control.init(ctx as never, notify);
    const view = render(control.updateView(ctx as never));
    const send = (cmd: string) => {
        const next = mockContext<never>({ ...params, InputEvent: cmd });
        // keep event mocks shared so assertions see the calls
        next.events = ctx.events;
        act(() => {
            control.updateView(next as never);
        });
    };
    return { control, notify, ctx, view, send };
}

const text = () => document.body.textContent ?? "";

describe("parseShow", () => {
    it("splits fields and honours \\| and \\\\ escapes", () => {
        expect(splitFields("a\\|b|c\\\\|d\\x")).toEqual(["a|b", "c\\", "d\\x"]);
        expect(parseShow("Warning|Pump|Temp > 80 \\| trip|5000|id-1")).toEqual({
            intent: "warning", title: "Pump", body: "Temp > 80 | trip", timeout: 5000, toastId: "id-1",
        });
    });

    it("ignores empty toasts and tolerates missing or invalid optional fields", () => {
        expect(parseShow("info||")).toBeUndefined();
        expect(parseShow("info|T|B|abc")).toMatchObject({ timeout: undefined, toastId: undefined });
    });
});

describe("Toast", () => {
    it("shows a toast in the portal, sets outputs and counts it", () => {
        const { control, notify, send, view } = setup();
        send("Show:success|Saved|Inspection stored|-1");
        expect(text()).toContain("Saved");
        expect(text()).toContain("Inspection stored");
        expect(text()).toContain("Dismiss");
        expect(control.getOutputs()).toMatchObject({ LastToastId: expect.stringMatching(/^t\d+-1$/), ToastCount: 1 });
        expect(notify).toHaveBeenCalled();
        view.unmount();
    });

    it("dismisses by id: event fires once with outputs set first", () => {
        const { control, notify, ctx, send, view } = setup();
        send("Show:info|One|first|-1|my-id");
        const order: string[] = [];
        notify.mockImplementation(() => order.push("notify"));
        ctx.events.OnDismiss.mockImplementation(() => order.push("event"));
        send("Dismiss:my-id");
        expect(control.getOutputs()).toMatchObject({ ToastCount: 0, EventName: "Dismiss", EventKey: "my-id" });
        expect(ctx.events.OnDismiss).toHaveBeenCalledTimes(1);
        expect(order.slice(0, 2)).toEqual(["notify", "event"]);
        view.unmount();
    });

    it("DismissAll clears every toast and ignores repeated identical commands", () => {
        const { control, ctx, send, view } = setup();
        send("Show:info|A|a|-1|x1");
        send("Show:error|B|b|-1|x2");
        send("Show:error|B|b|-1|x2");
        expect(control.getOutputs().ToastCount).toBe(2);
        send("DismissAll");
        expect(control.getOutputs().ToastCount).toBe(0);
        expect(ctx.events.OnDismiss).toHaveBeenCalledTimes(2);
        view.unmount();
    });

    it("renders inside the control when Inline is set and omits the dismiss link when disabled", () => {
        const { send, view } = setup({ Inline: true, ShowDismiss: false });
        send("Show:info|Inline|here|-1");
        expect(view.container.textContent).toContain("Inline");
        expect(view.container.textContent).not.toContain("Dismiss");
        view.unmount();
    });

    it("applies the inverted background appearance to shown toasts", () => {
        const { send, view } = setup({ Inline: true, Appearance: "inverted" });
        send("Show:info|Dark|here|-1");
        const toast = view.container.querySelector(".fui-Toast");
        expect(toast).not.toBeNull();
        expect(toast?.className).toMatch(/f1w7i9ko/);
        view.unmount();
    });

    it("applies no background-appearance class by default", () => {
        const { send, view } = setup({ Inline: true });
        send("Show:info|Default|here|-1");
        const toast = view.container.querySelector(".fui-Toast");
        expect(toast?.className).not.toMatch(/f1w7i9ko/);
        view.unmount();
    });

    it("Pause/Play dispatch the real pauseToast/playToast document events for the given toast id", () => {
        const { send, view } = setup();
        send("Show:info|One|first|-1|my-id");
        const paused: string[] = [];
        const played: string[] = [];
        const onPause = (e: Event) => paused.push((e as CustomEvent<{ toastId: string }>).detail.toastId);
        const onPlay = (e: Event) => played.push((e as CustomEvent<{ toastId: string }>).detail.toastId);
        document.addEventListener("fui-toast-pause", onPause);
        document.addEventListener("fui-toast-play", onPlay);
        try {
            send("Pause:my-id");
            expect(paused).toEqual(["my-id"]);
            send("Play:my-id");
            expect(played).toEqual(["my-id"]);
        } finally {
            document.removeEventListener("fui-toast-pause", onPause);
            document.removeEventListener("fui-toast-play", onPlay);
        }
        view.unmount();
    });

    it("ignores Pause/Play with an empty toast id", () => {
        const { send, view } = setup();
        const onPause = jest.fn();
        document.addEventListener("fui-toast-pause", onPause);
        try {
            send("Pause:");
            expect(onPause).not.toHaveBeenCalled();
        } finally {
            document.removeEventListener("fui-toast-pause", onPause);
        }
        view.unmount();
    });
});

describe("Toast sizing", () => {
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

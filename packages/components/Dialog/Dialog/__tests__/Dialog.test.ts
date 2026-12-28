import { Dialog } from "../index";
import { mockContext, render, act } from "../../../../core/testing";

function setup(params: Record<string, unknown> = {}) {
    const control = new Dialog();
    const notify = jest.fn();
    const ctx = mockContext<never>({ Title: "Delete asset?", Body: "This cannot be undone.", ...params });
    control.init(ctx as never, notify);
    const view = render(control.updateView(ctx as never));
    const send = (cmd: string) => {
        const next = mockContext<never>({ Title: "Delete asset?", Body: "This cannot be undone.", ...params, InputEvent: cmd });
        next.events = ctx.events;
        act(() => {
            control.updateView(next as never);
        });
    };
    return { control, notify, ctx, view, send };
}

const text = () => document.body.textContent ?? "";

describe("Dialog", () => {
    it("renders nothing visible when closed, then title/body/actions in the portal when Open is true", () => {
        const closed = setup();
        expect(text()).not.toContain("Delete asset?");
        closed.view.unmount();

        const { view, control } = setup({ Open: true });
        expect(text()).toContain("Delete asset?");
        expect(text()).toContain("This cannot be undone.");
        expect(text()).toContain("OK");
        expect(text()).toContain("Cancel");
        expect(control.getOutputs().IsOpen).toBe(true);
        view.unmount();
    });

    it("confirm sets outputs before notify, closes the dialog and raises OnConfirm", () => {
        const { control, notify, ctx, view } = setup({ Open: true, ConfirmLabel: "Delete" });
        const order: string[] = [];
        notify.mockImplementation(() => order.push("notify"));
        ctx.events.OnConfirm.mockImplementation(() => order.push("event"));
        act(() => {
            Array.from(document.querySelectorAll("button")).find((b) => b.textContent === "Delete")!.click();
        });
        expect(control.getOutputs()).toMatchObject({ IsOpen: false, EventName: "Confirm", EventKey: "confirm" });
        expect(order).toEqual(["notify", "event"]);
        view.unmount();
    });

    it("cancel closes the dialog and raises OnCancel", () => {
        const { control, ctx, view } = setup({ Open: true });
        act(() => {
            Array.from(document.querySelectorAll("button")).find((b) => b.textContent === "Cancel")!.click();
        });
        expect(control.getOutputs()).toMatchObject({ IsOpen: false, EventName: "Cancel", EventKey: "cancel" });
        expect(ctx.events.OnCancel).toHaveBeenCalledTimes(1);
        view.unmount();
    });

    it("hides the cancel action when ShowCancel is false", () => {
        const { view } = setup({ Open: true, ShowCancel: false });
        expect(text()).not.toContain("Cancel");
        view.unmount();
    });

    it("falls back to an aria-label derived from Body when Title is blank, instead of an empty DialogTitle", () => {
        const { view } = setup({ Open: true, Title: "" });
        const surface = document.querySelector(".fui-DialogSurface");
        expect(surface?.getAttribute("aria-label")).toBe("This cannot be undone.");
        expect(document.querySelector("h2")).toBeNull();
        view.unmount();
    });

    it("runs Open/Toggle/Close InputEvents once each", () => {
        const { control, send, view } = setup();
        send("Open");
        expect(control.getOutputs().IsOpen).toBe(true);
        send("Toggle");
        expect(control.getOutputs().IsOpen).toBe(false);
        send("Open");
        send("Close");
        expect(control.getOutputs().IsOpen).toBe(false);
        view.unmount();
    });

    it("does not reopen on an unchanged Open input after a user cancel", () => {
        const { control, ctx, view } = setup({ Open: true });
        act(() => {
            Array.from(document.querySelectorAll("button")).find((b) => b.textContent === "Cancel")!.click();
        });
        control.updateView(ctx as never);
        expect(control.getOutputs().IsOpen).toBe(false);
        view.unmount();
    });

    it("gives DialogActions a different class when FluidActions is true", () => {
        const plain = setup({ Open: true });
        const plainClass = document.querySelector(".fui-DialogActions")!.className;
        plain.view.unmount();

        const fluid = setup({ Open: true, FluidActions: true });
        const fluidClass = document.querySelector(".fui-DialogActions")!.className;
        expect(fluidClass).not.toBe(plainClass);
        fluid.view.unmount();
    });
});

import * as React from "react";
import { RadioGroup } from "../index";
import { mockContext, mockDataset, render, act } from "../../../../core/testing";

const OPTIONS = [
    { id: "1", ItemKey: "open", ItemText: "Open" },
    { id: "2", ItemKey: "defect", ItemText: "Defect" },
    { id: "3", ItemKey: "closed", ItemText: "Closed", ItemDisabled: true },
];

function setup(params: Record<string, unknown> = {}, rows = OPTIONS) {
    const control = new RadioGroup();
    const notify = jest.fn();
    const make = (extra: Record<string, unknown>) => mockContext<never>({ Options: mockDataset(rows), Label: "Status", ...params, ...extra });
    let ctx = make({});
    control.init(ctx as never, notify);
    let first: React.ReactElement | undefined;
    act(() => {
        first = control.updateView(ctx as never);
    });
    const view = render(first!);
    const update = (extra: Record<string, unknown>) => {
        const next = make(extra);
        Object.defineProperty(next, "events", { value: ctx.events });
        ctx = next;
        let element: React.ReactElement | undefined;
        act(() => {
            element = control.updateView(ctx as never);
        });
        view.rerender(element!);
    };
    return { control, notify, ctx, view, update };
}

describe("RadioGroup", () => {
    it("renders the field label and one radio per option, disabling the one marked ItemDisabled", () => {
        const { view } = setup();
        expect(view.container.textContent).toContain("Status");
        const radios = view.container.querySelectorAll("input[type='radio']");
        expect(radios).toHaveLength(3);
        expect((radios[2] as HTMLInputElement).disabled).toBe(true);
        view.unmount();
    });

    it("seeds the initial selection from DefaultSelectedKey", () => {
        const { control, view } = setup({ DefaultSelectedKey: "defect" });
        expect(control.getOutputs()).toMatchObject({ SelectedKey: "defect", SelectedText: "Defect" });
        view.unmount();
    });

    it("clicking an option sets outputs before notify and raises OnChange", () => {
        const { control, notify, ctx, view } = setup();
        const order: string[] = [];
        notify.mockImplementation(() => order.push("notify"));
        ctx.events.OnChange.mockImplementation(() => order.push("event"));
        const radios = Array.from(view.container.querySelectorAll("input[type='radio']")) as HTMLInputElement[];
        act(() => {
            radios[0].click();
        });
        expect(control.getOutputs()).toMatchObject({ SelectedKey: "open", SelectedText: "Open", EventName: "Select" });
        expect(order).toEqual(["notify", "event"]);
        view.unmount();
    });

    it("does not re-raise OnChange when the same option is clicked again", () => {
        const { control, ctx, view } = setup({ DefaultSelectedKey: "open" });
        const radios = Array.from(view.container.querySelectorAll("input[type='radio']")) as HTMLInputElement[];
        act(() => {
            radios[0].click();
        });
        expect(ctx.events.OnChange).not.toHaveBeenCalled();
        view.unmount();
    });

    it("does not overwrite a user pick when DefaultSelectedKey is re-sent unchanged", () => {
        const { control, view, update } = setup({ DefaultSelectedKey: "open" });
        const radios = Array.from(view.container.querySelectorAll("input[type='radio']")) as HTMLInputElement[];
        act(() => {
            radios[1].click();
        });
        update({ DefaultSelectedKey: "open" });
        expect(control.getOutputs().SelectedKey).toBe("defect");
        view.unmount();
    });

    it("disables every radio when the control is disabled", () => {
        const control = new RadioGroup();
        const notify = jest.fn();
        const ctx = mockContext<never>({ Options: mockDataset(OPTIONS) }, { disabled: true });
        control.init(ctx as never, notify);
        const view = render(control.updateView(ctx as never));
        const radios = Array.from(view.container.querySelectorAll("input[type='radio']")) as HTMLInputElement[];
        expect(radios.every((r) => r.disabled)).toBe(true);
        view.unmount();
    });
});

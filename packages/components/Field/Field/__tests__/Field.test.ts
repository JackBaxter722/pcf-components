import * as React from "react";
import { Field } from "../index";
import { mockContext, mockDataset, render, act } from "../../../../core/testing";

const OPTIONS = [
    { id: "1", ItemKey: "open", ItemText: "Open" },
    { id: "2", ItemKey: "defect", ItemText: "Defect" },
    { id: "3", ItemKey: "closed", ItemText: "Closed", ItemDisabled: true },
];

function setup(params: Record<string, unknown> = {}, opts?: { disabled?: boolean }, rows = OPTIONS) {
    const control = new Field();
    const notify = jest.fn();
    const make = (extra: Record<string, unknown>) => mockContext<never>({ Options: mockDataset(rows), ...params, ...extra }, opts);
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

describe("Field", () => {
    it("renders the value and reports size outputs", () => {
        const control = new Field();
        const ctx = mockContext<never>({ Value: "abc", Options: mockDataset([]) });
        control.init(ctx as never, jest.fn());
        const view = render(control.updateView(ctx as never));
        expect((view.container.querySelector("input") as HTMLInputElement).value).toBe("abc");
        expect(control.getOutputs()).toMatchObject({ Value: "abc", AutoWidth: expect.any(Number) as number });
        view.unmount();
    });

    it("applies Appearance and Type to the native input", () => {
        const control = new Field();
        const ctx = mockContext<never>({ Value: "", Appearance: "filled-darker", Type: "password", Options: mockDataset([]) });
        control.init(ctx as never, jest.fn());
        const view = render(control.updateView(ctx as never));
        const input = view.container.querySelector("input") as HTMLInputElement;
        expect(input.type).toBe("password");
        view.unmount();
    });

    it("renders a plain label when Info is empty", () => {
        const control = new Field();
        const ctx = mockContext<never>({ Value: "", Label: "Email", Options: mockDataset([]) });
        control.init(ctx as never, jest.fn());
        const view = render(control.updateView(ctx as never));
        expect(view.container.querySelector("label")?.textContent).toBe("Email");
        expect(view.container.querySelector("button")).toBeNull();
        view.unmount();
    });

    it("applies Size to the Field wrapper's own label, not just the inner control", () => {
        const small = mockContext<never>({ Value: "", Label: "Email", Size: "small", Options: mockDataset([]) });
        const smallControl = new Field();
        smallControl.init(small as never, jest.fn());
        const smallRender = render(smallControl.updateView(small as never));
        const large = mockContext<never>({ Value: "", Label: "Email", Size: "large", Options: mockDataset([]) });
        const largeControl = new Field();
        largeControl.init(large as never, jest.fn());
        const largeRender = render(largeControl.updateView(large as never));
        expect(smallRender.container.querySelector("label")!.className).not.toBe(largeRender.container.querySelector("label")!.className);
        smallRender.unmount();
        largeRender.unmount();
    });

    it("swaps in an InfoLabel info button next to the label when Info is set, keeping the label text", () => {
        const control = new Field();
        const ctx = mockContext<never>({ Value: "", Label: "Email", Info: "We use this to send receipts", Options: mockDataset([]) });
        control.init(ctx as never, jest.fn());
        const view = render(control.updateView(ctx as never));
        expect(view.container.textContent).toContain("Email");
        expect(view.container.querySelector("button")).not.toBeNull();
        view.unmount();
    });

    it("shows the hint only while there is no validation message, per Fluent's Field guidance against showing both", () => {
        const control = new Field();
        const ctx = mockContext<never>({ Value: "", Hint: "We'll never share this", ValidationState: "error", ValidationMessage: "Required", Options: mockDataset([]) });
        control.init(ctx as never, jest.fn());
        const view = render(control.updateView(ctx as never));
        expect(view.container.textContent).toContain("Required");
        expect(view.container.textContent).not.toContain("We'll never share this");
        view.unmount();
    });

    it("renders a multi-line textarea when ControlType is textarea", () => {
        const { control, view } = setup({ ControlType: "textarea", Value: "Notes here" });
        const textarea = view.container.querySelector("textarea") as HTMLTextAreaElement;
        expect(textarea).not.toBeNull();
        expect(textarea.value).toBe("Notes here");
        act(() => {
            const setter = Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, "value")!.set!;
            setter.call(textarea, "Updated");
            textarea.dispatchEvent(new Event("input", { bubbles: true }));
        });
        expect(control.getOutputs().Value).toBe("Updated");
        view.unmount();
    });

    it("gives Checkbox its own label instead of Field's wrapper label, and toggles the bound Checked output", () => {
        const { control, notify, ctx, view } = setup({ ControlType: "checkbox", Label: "Agree to terms", Checked: false });
        // Fluent's own guidance (FieldComponentExamples.stories.tsx): Field's wrapper label slot
        // is unused for checkbox/switch, so there is exactly one label, owned by the checkbox itself.
        expect(view.container.querySelectorAll("label")).toHaveLength(1);
        expect(view.container.textContent).toContain("Agree to terms");
        const input = view.container.querySelector("input[type=checkbox]") as HTMLInputElement;
        act(() => input.click());
        expect(control.getOutputs().Checked).toBe(true);
        expect(notify).toHaveBeenCalled();
        expect(ctx.events.OnChange).toHaveBeenCalledTimes(1);
        view.unmount();
    });

    it("gives Switch its own label instead of Field's wrapper label, and toggles the bound Checked output", () => {
        const { control, ctx, view } = setup({ ControlType: "switch", Label: "Enable alerts", Checked: false });
        expect(view.container.querySelectorAll("label")).toHaveLength(1);
        const input = view.container.querySelector("input[type=checkbox]") as HTMLInputElement;
        act(() => input.click());
        expect(control.getOutputs().Checked).toBe(true);
        expect(ctx.events.OnChange).toHaveBeenCalledTimes(1);
        view.unmount();
    });

    it("seeds the initial selection from DefaultSelectedKey and lets a Dropdown selection set SelectedKey/SelectedText", () => {
        const { control, ctx, view } = setup({ ControlType: "dropdown", Label: "Status", DefaultSelectedKey: "open" });
        expect(control.getOutputs()).toMatchObject({ SelectedKey: "open", SelectedText: "Open" });
        const trigger = view.container.querySelector("button[role=combobox]") as HTMLButtonElement;
        act(() => trigger.click());
        // The listbox is not InlinePopup here, so Fluent renders its options into a portal on document.body.
        const options = Array.from(document.querySelectorAll("[role=option]")) as HTMLElement[];
        act(() => options[1].click());
        expect(control.getOutputs()).toMatchObject({ SelectedKey: "defect", SelectedText: "Defect" });
        expect(ctx.events.OnChange).toHaveBeenCalledTimes(1);
        view.unmount();
    });

    it("filters Combobox options as the user types and selects on option click", () => {
        const { control, view } = setup({ ControlType: "combobox", Label: "Status" });
        const input = view.container.querySelector("input") as HTMLInputElement;
        act(() => input.focus());
        act(() => {
            const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")!.set!;
            setter.call(input, "def");
            input.dispatchEvent(new Event("input", { bubbles: true }));
        });
        const options = Array.from(document.querySelectorAll("[role=option]")) as HTMLElement[];
        expect(options.map((o) => o.textContent)).toEqual(["Defect"]);
        act(() => options[0].click());
        expect(control.getOutputs()).toMatchObject({ SelectedKey: "defect", SelectedText: "Defect" });
        view.unmount();
    });

    it("renders a radio per Options row, disabling the one marked ItemDisabled, and selecting one sets SelectedKey", () => {
        const { control, ctx, view } = setup({ ControlType: "radiogroup", Label: "Status" });
        const radios = Array.from(view.container.querySelectorAll("input[type='radio']")) as HTMLInputElement[];
        expect(radios).toHaveLength(3);
        expect(radios[2].disabled).toBe(true);
        act(() => radios[0].click());
        expect(control.getOutputs()).toMatchObject({ SelectedKey: "open", SelectedText: "Open" });
        expect(ctx.events.OnChange).toHaveBeenCalledTimes(1);
        view.unmount();
    });

    it("does not overwrite a user pick when DefaultSelectedKey is re-sent unchanged", () => {
        const { control, view, update } = setup({ ControlType: "radiogroup", DefaultSelectedKey: "open" });
        const radios = Array.from(view.container.querySelectorAll("input[type='radio']")) as HTMLInputElement[];
        act(() => radios[1].click());
        update({ ControlType: "radiogroup", DefaultSelectedKey: "open" });
        expect(control.getOutputs().SelectedKey).toBe("defect");
        view.unmount();
    });
});

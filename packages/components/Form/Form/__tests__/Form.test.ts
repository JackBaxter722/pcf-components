import { Form } from "../index";
import { mockContext, render, act } from "../../../../core/testing";

const definition = JSON.stringify({
    sections: [
        {
            title: "Pump 3",
            fields: [
                { key: "condition", type: "radio", label: "Condition", hint: "Choose one", options: ["ok", "defect"], required: true },
                { key: "defect", type: "textarea", label: "Defect", visibleWhen: { field: "condition", value: "defect" }, required: true },
                { key: "inspector", type: "text", label: "Inspector", span: "full" },
            ],
        },
    ],
});

function setup(params: Record<string, unknown> = {}) {
    const control = new Form();
    const notify = jest.fn();
    const ctx = mockContext<never>({ Definition: definition, ...params });
    control.init(ctx as never, notify);
    const view = render(control.updateView(ctx as never));
    return { control, notify, ctx, view };
}

function check(el: HTMLInputElement) {
    act(() => {
        el.click();
    });
}

describe("Form", () => {
    it("lays fields out in the requested number of columns", () => {
        const { view } = setup({ Columns: "3", MinColumnWidth: 100 });
        const grid = view.container.querySelector("section > div:last-child") as HTMLElement;
        expect(grid.style.gridTemplateColumns).toContain("/ 3)");
        view.unmount();
    });

    it("shows conditional fields and emits pruned values with validity", () => {
        const { control, notify, ctx, view } = setup();
        expect(view.container.querySelector("textarea")).toBeNull();
        expect(control.getOutputs().IsValid).toBe(false);

        check(view.container.querySelector('input[value="defect"]') as HTMLInputElement);
        expect(view.container.querySelector("textarea")).not.toBeNull();
        expect(JSON.parse(control.getOutputs().Values as string)).toEqual({ condition: "defect" });
        expect(control.getOutputs().ChangedField).toBe("condition");
        expect(notify).toHaveBeenCalled();
        expect(ctx.events.OnChange).toHaveBeenCalled();

        check(view.container.querySelector('input[value="ok"]') as HTMLInputElement);
        expect(view.container.querySelector("textarea")).toBeNull();
        expect(control.getOutputs().IsValid).toBe(true);
        view.unmount();
    });

    it("blocks submit until valid, then raises OnSubmit", () => {
        const { ctx, view } = setup();
        const form = view.container.querySelector("form") as HTMLFormElement;
        act(() => {
            form.dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));
        });
        expect(ctx.events.OnSubmit).not.toHaveBeenCalled();
        expect(view.container.textContent).toContain("Condition is required");

        check(view.container.querySelector('input[value="ok"]') as HTMLInputElement);
        act(() => {
            form.dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));
        });
        expect(ctx.events.OnSubmit).toHaveBeenCalledTimes(1);
        view.unmount();
    });

    it("shows a field's hint only while it has no validation error, per Fluent's Field guidance against showing both", () => {
        const { view } = setup();
        const form = view.container.querySelector("form") as HTMLFormElement;
        expect(view.container.textContent).toContain("Choose one");

        act(() => {
            form.dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));
        });
        expect(view.container.textContent).toContain("Condition is required");
        expect(view.container.textContent).not.toContain("Choose one");

        check(view.container.querySelector('input[value="ok"]') as HTMLInputElement);
        expect(view.container.textContent).not.toContain("Condition is required");
        expect(view.container.textContent).toContain("Choose one");
        view.unmount();
    });
});

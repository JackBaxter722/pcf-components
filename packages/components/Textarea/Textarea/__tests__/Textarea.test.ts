import { Textarea } from "../index";
import { mockContext, render, act } from "../../../../core/testing";

function setup(params: Record<string, unknown>, opts?: { disabled?: boolean }) {
    const control = new Textarea();
    const notify = jest.fn();
    const ctx = mockContext<never>({ Value: "", ...params }, opts);
    control.init(ctx as never, notify);
    const view = render(control.updateView(ctx as never));
    return { control, notify, ctx, view };
}

describe("Textarea", () => {
    it("renders the bound value, label and required marker", () => {
        const { view } = setup({ Value: "pump 3 leaking", Label: "Notes", Required: true });
        const ta = view.container.querySelector("textarea") as HTMLTextAreaElement;
        expect(ta.value).toBe("pump 3 leaking");
        expect(view.container.querySelector("label")?.textContent).toContain("Notes");
        expect(view.container.querySelector("label")?.textContent).toContain("*");
        view.unmount();
    });

    it("shows the validation message for the validation state", () => {
        const { view } = setup({ ValidationState: "error", ValidationMessage: "Too short" });
        expect(view.container.textContent).toContain("Too short");
        view.unmount();
    });

    it("shows the hint only while there is no validation message, per Fluent's Field guidance against showing both", () => {
        const { view } = setup({ Hint: "Describe what you saw", ValidationState: "error", ValidationMessage: "Too short" });
        expect(view.container.textContent).toContain("Too short");
        expect(view.container.textContent).not.toContain("Describe what you saw");
        view.unmount();
    });

    it("applies rows, maxLength, placeholder and disabled", () => {
        const { view } = setup({ Rows: 6, MaxLength: 40, Placeholder: "Notes…" }, { disabled: true });
        const ta = view.container.querySelector("textarea") as HTMLTextAreaElement;
        expect(ta.rows).toBe(6);
        expect(ta.maxLength).toBe(40);
        expect(ta.placeholder).toBe("Notes…");
        expect(ta.disabled).toBe(true);
        view.unmount();
    });

    it("updates the output and raises OnChange when typed into", () => {
        const { control, notify, ctx, view } = setup({});
        const ta = view.container.querySelector("textarea") as HTMLTextAreaElement;
        act(() => {
            const setter = Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, "value")!.set!;
            setter.call(ta, "hello");
            ta.dispatchEvent(new Event("input", { bubbles: true }));
        });
        expect(control.getOutputs()).toMatchObject({ Value: "hello", AutoWidth: 0, AutoHeight: 0 });
        expect(notify).toHaveBeenCalledTimes(1);
        expect(ctx.events.OnChange).toHaveBeenCalledTimes(1);
        view.unmount();
    });
});

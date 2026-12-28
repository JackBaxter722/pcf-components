import { KeyValueList } from "../index";
import { mockContext, mockDataset, render, act } from "../../../../core/testing";

function setup(params: Record<string, unknown> = {}) {
    const control = new KeyValueList();
    const notify = jest.fn();
    const ctx = mockContext<never>({
        Rows: mockDataset([{ id: "1", RowKey: "email", RowLabel: "Email", RowValue: "jamie@example.com" }]),
        ...params,
    });
    control.init(ctx as never, notify);
    const view = render(control.updateView(ctx as never));
    return { control, notify, ctx, view };
}

describe("KeyValueList", () => {
    it("renders each row's label and value", () => {
        const { view } = setup();
        expect(view.container.textContent).toContain("Email");
        expect(view.container.textContent).toContain("jamie@example.com");
        view.unmount();
    });

    it("copies the row's value and raises OnCopy with CopiedKey/CopiedValue", () => {
        const writeText = jest.fn().mockResolvedValue(undefined);
        Object.assign(navigator, { clipboard: { writeText } });
        const { control, ctx, view } = setup();
        const button = view.container.querySelector("button") as HTMLButtonElement;
        act(() => {
            button.click();
        });
        expect(writeText).toHaveBeenCalledWith("jamie@example.com");
        expect(ctx.events.OnCopy).toHaveBeenCalledTimes(1);
        expect(control.getOutputs()).toEqual({ CopiedKey: "email", CopiedValue: "jamie@example.com" });
        view.unmount();
    });

    it("does not throw when the Clipboard API is unavailable", () => {
        Object.assign(navigator, { clipboard: undefined });
        const { ctx, view } = setup();
        const button = view.container.querySelector("button") as HTMLButtonElement;
        expect(() =>
            act(() => {
                button.click();
            }),
        ).not.toThrow();
        expect(ctx.events.OnCopy).toHaveBeenCalledTimes(1);
        view.unmount();
    });

    it("swaps the copy button's accessible name to CopiedLabel briefly after a click", () => {
        jest.useFakeTimers();
        Object.assign(navigator, { clipboard: { writeText: jest.fn().mockResolvedValue(undefined) } });
        const { view } = setup({ CopyButtonLabel: "Copy value", CopiedLabel: "Value copied" });
        const button = view.container.querySelector("button") as HTMLButtonElement;
        expect(button.getAttribute("aria-label")).toBe("Copy value");
        act(() => {
            button.click();
        });
        expect(button.getAttribute("aria-label")).toBe("Value copied");
        act(() => {
            jest.advanceTimersByTime(1500);
        });
        expect(button.getAttribute("aria-label")).toBe("Copy value");
        view.unmount();
        jest.useRealTimers();
    });

    it("hides the copy button when ShowCopyButtons is false", () => {
        const { view } = setup({ ShowCopyButtons: false });
        expect(view.container.querySelector("button")).toBeNull();
        view.unmount();
    });

    it("switches to vertical label/value layout via Orientation", () => {
        const { view } = setup({ Orientation: "vertical" });
        const row = view.container.querySelector("div > div") as HTMLElement;
        expect(row.style.flexDirection).toBe("column");
        view.unmount();
    });
});

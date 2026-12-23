import { Stepper } from "../index";
import { mockContext, mockDataset, render, act } from "../../../../core/testing";

const STEPS = mockDataset([
    { id: "details", StepKey: "details", StepLabel: "Details" },
    { id: "review", StepKey: "review", StepLabel: "Review", StepDescription: "Check your answers" },
    { id: "submit", StepKey: "submit", StepLabel: "Submit" },
]);

function setup(params: Record<string, unknown> = {}) {
    const control = new Stepper();
    const notify = jest.fn();
    const ctx = mockContext<never>({ Steps: STEPS, ...params });
    control.init(ctx as never, notify);
    const view = render(control.updateView(ctx as never));
    return { control, notify, ctx, view };
}

describe("Stepper", () => {
    it("renders every step label and activates the first step by default", () => {
        const { control, view } = setup();
        expect(view.container.textContent).toContain("Details");
        expect(view.container.textContent).toContain("Review");
        expect(view.container.textContent).toContain("Submit");
        expect(control.getOutputs().ActiveIndex).toBe(0);
        view.unmount();
    });

    it("marks steps before ActiveKey completed (with a checkmark) and shows a numbered current step", () => {
        const { control, view } = setup({ ActiveKey: "review" });
        expect(control.getOutputs().ActiveIndex).toBe(1);
        expect(view.container.querySelector("svg")).not.toBeNull();
        const current = view.container.querySelector('button[aria-current="step"]');
        expect(current?.textContent).toBe("2");
        view.unmount();
    });

    it("renders empty Steps without throwing", () => {
        expect(() => {
            const { view } = setup({ Steps: mockDataset([]) });
            view.unmount();
        }).not.toThrow();
    });

    it("only raises OnStepClick for a completed step when AllowStepClick is true", () => {
        const { ctx, view } = setup({ ActiveKey: "review", AllowStepClick: true });
        const buttons = view.container.querySelectorAll("button");
        act(() => {
            (buttons[0] as HTMLButtonElement).click();
        });
        expect(ctx.events.OnStepClick).toHaveBeenCalledTimes(1);
        act(() => {
            (buttons[1] as HTMLButtonElement).click();
        });
        expect(ctx.events.OnStepClick).toHaveBeenCalledTimes(1);
        view.unmount();
    });

    it("never raises OnStepClick when AllowStepClick is false", () => {
        const { ctx, view } = setup({ ActiveKey: "review", AllowStepClick: false });
        const buttons = view.container.querySelectorAll("button");
        act(() => {
            (buttons[0] as HTMLButtonElement).click();
        });
        expect(ctx.events.OnStepClick).not.toHaveBeenCalled();
        view.unmount();
    });
});

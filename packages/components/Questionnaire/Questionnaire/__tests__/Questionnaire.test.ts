import { Questionnaire } from "../index";
import { mockContext, render, act } from "../../../../core/testing";

const definition = JSON.stringify({
    sections: [
        { title: "Safety", questions: [{ key: "guard", type: "yesno", label: "Guard fitted?", required: true }] },
        {
            title: "Details",
            questions: [{ key: "why", type: "text", label: "Why not?", visibleWhen: { field: "guard", value: "no" }, required: true }],
        },
        { title: "Sign-off", questions: [{ key: "name", type: "text", label: "Name" }] },
    ],
});

function setup(params: Record<string, unknown> = {}) {
    const control = new Questionnaire();
    const ctx = mockContext<never>({ Definition: definition, ...params });
    control.init(ctx as never, jest.fn());
    const view = render(control.updateView(ctx as never));
    return { control, ctx, view };
}

const click = (el: Element) =>
    act(() => {
        (el as HTMLElement).click();
    });
const buttons = (c: HTMLElement) => Array.from(c.querySelectorAll("button"));

describe("Questionnaire", () => {
    it("numbers questions and reveals follow-ups only for the matching answer", () => {
        const { control, view } = setup();
        expect(view.container.textContent).toContain("1. Guard fitted?");
        expect(view.container.textContent).not.toContain("Why not?");
        click(view.container.querySelector('input[value="no"]')!);
        expect(view.container.textContent).toContain("Why not?");
        expect(control.getOutputs().IsComplete).toBe(false);
        click(view.container.querySelector('input[value="yes"]')!);
        expect(view.container.textContent).not.toContain("Why not?");
        expect(control.getOutputs().IsComplete).toBe(true);
        expect(control.getOutputs().Progress).toBe(50);
        view.unmount();
    });

    it("pages one section at a time and blocks Next on invalid answers", () => {
        const { ctx, view } = setup({ Layout: "paged" });
        expect(view.container.textContent).toContain("Page 1 of 2");
        click(buttons(view.container).find((b) => b.textContent === "Next")!);
        expect(view.container.textContent).toContain("Guard fitted? is required");
        expect(ctx.events.OnPageChange).not.toHaveBeenCalled();

        click(view.container.querySelector('input[value="yes"]')!);
        click(buttons(view.container).find((b) => b.textContent === "Next")!);
        expect(ctx.events.OnPageChange).toHaveBeenCalledTimes(1);
        expect(view.container.textContent).toContain("Name");
        expect(buttons(view.container).some((b) => b.textContent === "Submit")).toBe(true);
        view.unmount();
    });

    it("shows a step navigator whose states follow validation and reports them as an output", () => {
        const { control, view } = setup({ Layout: "paged" });
        const stepButtons = () => Array.from(view.container.querySelectorAll("nav button"));
        const labels = () => stepButtons().map((b) => b.getAttribute("aria-label"));
        expect(labels()).toEqual(["Safety: Not started", "Sign-off: Not started"]);
        expect(stepButtons()[0].getAttribute("aria-current")).toBe("step");

        click(view.container.querySelector('input[value="no"]')!);
        expect(labels()).toEqual(["Safety: Complete", "Details: Not started", "Sign-off: Not started"]);

        // Leaving the unanswered required step marks it as needing attention.
        click(stepButtons()[1]);
        click(stepButtons()[2]);
        expect(labels()[1]).toBe("Details: Needs attention");
        expect(JSON.parse(control.getOutputs().Steps as string)).toMatchObject({ "section-1": "error" });
        view.unmount();
    });

    it("raises OnFileUpload with the question key and shows a thumbnail with no remove action", async () => {
        const def = JSON.stringify({ sections: [{ questions: [{ key: "photo", type: "text", label: "Photo", attachment: true }] }] });
        const { control, ctx, view } = setup({ Definition: def });
        const input = view.container.querySelector('input[type="file"]') as HTMLInputElement;
        const file = new File(["abc"], "pump.png", { type: "image/png" });
        Object.defineProperty(input, "files", { value: [file] });
        await act(async () => {
            input.dispatchEvent(new Event("change", { bubbles: true }));
            await new Promise((r) => setTimeout(r, 20));
        });
        expect(ctx.events.OnFileUpload).toHaveBeenCalledTimes(1);
        const out = control.getOutputs();
        expect([out.UploadKey, out.UploadFileName, out.UploadFileType]).toEqual(["photo", "pump.png", "image/png"]);
        expect(out.UploadFileData).toMatch(/^data:image\/png;base64,/);
        expect(view.container.querySelector("img")).not.toBeNull();
        expect(view.container.querySelector('input[type="file"]')).toBeNull();
        expect(buttons(view.container).some((b) => /remove|delete/i.test(b.textContent ?? ""))).toBe(false);
        view.unmount();
    });
});

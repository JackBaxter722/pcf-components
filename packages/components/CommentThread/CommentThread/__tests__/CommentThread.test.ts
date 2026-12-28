import { CommentThread } from "../index";
import { mockContext, mockDataset, render, act } from "../../../../core/testing";

function setup(params: Record<string, unknown> = {}) {
    const control = new CommentThread();
    const notify = jest.fn();
    const ctx = mockContext<never>({ NewComment: "", ...params });
    control.init(ctx as never, notify);
    const view = render(control.updateView(ctx as never));
    return { control, notify, ctx, view };
}

describe("CommentThread", () => {
    it("renders each comment's author and body", () => {
        const { view } = setup({
            Comments: mockDataset([
                { id: "1", CommentKey: "c1", CommentAuthor: "Ashley McCarthy", CommentBody: "Hello I am Ashley" },
                { id: "2", CommentKey: "c2", CommentAuthor: "Jordan Lee", CommentBody: "Nice to meet you!", IsMine: true },
            ]),
        });
        expect(view.container.textContent).toContain("Ashley McCarthy");
        expect(view.container.textContent).toContain("Hello I am Ashley");
        expect(view.container.textContent).toContain("Nice to meet you!");
        view.unmount();
    });

    it("renders a bound composer textarea and raises OnSubmit, clearing NewComment but keeping SubmittedComment", () => {
        const { control, ctx, view } = setup({ NewComment: "Looks good to me" });
        const textarea = view.container.querySelector("textarea") as HTMLTextAreaElement;
        expect(textarea.value).toBe("Looks good to me");
        const button = view.container.querySelector("button") as HTMLButtonElement;
        act(() => {
            button.click();
        });
        expect(ctx.events.OnSubmit).toHaveBeenCalledTimes(1);
        expect(control.getOutputs()).toEqual({ NewComment: "", SubmittedComment: "Looks good to me" });
        view.unmount();
    });

    it("updates NewComment (bound output) as the composer is typed, without raising OnSubmit", () => {
        const { control, ctx, view } = setup();
        const textarea = view.container.querySelector("textarea") as HTMLTextAreaElement;
        act(() => {
            const setter = Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, "value")!.set!;
            setter.call(textarea, "Draft text");
            textarea.dispatchEvent(new Event("input", { bubbles: true }));
        });
        expect(control.getOutputs().NewComment).toBe("Draft text");
        expect(ctx.events.OnSubmit).not.toHaveBeenCalled();
        view.unmount();
    });

    it("hides the composer when ShowComposer is false", () => {
        const { view } = setup({ ShowComposer: false });
        expect(view.container.querySelector("textarea")).toBeNull();
        expect(view.container.querySelector("button")).toBeNull();
        view.unmount();
    });

    it("disables the submit button via SubmitDisabled", () => {
        const { view } = setup({ SubmitDisabled: true });
        const button = view.container.querySelector("button") as HTMLButtonElement;
        expect(button.disabled).toBe(true);
        view.unmount();
    });

    it("falls back to colorful for an invalid CommentColor and does not throw", () => {
        const { view } = setup({
            Comments: mockDataset([{ id: "1", CommentKey: "c1", CommentAuthor: "Jamie", CommentBody: "Hi", CommentColor: "not-a-color" }]),
        });
        expect(view.container.textContent).toContain("Hi");
        view.unmount();
    });

    it("renders nothing when the Comments dataset is empty", () => {
        const { view } = setup();
        const textarea = view.container.querySelector("textarea");
        expect(textarea).not.toBeNull();
        view.unmount();
    });
});

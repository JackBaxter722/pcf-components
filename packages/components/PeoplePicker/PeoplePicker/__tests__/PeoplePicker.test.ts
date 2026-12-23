import * as React from "react";
import { PeoplePicker } from "../index";
import { mockContext, mockDataset, render, act } from "../../../../core/testing";

const PEOPLE = [
    { id: "1", ItemKey: "ada", ItemText: "Ada Lovelace", ItemSecondaryText: "Engineer" },
    { id: "2", ItemKey: "grace", ItemText: "Grace Hopper", ItemSecondaryText: "Admiral" },
    { id: "3", ItemKey: "alan", ItemText: "Alan Turing", ItemSecondaryText: "Mathematician", ItemDisabled: true },
];

function setup(params: Record<string, unknown> = {}, opts?: { disabled?: boolean }, rows = PEOPLE) {
    const control = new PeoplePicker();
    const snapshots: unknown[] = [];
    const notify = jest.fn(() => snapshots.push(control.getOutputs()));
    let shared: unknown;
    const make = (extra: Record<string, unknown>) => {
        const c = mockContext<never>({ People: mockDataset(rows), Inline: true, ...params, ...extra }, opts);
        if (shared) Object.defineProperty(c, "events", { value: shared });
        else shared = c.events;
        return c;
    };
    let ctx = make({});
    control.init(ctx as never, notify);
    let first: React.ReactElement | undefined;
    act(() => {
        first = control.updateView(ctx as never);
    });
    const view = render(first!);
    const update = (extra: Record<string, unknown>) => {
        ctx = make(extra);
        let element: React.ReactElement | undefined;
        act(() => {
            element = control.updateView(ctx as never);
        });
        view.rerender(element!);
    };
    return { control, notify, snapshots, view, update, events: () => ctx.events };
}

const input = (c: HTMLElement) => c.querySelector("input") as HTMLInputElement;
const click = (el: Element) => act(() => void (el as HTMLElement).click());
const typeText = (el: HTMLInputElement, text: string) =>
    act(() => {
        Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")!.set!.call(el, text);
        el.dispatchEvent(new Event("input", { bubbles: true }));
    });
const optionEls = (c: HTMLElement) => Array.from(c.querySelectorAll(".fui-TagPickerOption")) as HTMLElement[];

describe("PeoplePicker", () => {
    it("fills the allocated width and reports AutoWidth/AutoHeight outputs", () => {
        const { control, view } = setup();
        expect((view.container.firstElementChild as HTMLElement).style.width).toBe("100%");
        expect(control.getOutputs()).toEqual(expect.objectContaining({ AutoWidth: expect.any(Number), AutoHeight: expect.any(Number) }));
        view.unmount();
    });
    it("renders default selected people as tags and the placeholder", () => {
        const { view } = setup({ DefaultSelectedKeys: "ada,grace", Placeholder: "Find…", Label: "Owners" });
        expect(view.container.querySelector("label")?.textContent).toContain("Owners");
        expect(view.container.textContent).toContain("Ada Lovelace");
        expect(view.container.textContent).toContain("Grace Hopper");
        expect(input(view.container).placeholder).toBe("Find…");
        view.unmount();
    });

    it("lists only enabled, unselected people and filters by name or secondary text", () => {
        const { view } = setup({ DefaultSelectedKeys: "grace" });
        click(input(view.container));
        expect(optionEls(view.container).map((o) => o.textContent)).toEqual(["ALAda LovelaceEngineer"]);
        typeText(input(view.container), "zzz");
        expect(optionEls(view.container)).toHaveLength(0);
        expect(view.container.textContent).toContain("No matches");
        // The empty state must be announced to screen readers, not silently hidden (role="presentation").
        expect(view.container.querySelector('[role="status"]')?.textContent).toBe("No matches");
        typeText(input(view.container), "engin");
        expect(optionEls(view.container)).toHaveLength(1);
        view.unmount();
    });

    it("picking a person sets outputs before notify and raises OnSelect", () => {
        const { control, snapshots, view, events } = setup();
        click(input(view.container));
        click(optionEls(view.container)[1]);
        expect(snapshots).toContainEqual(expect.objectContaining({ SelectedKeys: "grace", EventName: "Select", EventKey: "grace", EventValue: "Grace Hopper" }));
        expect(events().OnSelect).toHaveBeenCalledTimes(1);
        expect(control.getOutputs()).toMatchObject({ SelectedKey: "grace", SelectedText: "Grace Hopper" });
        expect(view.container.textContent).toContain("Grace Hopper");
        view.unmount();
    });

    it("single-select keeps only the last picked person", () => {
        const { control, view } = setup({ Multiselect: false });
        click(input(view.container));
        click(optionEls(view.container)[0]);
        click(input(view.container));
        click(optionEls(view.container)[0]);
        expect(control.getOutputs().SelectedKeys).toBe("grace");
        view.unmount();
    });

    it("removing a tag reports Remove", () => {
        const { control, view, events } = setup({ DefaultSelectedKeys: "ada,grace" });
        const dismiss = view.container.querySelector("button.fui-Tag") as HTMLElement;
        expect(dismiss).toBeTruthy();
        click(dismiss);
        expect(control.getOutputs()).toMatchObject({ SelectedKeys: "grace", EventName: "Remove", EventKey: "ada" });
        expect(events().OnSelect).toHaveBeenCalledTimes(1);
        view.unmount();
    });

    it("runs InputEvent commands once (dedup)", () => {
        const { control, view, update, events } = setup();
        update({ InputEvent: "SetSelection:ada,grace" });
        expect(control.getOutputs().SelectedKeys).toBe("ada,grace");
        update({ InputEvent: "SetSelection:ada,grace" });
        expect(events().OnSelect).toHaveBeenCalledTimes(1);
        update({ InputEvent: "Open" });
        expect(control.getOutputs().IsOpen).toBe(true);
        expect(events().OnOpenChange).toHaveBeenCalledTimes(1);
        update({ InputEvent: "Close" });
        expect(control.getOutputs().IsOpen).toBe(false);
        update({ InputEvent: "Clear" });
        expect(control.getOutputs()).toMatchObject({ SelectedKeys: "", EventName: "Clear" });
        view.unmount();
    });

    it("applies disabled and handles an empty dataset", () => {
        const { view } = setup({}, { disabled: true }, []);
        expect(input(view.container).disabled).toBe(true);
        view.unmount();
    });
});

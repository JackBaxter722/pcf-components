import * as React from "react";
import { Combobox } from "../index";
import { mockContext, mockDataset, render, act } from "../../../../core/testing";

const OPTIONS = [
    { id: "1", ItemKey: "p1", ItemText: "Pump 1", ItemSecondaryText: "north hall" },
    { id: "2", ItemKey: "p2", ItemText: "Pump 2" },
    { id: "3", ItemKey: "v1", ItemText: "Valve 1" },
];

function setup(params: Record<string, unknown> = {}, opts?: { disabled?: boolean }, rows = OPTIONS) {
    const control = new Combobox();
    const snapshots: unknown[] = [];
    const notify = jest.fn(() => snapshots.push(control.getOutputs()));
    let shared: unknown;
    const make = (extra: Record<string, unknown>) => {
        const c = mockContext<never>({ Options: mockDataset(rows), InlinePopup: true, ...params, ...extra }, opts);
        // keep one event mock set across updateView calls so call counts accumulate like the real host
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
const optionEls = (c: HTMLElement) => Array.from(c.querySelectorAll("[role=option], [role=menuitemcheckbox]")) as HTMLElement[];
const typeText = (el: HTMLInputElement, text: string) =>
    act(() => {
        Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")!.set!.call(el, text);
        el.dispatchEvent(new Event("input", { bubbles: true }));
    });
const blur = (el: HTMLInputElement) => act(() => void el.dispatchEvent(new FocusEvent("blur")));

describe("Combobox", () => {
    it("fills the allocated width and reports AutoWidth/AutoHeight outputs", () => {
        const { control, view } = setup();
        expect((view.container.firstElementChild as HTMLElement).style.width).toBe("100%");
        expect(control.getOutputs()).toEqual(expect.objectContaining({ AutoWidth: expect.any(Number), AutoHeight: expect.any(Number) }));
        view.unmount();
    });
    it("renders label, placeholder, disabled and the selection text", () => {
        const a = setup({ Label: "Asset", Placeholder: "Find…" }, { disabled: true });
        expect(a.view.container.querySelector("label")?.textContent).toContain("Asset");
        expect(input(a.view.container).placeholder).toBe("Find…");
        expect(input(a.view.container).disabled).toBe(true);
        a.view.unmount();
        const b = setup({ DefaultSelectedKeys: "p2" });
        expect(input(b.view.container).value).toBe("Pump 2");
        b.view.unmount();
    });

    it("handles an empty dataset", () => {
        const { view } = setup({}, undefined, []);
        typeText(input(view.container), "x");
        expect(input(view.container).value).toBe("x");
        view.unmount();
    });

    it("typing filters options, raises OnChange only and sets Value before notify", () => {
        const { control, snapshots, view, events } = setup();
        click(input(view.container));
        typeText(input(view.container), "valve");
        expect(optionEls(view.container).map((o) => o.textContent)).toEqual(["Valve 1"]);
        expect(snapshots).toContainEqual(expect.objectContaining({ Value: "valve", EventName: "Change", EventValue: "valve" }));
        expect(control.getOutputs().Value).toBe("valve");
        expect(events().OnChange).toHaveBeenCalledTimes(1);
        expect(events().OnSelect).not.toHaveBeenCalled();
        typeText(input(view.container), "north");
        expect(optionEls(view.container).map((o) => o.textContent)).toEqual(["Pump 1north hall"]);
        typeText(input(view.container), "zzz");
        expect(view.container.textContent).toContain("No results");
        // The empty state must be announced to screen readers, not silently hidden (role="presentation").
        expect(view.container.querySelector('[role="status"]')?.textContent).toBe("No results");
        view.unmount();
    });

    it("picking an option raises OnSelect then OnChange and updates Value/SelectedKey", () => {
        const { control, snapshots, view, events } = setup();
        click(input(view.container));
        click(optionEls(view.container)[1]);
        expect(input(view.container).value).toBe("Pump 2");
        expect(control.getOutputs()).toMatchObject({ Value: "Pump 2", SelectedKey: "p2", SelectedKeys: "p2", SelectedText: "Pump 2", IsOpen: false });
        expect(snapshots).toContainEqual(expect.objectContaining({ SelectedKey: "p2", EventName: "Select", EventKey: "p2", EventValue: "Pump 2" }));
        expect(events().OnSelect).toHaveBeenCalledTimes(1);
        expect(events().OnChange).toHaveBeenCalledTimes(1);
        view.unmount();
    });

    it("typing away from a single selection clears it once", () => {
        const { control, view, events } = setup({ DefaultSelectedKeys: "p1" });
        typeText(input(view.container), "Pump 1x");
        expect(control.getOutputs()).toMatchObject({ Value: "Pump 1x", SelectedKeys: "" });
        expect(events().OnSelect).toHaveBeenCalledTimes(1);
        expect(events().OnChange).toHaveBeenCalledTimes(1);
        view.unmount();
    });

    it("blur discards unmatched text unless Freeform, and selects an exact match", () => {
        const a = setup({});
        typeText(input(a.view.container), "nothing");
        blur(input(a.view.container));
        expect(input(a.view.container).value).toBe("");
        expect(a.control.getOutputs().Value).toBe("");
        a.view.unmount();

        const b = setup({ Freeform: true });
        typeText(input(b.view.container), "custom thing");
        blur(input(b.view.container));
        expect(b.control.getOutputs()).toMatchObject({ Value: "custom thing", SelectedKeys: "" });
        b.view.unmount();

        const c = setup({});
        typeText(input(c.view.container), "valve 1");
        blur(input(c.view.container));
        expect(c.control.getOutputs()).toMatchObject({ SelectedKey: "v1", Value: "Valve 1" });
        c.view.unmount();
    });

    it("multiselect shows the texts comma-joined and joins keys", () => {
        const { control, view } = setup({ Multiselect: true });
        click(input(view.container));
        click(optionEls(view.container)[0]);
        click(optionEls(view.container)[2]);
        expect(control.getOutputs()).toMatchObject({ SelectedKeys: "p1,v1", Value: "Pump 1, Valve 1", SelectedText: "Pump 1, Valve 1" });
        view.unmount();
    });

    it("applies a Value written by Power Fx but ignores its own echo", () => {
        const { control, view, update } = setup({});
        typeText(input(view.container), "ab");
        update({ Value: "a" }); // differs from the last emitted output, so it is treated as written by Power Fx
        expect(input(view.container).value).toBe("a");
        typeText(input(view.container), "abc");
        update({ Value: "abc" });
        expect(control.getOutputs().Value).toBe("abc");
        update({ Value: "" });
        expect(input(view.container).value).toBe("");
        view.unmount();
    });

    it("runs InputEvent commands once (dedup)", () => {
        const { control, view, update, events } = setup();
        update({ InputEvent: "SetSelection:v1" });
        expect(control.getOutputs()).toMatchObject({ SelectedKey: "v1", Value: "Valve 1" });
        expect(events().OnSelect).toHaveBeenCalledTimes(1);
        update({ InputEvent: "Open" });
        expect(control.getOutputs().IsOpen).toBe(true);
        update({ InputEvent: "Close" });
        update({ InputEvent: "Close" });
        expect(events().OnOpenChange).toHaveBeenCalledTimes(2);
        update({ InputEvent: "Clear" });
        expect(control.getOutputs()).toMatchObject({ SelectedKeys: "", Value: "", EventName: "Clear" });
        expect(events().OnChange).toHaveBeenCalledTimes(2);
        view.unmount();
    });
});

import * as React from "react";
import { Dropdown } from "../index";
import { mockContext, mockDataset, render, act } from "../../../../core/testing";

const OPTIONS = [
    { id: "1", ItemKey: "ok", ItemText: "OK" },
    { id: "2", ItemKey: "warn", ItemText: "Warning", ItemSecondaryText: "needs a look" },
    { id: "3", ItemKey: "fail", ItemText: "Failed", ItemDisabled: true },
];

function setup(params: Record<string, unknown> = {}, opts?: { disabled?: boolean }, rows = OPTIONS) {
    const control = new Dropdown();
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

const trigger = (c: HTMLElement) => c.querySelector("button[role=combobox]") as HTMLButtonElement;
const click = (el: Element) => act(() => void (el as HTMLElement).click());
const optionEls = (c: HTMLElement) => Array.from(c.querySelectorAll("[role=option], [role=menuitemcheckbox]")) as HTMLElement[];

describe("Dropdown", () => {
    it("fills the allocated width and reports AutoWidth/AutoHeight outputs", () => {
        const { control, view } = setup();
        expect((view.container.firstElementChild as HTMLElement).style.width).toBe("100%");
        expect(control.getOutputs()).toEqual(expect.objectContaining({ AutoWidth: expect.any(Number), AutoHeight: expect.any(Number) }));
        view.unmount();
    });
    it("renders the label, required marker and the text of the default selection", () => {
        const { view } = setup({ Label: "Status", Required: true, DefaultSelectedKeys: "warn" });
        expect(view.container.querySelector("label")?.textContent).toContain("Status");
        expect(view.container.querySelector("label")?.textContent).toContain("*");
        expect(trigger(view.container).textContent).toBe("Warning");
        view.unmount();
    });

    it("shows the placeholder, applies disabled and handles an empty dataset", () => {
        const { view } = setup({ Placeholder: "Pick…" }, { disabled: true }, []);
        expect(trigger(view.container).textContent).toBe("Pick…");
        expect(trigger(view.container).disabled).toBe(true);
        view.unmount();
    });

    it("selects an option: outputs are set before notify, OnChange and OnOpenChange fire", () => {
        const { control, notify, snapshots, view, events } = setup();
        click(trigger(view.container));
        expect(control.getOutputs().IsOpen).toBe(true);
        expect(events().OnOpenChange).toHaveBeenCalledTimes(1);
        const opts = optionEls(view.container);
        expect(opts.map((o) => o.textContent)).toEqual(["OK", "Warningneeds a look", "Failed"]);
        expect(opts[2].getAttribute("aria-disabled")).toBe("true");
        click(opts[1]);
        expect(trigger(view.container).textContent).toBe("Warning");
        expect(control.getOutputs()).toMatchObject({ SelectedKey: "warn", SelectedKeys: "warn", SelectedText: "Warning", IsOpen: false, EventName: "OpenChange" });
        expect(snapshots).toContainEqual(expect.objectContaining({ SelectedKeys: "warn", EventName: "Select", EventKey: "warn", EventValue: "Warning" }));
        expect(events().OnChange).toHaveBeenCalledTimes(1);
        expect(events().OnOpenChange).toHaveBeenCalledTimes(2);
        expect(notify).toHaveBeenCalledTimes(3);
        view.unmount();
    });

    it("does not select disabled options", () => {
        const { control, view, events } = setup();
        click(trigger(view.container));
        click(optionEls(view.container)[2]);
        expect(control.getOutputs().SelectedKeys).toBe("");
        expect(events().OnChange).not.toHaveBeenCalled();
        view.unmount();
    });

    it("multiselect toggles keys and joins them with commas", () => {
        const { control, view } = setup({ Multiselect: true });
        click(trigger(view.container));
        click(optionEls(view.container)[0]);
        click(optionEls(view.container)[1]);
        expect(control.getOutputs()).toMatchObject({ SelectedKey: "ok", SelectedKeys: "ok,warn", SelectedText: "OK, Warning", IsOpen: true });
        click(optionEls(view.container)[0]);
        expect(control.getOutputs().SelectedKeys).toBe("warn");
        view.unmount();
    });

    it("clears through the clear button", () => {
        const { control, view, events } = setup({ Clearable: true, DefaultSelectedKeys: "ok" });
        click(view.container.querySelector("button:not([role=combobox])") as HTMLElement);
        expect(control.getOutputs()).toMatchObject({ SelectedKeys: "", EventName: "Clear" });
        expect(events().OnChange).toHaveBeenCalledTimes(1);
        view.unmount();
    });

    it("groups options under headers and renders dividers", () => {
        const rows = [
            { id: "1", ItemKey: "h", ItemText: "Pumps", ItemType: "header" },
            { id: "2", ItemKey: "p1", ItemText: "Pump 1" },
            { id: "3", ItemKey: "d", ItemText: "", ItemType: "divider" },
            { id: "4", ItemKey: "v1", ItemText: "Valve 1" },
        ];
        const { view } = setup({}, undefined, rows);
        click(trigger(view.container));
        const group = view.container.querySelector("[role=group]");
        expect(group?.textContent).toContain("Pumps");
        expect(group?.querySelectorAll("[role=option]")).toHaveLength(1);
        expect(view.container.querySelector("[role=separator]")).not.toBeNull();
        expect(optionEls(view.container)).toHaveLength(2);
        view.unmount();
    });

    it("runs InputEvent commands once (dedup) and keeps outputs in sync", () => {
        const { control, view, update, events } = setup();
        update({ InputEvent: "SetSelection:ok,warn" });
        expect(control.getOutputs().SelectedKeys).toBe("ok");
        expect(events().OnChange).toHaveBeenCalledTimes(1);
        update({ InputEvent: "Open" });
        expect(control.getOutputs().IsOpen).toBe(true);
        update({ InputEvent: "Close" });
        expect(control.getOutputs().IsOpen).toBe(false);
        update({ InputEvent: "Close" });
        update({ InputEvent: "Clear" });
        expect(control.getOutputs()).toMatchObject({ SelectedKeys: "", EventName: "Clear" });
        expect(events().OnOpenChange).toHaveBeenCalledTimes(2);
        view.unmount();
    });

    it("multiselect SetSelection keeps all keys, including unknown ones", () => {
        const { control, view, update } = setup({ Multiselect: true });
        update({ Multiselect: true, InputEvent: "SetSelection:ok, warn,ghost" });
        expect(control.getOutputs().SelectedKeys).toBe("ok,warn,ghost");
        expect(control.getOutputs().SelectedText).toBe("OK, Warning, ghost");
        view.unmount();
    });

    it("applies DefaultSelectedKeys only when its value changes", () => {
        const { control, view, update } = setup({ DefaultSelectedKeys: "ok" });
        expect(control.getOutputs().SelectedKeys).toBe("ok");
        click(trigger(view.container));
        click(optionEls(view.container)[1]);
        update({ DefaultSelectedKeys: "ok" });
        expect(control.getOutputs().SelectedKeys).toBe("warn");
        update({ DefaultSelectedKeys: "fail" });
        expect(control.getOutputs().SelectedKeys).toBe("fail");
        view.unmount();
    });
});

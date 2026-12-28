import * as React from "react";
import { DatePicker } from "../index";
import { formatDate, parseDate, parseIso, toDateOnly, toIso } from "../dateUtils";
import { mockContext, render, act } from "../../../../core/testing";

function setup(params: Record<string, unknown> = {}, opts?: { disabled?: boolean }) {
    const control = new DatePicker();
    const snapshots: unknown[] = [];
    const notify = jest.fn(() => snapshots.push(control.getOutputs()));
    let shared: unknown;
    const make = (extra: Record<string, unknown>) => {
        const c = mockContext<never>({ InlinePopup: true, ...params, ...extra }, opts);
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
const typeText = (el: HTMLInputElement, text: string) =>
    act(() => {
        Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")!.set!.call(el, text);
        el.dispatchEvent(new Event("input", { bubbles: true }));
    });
const blur = (el: HTMLInputElement) => act(() => void el.dispatchEvent(new FocusEvent("blur")));
const day = (c: HTMLElement, label: string) =>
    Array.from(c.querySelectorAll("button")).find((b) => b.textContent === label && b.getAttribute("role") !== "combobox") as HTMLElement;

describe("DatePicker", () => {
    it("fills the allocated width and reports AutoWidth/AutoHeight outputs", () => {
        const { control, view } = setup();
        expect((view.container.firstElementChild as HTMLElement).style.width).toBe("100%");
        expect(control.getOutputs()).toEqual(expect.objectContaining({ AutoWidth: expect.any(Number), AutoHeight: expect.any(Number) }));
        view.unmount();
    });
    it("renders the label, placeholder, formatted bound date and disabled state", () => {
        const a = setup({ Label: "Due", Required: true, Placeholder: "Pick a day", SelectedDate: new Date(2026, 2, 8) });
        expect(a.view.container.querySelector("label")?.textContent).toContain("Due");
        expect(input(a.view.container).value).toBe("2026-03-08");
        expect(a.control.getOutputs().SelectedDateText).toBe("2026-03-08");
        a.view.unmount();
        const b = setup({ Placeholder: "Pick a day", DateFormat: "day-month-year" }, { disabled: true });
        expect(input(b.view.container).placeholder).toBe("Pick a day");
        expect(input(b.view.container).disabled).toBe(true);
        b.view.unmount();
    });

    it("picking a day sets outputs before notify, raises OnChange and is local-midnight", () => {
        const { control, snapshots, view, events } = setup({ SelectedDate: new Date(2026, 2, 8) });
        click(input(view.container));
        expect(control.getOutputs().IsOpen).toBe(true);
        click(day(view.container, "15"));
        const out = control.getOutputs();
        expect(toIso(out.SelectedDate)).toBe("2026-03-15");
        expect(out.SelectedDate?.getHours()).toBe(0);
        expect(out.SelectedDateText).toBe("2026-03-15");
        expect(snapshots).toContainEqual(expect.objectContaining({ SelectedDateText: "2026-03-15", EventName: "Change", EventKey: "2026-03-15" }));
        expect(events().OnChange).toHaveBeenCalledTimes(1);
        expect(events().OnOpenChange).toHaveBeenCalled();
        view.unmount();
    });

    it("clearing typed text yields a null date and empty text", () => {
        const { control, view, events } = setup({ AllowTextInput: true, SelectedDate: new Date(2026, 2, 8) });
        typeText(input(view.container), "");
        blur(input(view.container));
        expect(control.getOutputs().SelectedDate).toBeNull();
        expect(control.getOutputs()).toMatchObject({ SelectedDateText: "", EventName: "Clear" });
        expect(events().OnChange).toHaveBeenCalledTimes(1);
        view.unmount();
    });

    it("parses typed text strictly and reports validation errors", () => {
        const { control, view, events } = setup({ AllowTextInput: true, MinDate: new Date(2026, 0, 1), MaxDate: new Date(2026, 11, 31) });
        typeText(input(view.container), "2026-02-31");
        blur(input(view.container));
        expect(control.getOutputs()).toMatchObject({ SelectedDateText: "", ValidationError: "invalid-input" });
        typeText(input(view.container), "2027-01-01");
        blur(input(view.container));
        expect(control.getOutputs().ValidationError).toBe("out-of-bounds");
        expect(events().OnChange).not.toHaveBeenCalled();
        typeText(input(view.container), "2026-06-30");
        blur(input(view.container));
        expect(control.getOutputs()).toMatchObject({ SelectedDateText: "2026-06-30", ValidationError: "" });
        expect(events().OnChange).toHaveBeenCalledTimes(1);
        view.unmount();
    });

    it("runs InputEvent commands once (dedup)", () => {
        const { control, view, update, events } = setup();
        update({ InputEvent: "SetDate:2026-04-02" });
        expect(control.getOutputs().SelectedDateText).toBe("2026-04-02");
        expect(input(view.container).value).toBe("2026-04-02");
        update({ InputEvent: "SetDate:not-a-date" });
        expect(control.getOutputs().SelectedDateText).toBe("2026-04-02");
        update({ InputEvent: "Open" });
        expect(control.getOutputs().IsOpen).toBe(true);
        update({ InputEvent: "Close" });
        update({ InputEvent: "Close" });
        expect(events().OnOpenChange).toHaveBeenCalledTimes(2);
        update({ InputEvent: "Clear" });
        expect(control.getOutputs()).toMatchObject({ SelectedDateText: "", EventName: "Clear" });
        expect(events().OnChange).toHaveBeenCalledTimes(2);
        view.unmount();
    });

    it("shows 'Go to today' by default, matching Fluent's own showGoToToday default", () => {
        const { view, update } = setup();
        update({ InputEvent: "Open" });
        expect(view.container.textContent).toContain("Go to today");
        view.unmount();
    });

    it("hides 'Go to today' when ShowGoToToday is explicitly false", () => {
        const { view, update } = setup({ ShowGoToToday: false });
        update({ InputEvent: "Open" });
        expect(view.container.textContent).not.toContain("Go to today");
        view.unmount();
    });

    it("applies a SelectedDate written by Power Fx but ignores its own echo", () => {
        const { control, view, update, events } = setup();
        update({ SelectedDate: new Date(2026, 5, 1) });
        expect(input(view.container).value).toBe("2026-06-01");
        expect(events().OnChange).not.toHaveBeenCalled();
        click(input(view.container));
        click(day(view.container, "10"));
        update({ SelectedDate: control.getOutputs().SelectedDate });
        expect(control.getOutputs().SelectedDateText).toBe("2026-06-10");
        update({ SelectedDate: null });
        expect(input(view.container).value).toBe("");
        view.unmount();
    });
});

describe("date-only helpers", () => {
    const original = process.env.TZ;
    afterAll(() => {
        if (original === undefined) delete process.env.TZ;
        else process.env.TZ = original;
    });

    it.each(["UTC", "America/Los_Angeles", "Pacific/Auckland", "Asia/Kolkata"])("never shifts the calendar day in %s", (tz) => {
        process.env.TZ = tz;
        const lateEvening = new Date(2026, 0, 1, 23, 45);
        const earlyMorning = new Date(2026, 0, 1, 0, 5);
        expect(toIso(lateEvening)).toBe("2026-01-01");
        expect(toIso(earlyMorning)).toBe("2026-01-01");
        const d = toDateOnly(lateEvening)!;
        expect([d.getFullYear(), d.getMonth(), d.getDate(), d.getHours()]).toEqual([2026, 0, 1, 0]);
        expect(toIso(parseIso("2026-03-29"))).toBe("2026-03-29");
    });

    it("formats, parses and rejects impossible dates", () => {
        const d = new Date(2026, 2, 8);
        expect(formatDate("day-month-year", d)).toBe("08/03/2026");
        expect(formatDate("month-day-year", d)).toBe("03/08/2026");
        expect(toIso(parseDate("day-month-year", "8/3/2026"))).toBe("2026-03-08");
        expect(toIso(parseDate("month-day-year", "3-8-2026"))).toBe("2026-03-08");
        expect(parseDate("iso", "2026-02-30")).toBeNull();
        expect(parseDate("iso", "")).toBeNull();
        expect(parseDate("day-month-year", "31/02/2026")).toBeNull();
        expect(toDateOnly(new Date(NaN))).toBeNull();
        expect(formatDate("iso", null)).toBe("");
    });
});

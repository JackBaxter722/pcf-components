import * as React from "react";
import { SizeTracker, withSizeReporting } from "../size";
import { render } from "../testing";

describe("SizeTracker", () => {
    it("notifies only when the rounded size changes", () => {
        const notify = jest.fn();
        const t = new SizeTracker(notify);
        t.report(100.4, 50);
        t.report(100.2, 50.1);
        t.report(120, 50);
        expect(notify).toHaveBeenCalledTimes(2);
        expect(t.outputs()).toEqual({ AutoWidth: 120, AutoHeight: 50 });
    });

    it("enables container resize tracking on attach", () => {
        const track = jest.fn();
        new SizeTracker(jest.fn()).attach({ mode: { trackContainerResize: track } });
        expect(track).toHaveBeenCalledWith(true);
    });

    it("measures on mount and on ResizeObserver callbacks, and fills the container", () => {
        let cb: () => void = () => undefined;
        (globalThis as unknown as { ResizeObserver: unknown }).ResizeObserver = class {
            constructor(fn: () => void) { cb = fn; }
            observe() {}
            disconnect() {}
        };
        const t = new SizeTracker(jest.fn());
        const view = render(withSizeReporting(t, React.createElement("span", null, "x")));
        const inner = view.container.querySelector("span")!.parentElement as HTMLElement;
        Object.defineProperty(inner, "offsetWidth", { value: 300 });
        Object.defineProperty(inner, "offsetHeight", { value: 40 });
        cb();
        expect(t.outputs()).toEqual({ AutoWidth: 300, AutoHeight: 40 });
        expect((view.container.firstChild as HTMLElement).style.width).toBe("100%");
        view.unmount();
        delete (globalThis as unknown as { ResizeObserver?: unknown }).ResizeObserver;
    });
});

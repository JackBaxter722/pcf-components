// Responsive + size-reporting wrapper shared by every control. The wrapper fills the width the
// host allocates (responsive); the inner box is measured and reported through the AutoWidth /
// AutoHeight outputs (same idea as the reference repo's Card `AutoHeight`, which Power Fx reads
// via Self.AutoHeight). Outputs only notify the host when the rounded size actually changes, so
// the resize -> notifyOutputChanged -> updateView cycle cannot loop.
import * as React from "react";

export class SizeTracker {
    width = 0;
    height = 0;

    constructor(private readonly notify: () => void) {}

    /** Ask the host to re-render on container resize (context.mode.allocatedWidth/Height). */
    attach(context: { mode: { trackContainerResize?: (v: boolean) => void } }): void {
        context.mode.trackContainerResize?.(true);
    }

    report(width: number, height: number): void {
        const w = Math.round(width);
        const h = Math.round(height);
        if (w === this.width && h === this.height) return;
        this.width = w;
        this.height = h;
        this.notify();
    }

    outputs(): { AutoWidth: number; AutoHeight: number } {
        return { AutoWidth: this.width, AutoHeight: this.height };
    }
}

interface ReporterProps {
    tracker: SizeTracker;
    children?: React.ReactNode;
}

function SizeReporter({ tracker, children }: ReporterProps): React.ReactElement {
    const ref = React.useRef<HTMLDivElement>(null);
    React.useEffect(() => {
        const el = ref.current;
        if (!el) return undefined;
        const measure = () => tracker.report(el.offsetWidth, el.offsetHeight);
        measure();
        if (typeof ResizeObserver === "undefined") return undefined;
        const observer = new ResizeObserver(measure);
        observer.observe(el);
        return () => observer.disconnect();
    }, [tracker]);
    return React.createElement(
        "div",
        { style: { width: "100%", height: "100%", minWidth: 0, boxSizing: "border-box" } },
        React.createElement("div", { ref, style: { width: "100%", minWidth: 0 } }, children),
    );
}

export function withSizeReporting(
    tracker: SizeTracker,
    element: React.ReactElement,
): React.ReactElement {
    return React.createElement(SizeReporter, { tracker }, element);
}

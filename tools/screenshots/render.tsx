import * as React from "react";
import * as ReactDOM from "react-dom";
import { FluentProvider, webLightTheme } from "@fluentui/react-components";
import { mockContext } from "./mockContext";
import { fixtures } from "./fixtures";

function renderControl(name: string): void {
    const fixture = fixtures[name];
    const root = document.getElementById("root")!;
    if (!fixture) {
        root.textContent = `No fixture for "${name}"`;
        (window as unknown as { __RENDERED__: boolean }).__RENDERED__ = true;
        return;
    }
    root.style.width = fixture.width ? `${fixture.width}px` : "480px";
    root.style.height = fixture.height ? `${fixture.height}px` : "auto";

    const ctrl = new fixture.Ctrl();
    const ctx = mockContext(fixture.parameters, { disabled: fixture.disabled });
    ctrl.init(ctx as never, () => undefined);
    const element = ctrl.updateView(ctx as never);

    ReactDOM.render(
        React.createElement(FluentProvider, { theme: webLightTheme, style: { display: "inline-block" } }, element),
        root,
        () => {
            // Let layout/fonts settle, then signal Playwright the page is ready to screenshot.
            requestAnimationFrame(() => requestAnimationFrame(() => {
                (window as unknown as { __RENDERED__: boolean }).__RENDERED__ = true;
            }));
        },
    );
}

const params = new URLSearchParams(window.location.search);
const control = params.get("control");
if (control) renderControl(control);

(window as unknown as { listFixtures: () => string[] }).listFixtures = () => Object.keys(fixtures);

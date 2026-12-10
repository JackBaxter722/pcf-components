import { IInputs, IOutputs } from "./generated/ManifestTypes";
import * as React from "react";
import { Badge, Divider, Link } from "@fluentui/react-components";

const TITLE_SIZE = { small: 14, medium: 16, large: 20 } as const;

export class SectionHeader implements ComponentFramework.ReactControl<IInputs, IOutputs> {
    private context: ComponentFramework.Context<IInputs>;

    constructor() {
        // Empty
    }

    public init(context: ComponentFramework.Context<IInputs>): void {
        this.context = context;
    }

    public updateView(context: ComponentFramework.Context<IInputs>): React.ReactElement {
        this.context = context;
        const p = context.parameters;
        const count = p.Count.raw;

        return React.createElement(
            "div",
            { style: { display: "flex", flexDirection: "column", gap: 6 } },
            React.createElement(
                "div",
                { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 } },
                React.createElement(
                    "div",
                    { style: { display: "flex", alignItems: "center", gap: 8, minWidth: 0 } },
                    React.createElement(
                        "div",
                        { role: "heading", "aria-level": 2, style: { fontWeight: 600, fontSize: TITLE_SIZE[p.Size.raw ?? "medium"] } },
                        p.Title.raw ?? "",
                    ),
                    count !== null && count !== undefined
                        ? React.createElement(Badge, { appearance: "tint", color: "informative", shape: "rounded" }, String(count))
                        : null,
                ),
                p.ActionLabel.raw
                    ? React.createElement(
                          Link,
                          { as: "button", disabled: context.mode.isControlDisabled, onClick: () => this.context.events.OnAction() },
                          p.ActionLabel.raw,
                      )
                    : null,
            ),
            p.Description.raw ? React.createElement("div", { style: { fontSize: 12, opacity: 0.75 } }, p.Description.raw) : null,
            p.ShowDivider.raw !== false ? React.createElement(Divider, null) : null,
        );
    }

    public getOutputs(): IOutputs {
        return {};
    }

    public destroy(): void {
        // Add code to cleanup control if necessary
    }
}

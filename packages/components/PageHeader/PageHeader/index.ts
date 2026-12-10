import { IInputs, IOutputs } from "./generated/ManifestTypes";
import * as React from "react";
import { Badge, Button, Divider } from "@fluentui/react-components";
import { parseJson } from "../../../core/forms";

interface MetaItem {
    label?: string;
    value?: string;
}

interface ActionItem {
    key: string;
    label: string;
    appearance?: "primary" | "secondary" | "outline" | "subtle" | "transparent";
    disabled?: boolean;
}

export class PageHeader implements ComponentFramework.ReactControl<IInputs, IOutputs> {
    private notifyOutputChanged: () => void;
    private context: ComponentFramework.Context<IInputs>;
    private actionKey = "";

    constructor() {
        // Empty
    }

    public init(context: ComponentFramework.Context<IInputs>, notifyOutputChanged: () => void): void {
        this.notifyOutputChanged = notifyOutputChanged;
        this.context = context;
    }

    public updateView(context: ComponentFramework.Context<IInputs>): React.ReactElement {
        this.context = context;
        const p = context.parameters;
        const meta = parseJson<MetaItem[]>(p.Meta.raw, []);
        const actions = parseJson<ActionItem[]>(p.Actions.raw, []);
        const disabled = context.mode.isControlDisabled;

        return React.createElement(
            "header",
            { style: { display: "flex", flexDirection: "column", gap: 8 } },
            p.ShowBack.raw === true
                ? React.createElement(
                      "div",
                      null,
                      React.createElement(
                          Button,
                          { appearance: "subtle", size: "small", disabled, onClick: () => this.context.events.OnBack() },
                          `‹ ${p.BackLabel.raw ?? "Back"}`,
                      ),
                  )
                : null,
            React.createElement(
                "div",
                { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, flexWrap: "wrap" } },
                React.createElement(
                    "div",
                    { style: { display: "flex", flexDirection: "column", minWidth: 0 } },
                    React.createElement(
                        "div",
                        { style: { display: "flex", alignItems: "center", gap: 8 } },
                        React.createElement("h1", { style: { margin: 0, fontSize: 24, fontWeight: 600 } }, p.Title.raw ?? ""),
                        p.BadgeText.raw
                            ? React.createElement(Badge, { appearance: "filled", color: p.BadgeColor.raw ?? "informative" }, p.BadgeText.raw)
                            : null,
                    ),
                    p.Subtitle.raw ? React.createElement("div", { style: { opacity: 0.75 } }, p.Subtitle.raw) : null,
                ),
                actions.length
                    ? React.createElement(
                          "div",
                          { style: { display: "flex", gap: 8, flexWrap: "wrap" } },
                          actions.map((a) =>
                              React.createElement(
                                  Button,
                                  {
                                      key: a.key,
                                      appearance: a.appearance ?? "secondary",
                                      disabled: disabled || a.disabled === true,
                                      onClick: () => {
                                          this.actionKey = a.key;
                                          this.notifyOutputChanged();
                                          this.context.events.OnAction();
                                      },
                                  },
                                  a.label,
                              ),
                          ),
                      )
                    : null,
            ),
            meta.length
                ? React.createElement(
                      "dl",
                      { style: { display: "flex", flexWrap: "wrap", gap: "4px 24px", margin: 0, fontSize: 12 } },
                      meta.map((m, i) =>
                          React.createElement(
                              "div",
                              { key: i, style: { display: "flex", gap: 4 } },
                              React.createElement("dt", { style: { opacity: 0.75 } }, m.label ? `${m.label}:` : ""),
                              React.createElement("dd", { style: { margin: 0, fontWeight: 600 } }, m.value ?? ""),
                          ),
                      ),
                  )
                : null,
            p.ShowDivider.raw !== false ? React.createElement(Divider, null) : null,
        );
    }

    public getOutputs(): IOutputs {
        return { ActionKey: this.actionKey };
    }

    public destroy(): void {
        // Add code to cleanup control if necessary
    }
}

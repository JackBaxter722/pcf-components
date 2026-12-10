import { IInputs, IOutputs } from "./generated/ManifestTypes";
import * as React from "react";
import { SectionHeaderView } from "./SectionHeader";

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

        return React.createElement(SectionHeaderView, {
            title: p.Title.raw ?? "",
            size: p.Size.raw ?? "medium",
            count: p.Count.raw,
            actionLabel: p.ActionLabel.raw,
            description: p.Description.raw,
            showDivider: p.ShowDivider.raw !== false,
            disabled: context.mode.isControlDisabled,
            onAction: () => this.context.events.OnAction(),
        });
    }

    public getOutputs(): IOutputs {
        return {};
    }

    public destroy(): void {
        // Add code to cleanup control if necessary
    }
}

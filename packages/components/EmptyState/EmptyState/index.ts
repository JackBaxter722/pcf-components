import { IInputs, IOutputs } from "./generated/ManifestTypes";
import * as React from "react";
import { EmptyStateSize, EmptyStateView } from "./EmptyState";

export class EmptyState implements ComponentFramework.ReactControl<IInputs, IOutputs> {
    private notifyOutputChanged: () => void;
    private context: ComponentFramework.Context<IInputs>;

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
        const size: EmptyStateSize = p.Size.raw ?? "medium";

        return React.createElement(EmptyStateView, {
            iconName: p.IconName.raw,
            title: p.Title.raw ?? "",
            description: p.Description.raw,
            size,
            primaryLabel: p.PrimaryActionLabel.raw,
            primaryDisabled: p.PrimaryActionDisabled.raw === true,
            secondaryLabel: p.SecondaryActionLabel.raw,
            secondaryDisabled: p.SecondaryActionDisabled.raw === true,
            onPrimary: () => this.context.events.OnPrimaryAction(),
            onSecondary: () => this.context.events.OnSecondaryAction(),
        });
    }

    public getOutputs(): IOutputs {
        return {};
    }

    public destroy(): void {
        // Add code to cleanup control if necessary
    }
}

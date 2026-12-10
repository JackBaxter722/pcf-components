import { IInputs, IOutputs } from "./generated/ManifestTypes";
import * as React from "react";
import { CompoundButton as FluentCompoundButton, CompoundButtonProps } from "@fluentui/react-components";

export class CompoundButton implements ComponentFramework.ReactControl<IInputs, IOutputs> {
    private context: ComponentFramework.Context<IInputs>;

    constructor() {
        // Empty
    }

    public init(context: ComponentFramework.Context<IInputs>, notifyOutputChanged: () => void): void {
        this.context = context;
    }

    public updateView(context: ComponentFramework.Context<IInputs>): React.ReactElement {
        this.context = context;
        return React.createElement<CompoundButtonProps>(
            FluentCompoundButton,
            {
                appearance: context.parameters.Appearance.raw ?? "secondary",
                shape: context.parameters.Shape.raw ?? "rounded",
                size: context.parameters.Size.raw ?? "medium",
                disabled: context.parameters.Disabled.raw === true || context.mode.isControlDisabled,
                disabledFocusable: context.parameters.DisabledFocusable.raw === true,
                secondaryContent: context.parameters.SecondaryContent.raw ?? undefined,
                onClick: () => this.context.events.OnSelect(),
            },
            context.parameters.Label.raw ?? "",
        );
    }

    public getOutputs(): IOutputs {
        return {};
    }

    public destroy(): void {
        // Add code to cleanup control if necessary
    }
}

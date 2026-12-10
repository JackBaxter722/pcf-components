import { IInputs, IOutputs } from "./generated/ManifestTypes";
import * as React from "react";
import { ToggleButton as FluentToggleButton, ToggleButtonProps } from "@fluentui/react-components";

export class ToggleButton implements ComponentFramework.ReactControl<IInputs, IOutputs> {
    private notifyOutputChanged: () => void;
    private context: ComponentFramework.Context<IInputs>;
    private checked = false;

    constructor() {
        // Empty
    }

    public init(context: ComponentFramework.Context<IInputs>, notifyOutputChanged: () => void): void {
        this.notifyOutputChanged = notifyOutputChanged;
        this.context = context;
        this.checked = context.parameters.Checked.raw === true;
    }

    public updateView(context: ComponentFramework.Context<IInputs>): React.ReactElement {
        this.context = context;
        this.checked = context.parameters.Checked.raw === true;
        return React.createElement<ToggleButtonProps>(
            FluentToggleButton,
            {
                appearance: context.parameters.Appearance.raw ?? "secondary",
                shape: context.parameters.Shape.raw ?? "rounded",
                size: context.parameters.Size.raw ?? "medium",
                checked: this.checked,
                isAccessible: context.parameters.IsAccessible.raw === true,
                disabled: context.parameters.Disabled.raw === true || context.mode.isControlDisabled,
                disabledFocusable: context.parameters.DisabledFocusable.raw === true,
                onClick: () => {
                    this.checked = !this.checked;
                    this.context.events.OnChange();
                    this.notifyOutputChanged();
                },
            },
            context.parameters.Label.raw ?? "",
        );
    }

    public getOutputs(): IOutputs {
        return { Checked: this.checked };
    }

    public destroy(): void {
        // Add code to cleanup control if necessary
    }
}

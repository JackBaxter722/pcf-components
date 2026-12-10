import { IInputs, IOutputs } from "./generated/ManifestTypes";
import * as React from "react";
import { SplitButton as FluentSplitButton, SplitButtonProps } from "@fluentui/react-components";

export class SplitButton implements ComponentFramework.ReactControl<IInputs, IOutputs> {
    private notifyOutputChanged: () => void;
    private context: ComponentFramework.Context<IInputs>;
    private open = false;

    constructor() {
        // Empty
    }

    public init(context: ComponentFramework.Context<IInputs>, notifyOutputChanged: () => void): void {
        this.notifyOutputChanged = notifyOutputChanged;
        this.context = context;
    }

    public updateView(context: ComponentFramework.Context<IInputs>): React.ReactElement {
        this.context = context;
        const disabled = context.parameters.Disabled.raw === true || context.mode.isControlDisabled;
        const disabledFocusable = context.parameters.DisabledFocusable.raw === true;
        const appearance = context.parameters.Appearance.raw ?? "secondary";
        const shape = context.parameters.Shape.raw ?? "rounded";
        const size = context.parameters.Size.raw ?? "medium";

        return React.createElement<SplitButtonProps>(FluentSplitButton, {
            appearance,
            shape,
            size,
            disabled,
            disabledFocusable,
            menuButton: {
                onClick: () => {
                    this.open = !this.open;
                    this.context.events.OnOpenChange();
                    this.notifyOutputChanged();
                },
            },
            primaryActionButton: {
                onClick: () => this.context.events.OnSelect(),
                children: context.parameters.Label.raw ?? "",
            },
        });
    }

    public getOutputs(): IOutputs {
        return { Open: this.open };
    }

    public destroy(): void {
        // Add code to cleanup control if necessary
    }
}

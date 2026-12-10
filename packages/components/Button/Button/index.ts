import { IInputs, IOutputs } from "./generated/ManifestTypes";
import * as React from "react";
import { Button as FluentButton, ButtonProps } from "@fluentui/react-components";

export class Button implements ComponentFramework.ReactControl<IInputs, IOutputs> {
    private notifyOutputChanged: () => void;
    private context: ComponentFramework.Context<IInputs>;

    constructor() {
        // Empty
    }

    public init(
        context: ComponentFramework.Context<IInputs>,
        notifyOutputChanged: () => void,
    ): void {
        this.notifyOutputChanged = notifyOutputChanged;
        this.context = context;
    }

    public updateView(context: ComponentFramework.Context<IInputs>): React.ReactElement {
        this.context = context;
        const appearance = context.parameters.Appearance.raw ?? "secondary";
        const shape = context.parameters.Shape.raw ?? "rounded";
        const size = context.parameters.Size.raw ?? "medium";
        return React.createElement<ButtonProps>(
            FluentButton,
            {
                appearance,
                shape,
                size,
                disabled: context.parameters.Disabled.raw === true || context.mode.isControlDisabled,
                disabledFocusable: context.parameters.DisabledFocusable.raw === true,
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

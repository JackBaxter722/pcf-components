import { IInputs, IOutputs } from "./generated/ManifestTypes";
import * as React from "react";
import { MenuButton as FluentMenuButton, MenuButtonProps } from "@fluentui/react-components";

export class MenuButton implements ComponentFramework.ReactControl<IInputs, IOutputs> {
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
        return React.createElement<MenuButtonProps>(
            FluentMenuButton,
            {
                appearance: context.parameters.Appearance.raw ?? "secondary",
                shape: context.parameters.Shape.raw ?? "rounded",
                size: context.parameters.Size.raw ?? "medium",
                disabled: context.parameters.Disabled.raw === true || context.mode.isControlDisabled,
                disabledFocusable: context.parameters.DisabledFocusable.raw === true,
                onClick: () => {
                    this.open = !this.open;
                    this.context.events.OnOpenChange();
                    this.notifyOutputChanged();
                },
            },
            context.parameters.Label.raw ?? "",
        );
    }

    public getOutputs(): IOutputs {
        return { Open: this.open };
    }

    public destroy(): void {
        // Add code to cleanup control if necessary
    }
}

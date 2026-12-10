import { IInputs, IOutputs } from "./generated/ManifestTypes";
import * as React from "react";
import { SizeTracker, withSizeReporting } from "../../../core/size";
import { Button as FluentButton } from "@fluentui/react-components";

export class Button implements ComponentFramework.ReactControl<IInputs, IOutputs> {
    private notifyOutputChanged: () => void;
    private context: ComponentFramework.Context<IInputs>;

    private readonly size = new SizeTracker(() => this.notifyOutputChanged());

    constructor() {
        // Empty
    }

    public init(
        context: ComponentFramework.Context<IInputs>,
        notifyOutputChanged: () => void,
    ): void {
        this.notifyOutputChanged = notifyOutputChanged;
        this.size.attach(context);
        this.context = context;
    }

    public updateView(context: ComponentFramework.Context<IInputs>): React.ReactElement {
        this.context = context;
        const appearance = context.parameters.Appearance.raw ?? "secondary";
        const shape = context.parameters.Shape.raw ?? "rounded";
        return withSizeReporting(this.size, React.createElement(
            FluentButton,
            {
                appearance,
                shape,
                disabled: context.parameters.Disabled.raw === true || context.mode.isControlDisabled,
                onClick: () => this.context.events.OnSelect(),
            },
            context.parameters.Label.raw ?? "",
        ));
    }

    public getOutputs(): IOutputs {
        return { ...this.size.outputs() };
    }

    public destroy(): void {
        // Add code to cleanup control if necessary
    }
}

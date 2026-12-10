import { IInputs, IOutputs } from "./generated/ManifestTypes";
import * as React from "react";
import { Label as FluentLabel, LabelProps } from "@fluentui/react-components";

export class Label implements ComponentFramework.ReactControl<IInputs, IOutputs> {
    constructor() {
        // Empty
    }

    public init(context: ComponentFramework.Context<IInputs>, notifyOutputChanged: () => void): void {
        // Empty
    }

    public updateView(context: ComponentFramework.Context<IInputs>): React.ReactElement {
        return React.createElement<LabelProps>(
            FluentLabel,
            {
                size: context.parameters.Size.raw ?? "medium",
                weight: context.parameters.Weight.raw ?? "regular",
                disabled: context.parameters.Disabled.raw === true,
                required: context.parameters.Required.raw === true,
            },
            context.parameters.Content.raw ?? "",
        );
    }

    public getOutputs(): IOutputs {
        return {};
    }

    public destroy(): void {
        // Add code to cleanup control if necessary
    }
}

import { IInputs, IOutputs } from "./generated/ManifestTypes";
import * as React from "react";
import { InfoLabel as FluentInfoLabel, InfoLabelProps } from "@fluentui/react-components";

export class InfoLabel implements ComponentFramework.ReactControl<IInputs, IOutputs> {
    constructor() {
        // Empty
    }

    public init(context: ComponentFramework.Context<IInputs>, notifyOutputChanged: () => void): void {
        // Empty
    }

    public updateView(context: ComponentFramework.Context<IInputs>): React.ReactElement {
        return React.createElement<InfoLabelProps>(
            FluentInfoLabel,
            {
                size: context.parameters.Size.raw ?? "medium",
                required: context.parameters.Required.raw === true,
                info: context.parameters.Info.raw ?? undefined,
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

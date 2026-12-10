import { IInputs, IOutputs } from "./generated/ManifestTypes";
import * as React from "react";
import { PresenceBadge as FluentPresenceBadge, PresenceBadgeProps } from "@fluentui/react-components";

export class PresenceBadge implements ComponentFramework.ReactControl<IInputs, IOutputs> {
    constructor() {
        // Empty
    }

    public init(context: ComponentFramework.Context<IInputs>, notifyOutputChanged: () => void): void {
        // Empty
    }

    public updateView(context: ComponentFramework.Context<IInputs>): React.ReactElement {
        return React.createElement<PresenceBadgeProps>(FluentPresenceBadge, {
            status: context.parameters.Status.raw ?? "available",
            outOfOffice: context.parameters.OutOfOffice.raw === true,
            size: context.parameters.Size.raw ?? "medium",
        });
    }

    public getOutputs(): IOutputs {
        return {};
    }

    public destroy(): void {
        // Add code to cleanup control if necessary
    }
}

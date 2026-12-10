import { IInputs, IOutputs } from "./generated/ManifestTypes";
import * as React from "react";
import { Badge as FluentBadge, BadgeProps } from "@fluentui/react-components";

export class Badge implements ComponentFramework.ReactControl<IInputs, IOutputs> {
    constructor() {
        // Empty
    }

    public init(context: ComponentFramework.Context<IInputs>, notifyOutputChanged: () => void): void {
        // Empty
    }

    public updateView(context: ComponentFramework.Context<IInputs>): React.ReactElement {
        return React.createElement<BadgeProps>(
            FluentBadge,
            {
                appearance: context.parameters.Appearance.raw ?? "filled",
                color: context.parameters.Color.raw ?? "brand",
                shape: context.parameters.Shape.raw ?? "circular",
                size: context.parameters.Size.raw ?? "medium",
            },
            context.parameters.Label.raw ?? undefined,
        );
    }

    public getOutputs(): IOutputs {
        return {};
    }

    public destroy(): void {
        // Add code to cleanup control if necessary
    }
}

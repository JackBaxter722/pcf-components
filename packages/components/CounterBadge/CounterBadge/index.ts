import { IInputs, IOutputs } from "./generated/ManifestTypes";
import * as React from "react";
import { CounterBadge as FluentCounterBadge, CounterBadgeProps } from "@fluentui/react-components";

export class CounterBadge implements ComponentFramework.ReactControl<IInputs, IOutputs> {
    constructor() {
        // Empty
    }

    public init(context: ComponentFramework.Context<IInputs>, notifyOutputChanged: () => void): void {
        // Empty
    }

    public updateView(context: ComponentFramework.Context<IInputs>): React.ReactElement {
        return React.createElement<CounterBadgeProps>(FluentCounterBadge, {
            count: context.parameters.Count.raw ?? 0,
            appearance: context.parameters.Appearance.raw ?? "filled",
            color: context.parameters.Color.raw ?? "brand",
            shape: context.parameters.Shape.raw ?? "circular",
            dot: context.parameters.Dot.raw === true,
            showZero: context.parameters.ShowZero.raw === true,
            overflowCount: context.parameters.OverflowCount.raw ?? 99,
        });
    }

    public getOutputs(): IOutputs {
        return {};
    }

    public destroy(): void {
        // Add code to cleanup control if necessary
    }
}

import { IInputs, IOutputs } from "./generated/ManifestTypes";
import * as React from "react";
import { SizeTracker, withSizeReporting } from "../../../core/size";
import { BadgeView } from "./Badge";

export class Badge implements ComponentFramework.ReactControl<IInputs, IOutputs> {
    private notifyOutputChanged: () => void;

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
    }

    public updateView(context: ComponentFramework.Context<IInputs>): React.ReactElement {
        const appearance = context.parameters.Appearance.raw ?? "filled";
        const color = context.parameters.Color.raw ?? "brand";
        const shape = context.parameters.Shape.raw ?? "circular";
        const size = context.parameters.Size.raw ?? "medium";

        return withSizeReporting(this.size, React.createElement(BadgeView, {
            content: context.parameters.Content.raw ?? undefined,
            appearance,
            color,
            shape,
            size,
        }));
    }

    public getOutputs(): IOutputs {
        return { ...this.size.outputs() };
    }

    public destroy(): void {
        // Add code to cleanup control if necessary
    }
}

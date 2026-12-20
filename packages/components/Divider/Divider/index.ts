import { IInputs, IOutputs } from "./generated/ManifestTypes";
import * as React from "react";
import { SizeTracker, withSizeReporting } from "../../../core/size";
import { DividerView } from "./Divider";

export class Divider implements ComponentFramework.ReactControl<IInputs, IOutputs> {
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
        const alignContent = context.parameters.AlignContent.raw ?? "center";
        const appearance = context.parameters.Appearance.raw ?? "default";

        return withSizeReporting(this.size, React.createElement(DividerView, {
            content: context.parameters.Content.raw ?? undefined,
            alignContent,
            appearance,
            vertical: context.parameters.Vertical.raw === true,
            inset: context.parameters.Inset.raw === true,
        }));
    }

    public getOutputs(): IOutputs {
        return { ...this.size.outputs() };
    }

    public destroy(): void {
        // Add code to cleanup control if necessary
    }
}

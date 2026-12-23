import { IInputs, IOutputs } from "./generated/ManifestTypes";
import * as React from "react";
import { SizeTracker, withSizeReporting } from "../../../core/size";
import { KPITileView, KPITileSize, TrendDirection, TrendSentiment } from "./KPITile";

export class KPITile implements ComponentFramework.ReactControl<IInputs, IOutputs> {
    private notifyOutputChanged: () => void;
    private context: ComponentFramework.Context<IInputs>;
    private readonly size = new SizeTracker(() => this.notifyOutputChanged());

    constructor() {
        // Empty
    }

    public init(context: ComponentFramework.Context<IInputs>, notifyOutputChanged: () => void): void {
        this.notifyOutputChanged = notifyOutputChanged;
        this.context = context;
        this.size.attach(context);
    }

    public updateView(context: ComponentFramework.Context<IInputs>): React.ReactElement {
        this.context = context;
        const p = context.parameters;
        const size: KPITileSize = p.Size.raw ?? "medium";
        const trendDirection: TrendDirection = p.TrendDirection.raw ?? "flat";
        const trendSentiment: TrendSentiment = p.TrendSentiment.raw ?? "neutral";

        return withSizeReporting(
            this.size,
            React.createElement(KPITileView, {
                iconName: p.IconName.raw,
                label: p.Label.raw ?? "",
                value: p.Value.raw ?? "",
                description: p.Description.raw,
                trendValue: p.TrendValue.raw,
                trendDirection,
                trendSentiment,
                size,
                clickable: p.Clickable.raw === true,
                onSelect: () => this.context.events.OnSelect(),
            }),
        );
    }

    public getOutputs(): IOutputs {
        return {
            ...this.size.outputs(),
        };
    }

    public destroy(): void {
        // Add code to cleanup control if necessary
    }
}

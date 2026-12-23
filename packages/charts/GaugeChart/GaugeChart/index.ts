import { IInputs, IOutputs } from "./generated/ManifestTypes";
import * as React from "react";
import type { GaugeChartProps, GaugeChartSegment, GaugeValueFormat, GaugeChartVariant } from "@fluentui/react-charts";
import { readCategoryDataset } from "../../../core/chartData";
import { SizeTracker, withSizeReporting } from "../../../core/size";
import { GaugeChartView } from "./GaugeChart";

export class GaugeChart implements ComponentFramework.ReactControl<IInputs, IOutputs> {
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
        const params = context.parameters;
        const mode = context.mode;
        const height = params.Height.raw && params.Height.raw > 0 ? params.Height.raw : mode.allocatedHeight > 0 ? mode.allocatedHeight : undefined;
        const width = params.Width.raw && params.Width.raw > 0 ? params.Width.raw : mode.allocatedWidth > 0 ? mode.allocatedWidth : undefined;

        const points = readCategoryDataset(params.Segments);
        const segments: GaugeChartSegment[] = points.map((p) => ({
            legend: p.category,
            size: p.value,
            color: p.color,
        }));

        const chartProps: GaugeChartProps = {
            chartTitle: params.Title.raw ?? undefined,
            height,
            width,
            chartValue: params.ChartValue.raw ?? 0,
            segments,
            minValue: params.MinValue.raw ?? undefined,
            maxValue: params.MaxValue.raw && params.MaxValue.raw > 0 ? params.MaxValue.raw : undefined,
            sublabel: params.Sublabel.raw ?? undefined,
            hideMinMax: params.HideMinMax.raw === true,
            chartValueFormat: (params.ChartValueFormat.raw ?? "percentage") as GaugeValueFormat,
            hideLegend: params.HideLegend.raw === true,
            hideTooltip: params.HideTooltip.raw === true,
            culture: params.Culture.raw ?? undefined,
            variant: (params.Variant.raw === "singleSegment" ? "single-segment" : "multiple-segments") as GaugeChartVariant,
            enableGradient: params.EnableGradient.raw === true,
            roundCorners: params.RoundCorners.raw === true,
        };

        return withSizeReporting(this.size, React.createElement(GaugeChartView, { chartProps, remountKey: 0 }));
    }

    public getOutputs(): IOutputs {
        return this.size.outputs();
    }

    public destroy(): void {
        // Add code to cleanup control if necessary
    }
}

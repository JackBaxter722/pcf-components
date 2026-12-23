import { IInputs, IOutputs } from "./generated/ManifestTypes";
import * as React from "react";
import { HorizontalBarChartVariant } from "@fluentui/react-charts";
import type { HorizontalBarChartProps, ChartProps, ChartDataPoint } from "@fluentui/react-charts";
import { GroupedSeriesPoint, readGroupedCategoryDataset } from "../../../core/chartData";
import { InputEventChannel } from "../../../core/inputEvent";
import { SizeTracker, withSizeReporting } from "../../../core/size";
import { InputEvents } from "./ManifestConstants";
import { HorizontalBarChartView } from "./HorizontalBarChart";

const VARIANTS: Record<string, HorizontalBarChartVariant> = {
    partToWhole: HorizontalBarChartVariant.PartToWhole,
    absoluteScale: HorizontalBarChartVariant.AbsoluteScale,
};

export class HorizontalBarChart implements ComponentFramework.ReactControl<IInputs, IOutputs> {
    private notifyOutputChanged: () => void;
    private context: ComponentFramework.Context<IInputs>;
    private readonly size = new SizeTracker(() => this.notifyOutputChanged());
    private selectedKey = "";
    private selectedCategory = "";
    private selectedSeries = "";
    private selectedValue: number | undefined;
    private eventName = "";
    private eventKey = "";
    private eventValue = "";
    private readonly channel = new InputEventChannel({
        [InputEvents.ClearSelection]: () => {
            this.selectedKey = this.selectedCategory = this.selectedSeries = "";
            this.selectedValue = undefined;
            this.eventName = "ClearSelection";
            this.eventKey = this.eventValue = "";
            this.notifyOutputChanged();
        },
    });

    constructor() {
        // Empty
    }

    public init(
        context: ComponentFramework.Context<IInputs>,
        notifyOutputChanged: () => void,
    ): void {
        this.notifyOutputChanged = notifyOutputChanged;
        this.context = context;
        this.size.attach(context);
    }

    private selectSegment(category: string, p: GroupedSeriesPoint): void {
        this.selectedKey = p.key;
        this.selectedCategory = category;
        this.selectedSeries = p.series;
        this.selectedValue = p.value;
        this.eventName = "SegmentSelect";
        this.eventKey = p.key;
        this.eventValue = String(p.value);
        this.notifyOutputChanged();
        this.context.events.OnSelect();
    }

    public updateView(context: ComponentFramework.Context<IInputs>): React.ReactElement {
        this.context = context;
        const params = context.parameters;
        this.channel.process(params.InputEvent.raw);

        const mode = context.mode;
        const width = params.Width.raw && params.Width.raw > 0 ? params.Width.raw : mode.allocatedWidth > 0 ? mode.allocatedWidth : undefined;

        const groups = readGroupedCategoryDataset(params.Items);
        const data: ChartProps[] = groups.map((g) => {
            const total = g.series.reduce((sum, p) => sum + p.value, 0);
            return {
                chartTitle: g.category,
                // The chart only dispatches onClick from chartData[0] (its row-level click handler),
                // so only the first segment's onClick is wired; the rest are unreachable by design.
                chartData: g.series.map(
                    (p, index): ChartDataPoint => ({
                        legend: p.series,
                        data: p.value,
                        color: p.color,
                        horizontalBarChartdata: { x: p.value, total },
                        onClick: index === 0 ? () => this.selectSegment(g.category, p) : undefined,
                    }),
                ),
            };
        });

        const chartProps: HorizontalBarChartProps = {
            data,
            width,
            variant: VARIANTS[params.Variant.raw ?? "partToWhole"] ?? HorizontalBarChartVariant.PartToWhole,
            barHeight: params.BarHeight.raw && params.BarHeight.raw > 0 ? params.BarHeight.raw : undefined,
            hideLabels: params.HideLabels.raw === true,
            hideTooltip: params.HideTooltip.raw === true,
            showLegendForSinglePointBar: params.ShowLegendForSinglePointBar.raw === true,
            culture: params.Culture.raw ?? undefined,
        };

        return withSizeReporting(this.size, React.createElement(HorizontalBarChartView, { chartProps, remountKey: 0 }));
    }

    public getOutputs(): IOutputs {
        return {
            ...this.size.outputs(),
            SelectedKey: this.selectedKey,
            SelectedCategory: this.selectedCategory,
            SelectedSeries: this.selectedSeries,
            SelectedValue: this.selectedValue,
            EventName: this.eventName,
            EventKey: this.eventKey,
            EventValue: this.eventValue,
        };
    }

    public destroy(): void {
        // Add code to cleanup control if necessary
    }
}

import { IInputs, IOutputs } from "./generated/ManifestTypes";
import * as React from "react";
import type {
    VerticalStackedBarChartProps,
    VerticalStackedChartProps,
    VSChartDataPoint,
} from "@fluentui/react-charts";
import {
    GroupedSeriesPoint,
    buildCartesianProps,
    readCartesianInputs,
    readGroupedCategoryDataset,
} from "../../../core/chartData";
import { InputEventChannel } from "../../../core/inputEvent";
import { SizeTracker, withSizeReporting } from "../../../core/size";
import { InputEvents } from "./ManifestConstants";
import { VerticalStackedBarChartView } from "./VerticalStackedBarChart";

interface TaggedVSChartDataPoint extends VSChartDataPoint {
    __itemKey: string;
}

function isSinglePoint(data: VerticalStackedChartProps | VSChartDataPoint): data is TaggedVSChartDataPoint {
    return !("chartData" in data);
}

export class VerticalStackedBarChart implements ComponentFramework.ReactControl<IInputs, IOutputs> {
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

    private onBarClick(_event: React.MouseEvent<SVGElement>, data: VerticalStackedChartProps | VSChartDataPoint): void {
        if (isSinglePoint(data)) {
            this.selectedKey = data.__itemKey;
            this.selectedSeries = data.legend;
            this.selectedValue = typeof data.data === "number" ? data.data : Number(data.data);
        } else {
            this.selectedKey = "";
            this.selectedSeries = "";
            this.selectedValue = undefined;
        }
        this.selectedCategory = String((data as VerticalStackedChartProps).xAxisPoint ?? this.selectedCategory);
        this.eventName = "BarSelect";
        this.eventKey = this.selectedKey;
        this.eventValue = this.selectedValue !== undefined ? String(this.selectedValue) : "";
        this.notifyOutputChanged();
        this.context.events.OnSelect();
    }

    public updateView(context: ComponentFramework.Context<IInputs>): React.ReactElement {
        this.context = context;
        const params = context.parameters;
        this.channel.process(params.InputEvent.raw);

        const inputs = readCartesianInputs(params);
        const mode = context.mode;
        if (!(inputs.height && inputs.height > 0) && mode.allocatedHeight > 0) inputs.height = mode.allocatedHeight;
        if (!(inputs.width && inputs.width > 0) && mode.allocatedWidth > 0) inputs.width = mode.allocatedWidth;

        const groups = readGroupedCategoryDataset(params.Items);
        const data: VerticalStackedChartProps[] = groups.map((g) => ({
            xAxisPoint: g.category,
            chartData: g.series.map(
                (p: GroupedSeriesPoint): TaggedVSChartDataPoint => ({
                    data: p.value,
                    legend: p.series,
                    color: p.color,
                    __itemKey: p.key,
                }),
            ),
        }));

        const chartProps: VerticalStackedBarChartProps = {
            ...buildCartesianProps(inputs),
            data,
            chartTitle: inputs.title ?? undefined,
            hideLabels: params.HideLabels.raw === true,
            enableGradient: params.EnableGradient.raw === true,
            roundCorners: params.RoundCorners.raw === true,
            isCalloutForStack: params.IsCalloutForStack.raw === true,
            barCornerRadius: params.BarCornerRadius.raw && params.BarCornerRadius.raw > 0 ? params.BarCornerRadius.raw : undefined,
            barGapMax: params.BarGapMax.raw && params.BarGapMax.raw > 0 ? params.BarGapMax.raw : undefined,
            onBarClick: (event, d) => this.onBarClick(event, d),
        };

        return withSizeReporting(
            this.size,
            React.createElement(VerticalStackedBarChartView, { chartProps, remountKey: 0 }),
        );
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

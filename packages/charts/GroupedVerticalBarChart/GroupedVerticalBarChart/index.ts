import { IInputs, IOutputs } from "./generated/ManifestTypes";
import * as React from "react";
import type { GroupedVerticalBarChartProps, GroupedVerticalBarChartData, GVBarChartSeriesPoint } from "@fluentui/react-charts";
import {
    GroupedSeriesPoint,
    buildCartesianProps,
    readCartesianInputs,
    readGroupedCategoryDataset,
} from "../../../core/chartData";
import { InputEventChannel } from "../../../core/inputEvent";
import { SizeTracker, withSizeReporting } from "../../../core/size";
import { InputEvents } from "./ManifestConstants";
import { GroupedVerticalBarChartView } from "./GroupedVerticalBarChart";

export class GroupedVerticalBarChart implements ComponentFramework.ReactControl<IInputs, IOutputs> {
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

    private selectBar(category: string, p: GroupedSeriesPoint): void {
        this.selectedKey = p.key;
        this.selectedCategory = category;
        this.selectedSeries = p.series;
        this.selectedValue = p.value;
        this.eventName = "BarSelect";
        this.eventKey = p.key;
        this.eventValue = String(p.value);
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
        const data: GroupedVerticalBarChartData[] = groups.map((g) => ({
            name: g.category,
            series: g.series.map(
                (p): GVBarChartSeriesPoint => ({
                    key: p.key,
                    legend: p.series,
                    data: p.value,
                    color: p.color,
                    onClick: () => this.selectBar(g.category, p),
                }),
            ),
        }));

        const chartProps: GroupedVerticalBarChartProps = {
            ...buildCartesianProps(inputs),
            data,
            chartTitle: inputs.title ?? undefined,
            hideLabels: params.HideLabels.raw === true,
            roundCorners: params.RoundCorners.raw === true,
            isCalloutForStack: params.IsCalloutForStack.raw === true,
        };

        return withSizeReporting(
            this.size,
            React.createElement(GroupedVerticalBarChartView, { chartProps, remountKey: 0 }),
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

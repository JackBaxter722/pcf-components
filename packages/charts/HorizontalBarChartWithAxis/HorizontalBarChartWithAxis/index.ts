import { IInputs, IOutputs } from "./generated/ManifestTypes";
import * as React from "react";
import type { HorizontalBarChartWithAxisProps, HorizontalBarChartWithAxisDataPoint } from "@fluentui/react-charts";
import {
    CategoryPoint,
    buildCartesianProps,
    readCartesianInputs,
    readCategoryDataset,
} from "../../../core/chartData";
import { InputEventChannel } from "../../../core/inputEvent";
import { SizeTracker, withSizeReporting } from "../../../core/size";
import { InputEvents } from "./ManifestConstants";
import { HorizontalBarChartWithAxisView } from "./HorizontalBarChartWithAxis";

export class HorizontalBarChartWithAxis implements ComponentFramework.ReactControl<IInputs, IOutputs> {
    private notifyOutputChanged: () => void;
    private context: ComponentFramework.Context<IInputs>;
    private readonly size = new SizeTracker(() => this.notifyOutputChanged());
    private selectedKey = "";
    private selectedCategory = "";
    private selectedValue: number | undefined;
    private eventName = "";
    private eventKey = "";
    private eventValue = "";
    private readonly channel = new InputEventChannel({
        [InputEvents.ClearSelection]: () => {
            this.selectedKey = this.selectedCategory = "";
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

    private selectBar(p: CategoryPoint): void {
        this.selectedKey = p.key;
        this.selectedCategory = p.category;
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

        const points = readCategoryDataset(params.Bars);
        const data: HorizontalBarChartWithAxisDataPoint[] = points.map((p) => ({
            x: p.value,
            y: p.category,
            legend: p.category,
            color: p.color,
            onClick: () => this.selectBar(p),
        }));

        const chartProps: HorizontalBarChartWithAxisProps = {
            ...buildCartesianProps(inputs),
            data,
            chartTitle: inputs.title ?? undefined,
            hideLabels: params.HideLabels.raw === true,
            enableGradient: params.EnableGradient.raw === true,
            roundCorners: params.RoundCorners.raw === true,
            barHeight: params.BarHeight.raw && params.BarHeight.raw > 0 ? params.BarHeight.raw : undefined,
        };

        return withSizeReporting(
            this.size,
            React.createElement(HorizontalBarChartWithAxisView, { chartProps, remountKey: 0 }),
        );
    }

    public getOutputs(): IOutputs {
        return {
            ...this.size.outputs(),
            SelectedKey: this.selectedKey,
            SelectedCategory: this.selectedCategory,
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

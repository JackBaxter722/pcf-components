import { IInputs, IOutputs } from "./generated/ManifestTypes";
import * as React from "react";
import type { DonutChartProps, ChartProps, ChartDataPoint } from "@fluentui/react-charts";
import { CategoryPoint, readCategoryDataset } from "../../../core/chartData";
import { InputEventChannel } from "../../../core/inputEvent";
import { SizeTracker, withSizeReporting } from "../../../core/size";
import { InputEvents } from "./ManifestConstants";
import { DonutChartView } from "./DonutChart";

export class DonutChart implements ComponentFramework.ReactControl<IInputs, IOutputs> {
    private notifyOutputChanged: () => void;
    private context: ComponentFramework.Context<IInputs>;
    private readonly size = new SizeTracker(() => this.notifyOutputChanged());
    private selectedKey = "";
    private selectedLegend = "";
    private selectedValue: number | undefined;
    private eventName = "";
    private eventKey = "";
    private eventValue = "";
    private readonly channel = new InputEventChannel({
        [InputEvents.ClearSelection]: () => {
            this.selectedKey = this.selectedLegend = "";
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

    private selectArc(p: CategoryPoint): void {
        this.selectedKey = p.key;
        this.selectedLegend = p.category;
        this.selectedValue = p.value;
        this.eventName = "ArcSelect";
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
        const height = params.Height.raw && params.Height.raw > 0 ? params.Height.raw : mode.allocatedHeight > 0 ? mode.allocatedHeight : undefined;
        const width = params.Width.raw && params.Width.raw > 0 ? params.Width.raw : mode.allocatedWidth > 0 ? mode.allocatedWidth : undefined;

        const points = readCategoryDataset(params.Arcs);
        const chartData: ChartDataPoint[] = points.map((p) => ({
            legend: p.category,
            data: p.value,
            color: p.color,
            onClick: () => this.selectArc(p),
        }));
        const data: ChartProps = { chartTitle: params.Title.raw ?? undefined, chartData };

        const chartProps: DonutChartProps = {
            data,
            height,
            width,
            innerRadius: params.InnerRadius.raw && params.InnerRadius.raw > 0 ? params.InnerRadius.raw : undefined,
            valueInsideDonut: params.ValueInsideDonut.raw ?? undefined,
            showLabelsInPercent: params.ShowLabelsInPercent.raw === true,
            hideLabels: params.HideLabels.raw === true,
            hideLegend: params.HideLegend.raw === true,
            hideTooltip: params.HideTooltip.raw === true,
            culture: params.Culture.raw ?? undefined,
            roundCorners: params.RoundCorners.raw === true,
            order: params.Order.raw === "sorted" ? "sorted" : "default",
        };

        return withSizeReporting(this.size, React.createElement(DonutChartView, { chartProps, remountKey: 0 }));
    }

    public getOutputs(): IOutputs {
        return {
            ...this.size.outputs(),
            SelectedKey: this.selectedKey,
            SelectedLegend: this.selectedLegend,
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

import { IInputs, IOutputs } from "./generated/ManifestTypes";
import * as React from "react";
import { FluentProvider, webLightTheme } from "@fluentui/react-components";
import { LineChart as FluentLineChart } from "@fluentui/react-charts";
import type { LineChartPoints, LineChartProps } from "@fluentui/react-charts";
import {
    ChartPoint,
    buildCartesianProps,
    formatX,
    readCartesianInputs,
    readChartDataset,
} from "../../../core/chartData";
import { InputEventChannel } from "../../../core/inputEvent";
import { SizeTracker, withSizeReporting } from "../../../core/size";
import { InputEvents } from "./ManifestConstants";

const CURVES = { natural: "natural", step: "step", stepafter: "stepAfter", stepbefore: "stepBefore" } as const;
const MODES = { lines: "lines", linesandmarkers: "lines+markers", markers: "markers" } as const;

export class LineChart implements ComponentFramework.ReactControl<IInputs, IOutputs> {
    private notifyOutputChanged: () => void;
    private context: ComponentFramework.Context<IInputs>;
    private readonly size = new SizeTracker(() => this.notifyOutputChanged());
    private remountKey = 0;
    private selectedSeries = "";
    private selectedKey = "";
    private selectedX = "";
    private selectedY: number | undefined;
    private eventName = "";
    private eventKey = "";
    private eventValue = "";
    private readonly channel = new InputEventChannel({
        [InputEvents.ClearSelection]: () => {
            this.remountKey++;
            this.selectedSeries = this.selectedKey = this.selectedX = "";
            this.selectedY = undefined;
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

    private raise(): void {
        this.notifyOutputChanged();
        this.context.events.OnSelect();
    }

    private selectLegend(selected: string | string[] | null): void {
        const series = Array.isArray(selected) ? (selected[selected.length - 1] ?? "") : (selected ?? "");
        this.selectedSeries = series;
        this.selectedKey = this.selectedX = "";
        this.selectedY = undefined;
        this.eventName = "LegendSelect";
        this.eventKey = this.eventValue = series;
        this.raise();
    }

    private selectLine(series: string): void {
        this.selectedSeries = series;
        this.selectedKey = this.selectedX = "";
        this.selectedY = undefined;
        this.eventName = "LineSelect";
        this.eventKey = this.eventValue = series;
        this.raise();
    }

    private selectPoint(p: ChartPoint): void {
        this.selectedSeries = p.series;
        this.selectedKey = p.key;
        this.selectedX = formatX(p.x);
        this.selectedY = p.y;
        this.eventName = "PointSelect";
        this.eventKey = p.key;
        this.eventValue = String(p.y);
        this.raise();
    }

    public updateView(context: ComponentFramework.Context<IInputs>): React.ReactElement {
        this.context = context;
        const params = context.parameters;
        this.channel.process(params.InputEvent.raw);

        const inputs = readCartesianInputs(params);
        const mode = context.mode;
        if (!(inputs.height && inputs.height > 0) && mode.allocatedHeight > 0) inputs.height = mode.allocatedHeight;
        if (!(inputs.width && inputs.width > 0) && mode.allocatedWidth > 0) inputs.width = mode.allocatedWidth;

        const { series } = readChartDataset(params.Points);
        // Any lineOptions.curve (even "linear") switches the chart to its path renderer, whose markers
        // have no click handler, so the curve is only set when a non-linear curve was asked for.
        const curveName = params.Curve.raw ?? "linear";
        const lineOptions = {
            curve: curveName === "linear" ? undefined : CURVES[curveName],
            mode: MODES[params.LineMode.raw ?? "lines"],
        };
        const lineChartData: LineChartPoints[] = series.map((s) => ({
            legend: s.legend,
            color: s.color,
            lineOptions,
            onLegendClick: (selected) => this.selectLegend(selected),
            onLineClick: () => this.selectLine(s.legend),
            data: s.points.map((p) => ({
                x: p.x,
                y: p.y,
                xAxisCalloutData: p.xLabel,
                onDataPointClick: () => this.selectPoint(p),
            })),
        }));

        const chartProps: LineChartProps = {
            ...buildCartesianProps(inputs),
            data: { chartTitle: inputs.title ?? undefined, lineChartData },
            allowMultipleShapesForPoints: params.AllowMultipleShapes.raw === true,
            enablePerfOptimization: params.EnablePerfOptimization.raw === true,
        };

        return withSizeReporting(
            this.size,
            React.createElement(
                FluentProvider,
                { theme: webLightTheme, style: { background: "transparent", width: "100%", minWidth: 0 } },
                React.createElement(FluentLineChart, { key: this.remountKey, ...chartProps }),
            ),
        );
    }

    public getOutputs(): IOutputs {
        return {
            ...this.size.outputs(),
            SelectedSeries: this.selectedSeries,
            SelectedKey: this.selectedKey,
            SelectedX: this.selectedX,
            SelectedY: this.selectedY,
            EventName: this.eventName,
            EventKey: this.eventKey,
            EventValue: this.eventValue,
        };
    }

    public destroy(): void {
        // Add code to cleanup control if necessary
    }
}

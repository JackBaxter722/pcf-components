import { IInputs, IOutputs } from "./generated/ManifestTypes";
import * as React from "react";
import { resolveSteps, StepItem, StepperView } from "./Stepper";

type DataSet = ComponentFramework.PropertyTypes.DataSet;

function readSteps(dataset: DataSet | undefined): StepItem[] {
    if (!dataset || dataset.loading) return [];
    return dataset.sortedRecordIds
        .map((id) => {
            const r = dataset.records[id];
            const key = (r.getValue("StepKey") as string | null) ?? id;
            return {
                key,
                label: (r.getValue("StepLabel") as string | null) ?? key,
                description: (r.getValue("StepDescription") as string | null) ?? undefined,
            };
        })
        .filter((s) => s.key);
}

export class Stepper implements ComponentFramework.ReactControl<IInputs, IOutputs> {
    private notifyOutputChanged: () => void;
    private context: ComponentFramework.Context<IInputs>;
    private activeIndex = -1;
    private clickedKey = "";

    constructor() {
        // Empty
    }

    public init(context: ComponentFramework.Context<IInputs>, notifyOutputChanged: () => void): void {
        this.notifyOutputChanged = notifyOutputChanged;
        this.context = context;
    }

    public updateView(context: ComponentFramework.Context<IInputs>): React.ReactElement {
        this.context = context;
        const p = context.parameters;
        const steps = readSteps(p.Steps);
        const errorKeys = (p.ErrorKeys.raw ?? "")
            .split(",")
            .map((k) => k.trim())
            .filter((k) => k.length > 0);
        const resolved = resolveSteps(steps, p.ActiveKey.raw, errorKeys);
        this.activeIndex = steps.length ? (resolved.find((s) => s.status === "current")?.index ?? -1) : -1;

        return React.createElement(StepperView, {
            steps: resolved,
            orientation: p.Orientation.raw === "vertical" ? "vertical" : "horizontal",
            allowStepClick: p.AllowStepClick.raw === true,
            onStepClick: (key) => {
                this.clickedKey = key;
                this.notifyOutputChanged();
                this.context.events.OnStepClick();
            },
        });
    }

    public getOutputs(): IOutputs {
        return { ActiveIndex: this.activeIndex, ClickedKey: this.clickedKey };
    }

    public destroy(): void {
        // Add code to cleanup control if necessary
    }
}

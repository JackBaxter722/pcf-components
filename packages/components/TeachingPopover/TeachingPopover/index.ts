import { IInputs, IOutputs } from "./generated/ManifestTypes";
import * as React from "react";
import { InputEventChannel } from "../../../core/inputEvent";
import { OpenState } from "../../../core/openState";
import { Store } from "../../../core/store";
import { InputEvents } from "./ManifestConstants";
import { SizeTracker, withSizeReporting } from "../../../core/size";
import { Align, Position, Step, TeachingPopoverView, TeachingPopoverViewProps } from "./TeachingPopover";

function toAlign(position: Position, align: string | null): Align {
    const vertical = position === "before" || position === "after";
    if (align === "start") return vertical ? "top" : "start";
    if (align === "end") return vertical ? "bottom" : "end";
    return "center";
}

function label(raw: string | null, fallback: string): string {
    return (raw ?? "").trim() || fallback;
}

export class TeachingPopover implements ComponentFramework.ReactControl<IInputs, IOutputs> {
    private notifyOutputChanged: () => void;
    private readonly size = new SizeTracker(() => this.notifyOutputChanged());
    private context: ComponentFramework.Context<IInputs>;
    private readonly state = new OpenState();
    private readonly step = new Store<string>("");
    private firstKey = "";
    private eventName = "";
    private eventKey = "";
    private eventValue = "";
    private readonly channel = new InputEventChannel({
        [InputEvents.Open]: () => this.setOpen(true),
        [InputEvents.Close]: () => this.setOpen(false),
        [InputEvents.Toggle]: () => this.setOpen(!this.state.open),
    });

    constructor() {
        // Empty
    }

    public init(
        context: ComponentFramework.Context<IInputs>,
        notifyOutputChanged: () => void,
    ): void {
        this.notifyOutputChanged = notifyOutputChanged;
        this.size.attach(context);
        this.context = context;
    }

    // Opening always restarts the carousel at its first step.
    private applyOpen(open: boolean): boolean {
        if (!this.state.set(open)) return false;
        if (open && this.step.get() !== this.firstKey) this.step.set(this.firstKey);
        return true;
    }

    private setOpen(open: boolean): void {
        if (this.applyOpen(open)) this.notifyOutputChanged();
    }

    private openChanged = (open: boolean): void => {
        if (!this.applyOpen(open)) return;
        this.eventName = "OpenChange";
        this.eventKey = "";
        this.eventValue = String(open);
        this.notifyOutputChanged();
        this.context.events.OnOpenChange();
    };

    private stepChanged = (key: string): void => {
        if (key === this.step.get()) return;
        this.step.set(key);
        this.eventName = "StepChange";
        this.eventKey = key;
        this.eventValue = "";
        this.notifyOutputChanged();
        this.context.events.OnStepChange();
    };

    private footerPressed(which: "Primary" | "Secondary"): void {
        this.state.set(false);
        this.eventName = which;
        this.eventKey = which.toLowerCase();
        this.eventValue = "";
        this.notifyOutputChanged();
        if (which === "Primary") this.context.events.OnPrimary();
        else this.context.events.OnSecondary();
    }

    private readSteps(dataset: ComponentFramework.PropertyTypes.DataSet | undefined): Step[] {
        if (!dataset || dataset.loading) return [];
        return dataset.sortedRecordIds.map((id) => {
            const r = dataset.records[id];
            const str = (field: string): string => {
                const raw = r.getValue(field);
                return raw === null || raw === undefined ? "" : typeof raw === "string" ? raw : r.getFormattedValue(field);
            };
            const key = str("ItemKey");
            return { key: key === "" ? id : key, title: str("ItemTitle"), body: str("ItemText") };
        });
    }

    public updateView(context: ComponentFramework.Context<IInputs>): React.ReactElement {
        this.context = context;
        const p = context.parameters;
        const steps = this.readSteps(p.Steps);
        this.firstKey = steps.length ? steps[0].key : "";
        if (!steps.some((s) => s.key === this.step.get()) && this.step.get() !== this.firstKey) {
            this.step.set(this.firstKey);
            this.notifyOutputChanged();
        }
        if (this.state.syncInput(p.Open.raw)) {
            if (this.state.open) this.step.set(this.firstKey);
            this.notifyOutputChanged();
        }
        this.channel.process(p.InputEvent.raw);

        const position = (p.Position.raw as Position | null) ?? "below";
        return withSizeReporting(this.size, React.createElement(TeachingPopoverView, {
            state: this.state,
            step: this.step,
            steps,
            disabled: context.mode.isControlDisabled,
            triggerLabel: p.TriggerLabel.raw ?? "",
            triggerAppearance: (p.TriggerAppearance.raw as TeachingPopoverViewProps["triggerAppearance"] | null) ?? "secondary",
            headerText: p.HeaderText.raw ?? "",
            title: p.Title.raw ?? "",
            body: p.Body.raw ?? "",
            primaryLabel: p.PrimaryLabel.raw ?? "",
            secondaryLabel: p.SecondaryLabel.raw ?? "",
            appearance: p.Appearance.raw === "brand" ? "brand" : undefined,
            withArrow: p.WithArrow.raw ?? true,
            trapFocus: p.TrapFocus.raw ?? true,
            position,
            align: toAlign(position, p.Align.raw),
            inline: p.Inline.raw ?? false,
            previousLabel: label(p.PreviousLabel.raw, "Previous"),
            nextLabel: label(p.NextLabel.raw, "Next"),
            initialStepText: label(p.InitialStepText.raw, "Close"),
            finalStepText: label(p.FinalStepText.raw, "Finish"),
            onOpenChange: this.openChanged,
            onStepChange: this.stepChanged,
            onPrimary: () => this.footerPressed("Primary"),
            onSecondary: () => this.footerPressed("Secondary"),
        }));
    }

    public getOutputs(): IOutputs {
        return {
            ...this.size.outputs(),
            IsOpen: this.state.open,
            CurrentStep: this.step.get(),
            EventName: this.eventName,
            EventKey: this.eventKey,
            EventValue: this.eventValue,
        };
    }

    public destroy(): void {
        // Add code to cleanup control if necessary
    }
}

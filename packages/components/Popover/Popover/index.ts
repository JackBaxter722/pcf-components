import { IInputs, IOutputs } from "./generated/ManifestTypes";
import * as React from "react";
import { DatasetItem, readDatasetItems } from "../../../core/dataset";
import { InputEventChannel } from "../../../core/inputEvent";
import { OpenState } from "../../../core/openState";
import { InputEvents } from "./ManifestConstants";
import { SizeTracker, withSizeReporting } from "../../../core/size";
import { Align, Position, PopoverView, PopoverViewProps } from "./Popover";

function toAlign(position: Position, align: string | null): Align {
    const vertical = position === "before" || position === "after";
    if (align === "start") return vertical ? "top" : "start";
    if (align === "end") return vertical ? "bottom" : "end";
    return "center";
}

export class Popover implements ComponentFramework.ReactControl<IInputs, IOutputs> {
    private notifyOutputChanged: () => void;
    private readonly size = new SizeTracker(() => this.notifyOutputChanged());
    private context: ComponentFramework.Context<IInputs>;
    private readonly state = new OpenState();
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

    private setOpen(open: boolean): void {
        if (this.state.set(open)) this.notifyOutputChanged();
    }

    private openChanged = (open: boolean): void => {
        if (!this.state.set(open)) return;
        this.eventName = "OpenChange";
        this.eventKey = "";
        this.eventValue = String(open);
        this.notifyOutputChanged();
        this.context.events.OnOpenChange();
    };

    private select = (item: DatasetItem): void => {
        this.state.set(false);
        this.eventName = "Select";
        this.eventKey = item.key;
        this.eventValue = item.text;
        this.notifyOutputChanged();
        this.context.events.OnSelect();
    };

    public updateView(context: ComponentFramework.Context<IInputs>): React.ReactElement {
        this.context = context;
        const p = context.parameters;
        if (this.state.syncInput(p.Open.raw)) this.notifyOutputChanged();
        this.channel.process(p.InputEvent.raw);

        const position = (p.Position.raw as Position | null) ?? "below";
        const appearance = p.Appearance.raw;
        return withSizeReporting(this.size, React.createElement(PopoverView, {
            state: this.state,
            disabled: context.mode.isControlDisabled,
            triggerLabel: p.TriggerLabel.raw ?? "",
            triggerAppearance: (p.TriggerAppearance.raw as PopoverViewProps["triggerAppearance"] | null) ?? "secondary",
            title: p.Title.raw ?? "",
            body: p.Body.raw ?? "",
            position,
            align: toAlign(position, p.Align.raw),
            appearance: appearance === "brand" || appearance === "inverted" ? appearance : undefined,
            size: (p.Size.raw as PopoverViewProps["size"] | null) ?? "medium",
            withArrow: p.WithArrow.raw ?? false,
            trapFocus: p.TrapFocus.raw ?? false,
            inline: p.Inline.raw ?? false,
            openOnHover: p.OpenOnHover.raw ?? false,
            closeOnScroll: p.CloseOnScroll.raw ?? false,
            items: readDatasetItems(p.Items),
            onOpenChange: this.openChanged,
            onSelect: this.select,
        }));
    }

    public getOutputs(): IOutputs {
        return {
            ...this.size.outputs(),
            IsOpen: this.state.open,
            EventName: this.eventName,
            EventKey: this.eventKey,
            EventValue: this.eventValue,
        };
    }

    public destroy(): void {
        // Add code to cleanup control if necessary
    }
}

import { IInputs, IOutputs } from "./generated/ManifestTypes";
import * as React from "react";
import { DatasetItem, readDatasetItems } from "../../../core/dataset";
import { InputEventChannel } from "../../../core/inputEvent";
import { OpenState } from "../../../core/openState";
import { InputEvents } from "./ManifestConstants";
import { SizeTracker, withSizeReporting } from "../../../core/size";
import { DrawerView, DrawerViewProps } from "./Drawer";

export class Drawer implements ComponentFramework.ReactControl<IInputs, IOutputs> {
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

    private dismiss = (): void => {
        this.state.set(false);
        this.eventName = "Dismiss";
        this.eventKey = "";
        this.eventValue = "";
        this.notifyOutputChanged();
        this.context.events.OnDismiss();
    };

    private select = (item: DatasetItem): void => {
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

        return withSizeReporting(this.size, React.createElement(DrawerView, {
            state: this.state,
            position: p.Position.raw === "end" ? "end" : "start",
            size: (p.Size.raw as DrawerViewProps["size"] | null) ?? "small",
            customSize: p.CustomSize.raw ?? 0,
            separator: p.Separator.raw ?? false,
            showClose: p.ShowCloseButton.raw ?? true,
            closeLabel: (p.CloseLabel.raw ?? "").trim() || "Close",
            title: p.Title.raw ?? "",
            body: p.Body.raw ?? "",
            unmountOnClose: p.UnmountOnClose.raw ?? false,
            items: readDatasetItems(p.Items),
            onDismiss: this.dismiss,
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

import { IInputs, IOutputs } from "./generated/ManifestTypes";
import * as React from "react";
import { InputEventChannel } from "../../../core/inputEvent";
import { OpenState } from "../../../core/openState";
import { SizeTracker, withSizeReporting } from "../../../core/size";
import { InputEvents } from "./ManifestConstants";
import { DialogView, DialogViewProps } from "./Dialog";

export class Dialog implements ComponentFramework.ReactControl<IInputs, IOutputs> {
    private notifyOutputChanged: () => void;
    private context: ComponentFramework.Context<IInputs>;
    private readonly size = new SizeTracker(() => this.notifyOutputChanged());
    private readonly state = new OpenState();
    private eventName = "";
    private eventKey = "";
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

    private raise = (eventName: "Confirm" | "Cancel" | "Dismiss", key: "confirm" | "cancel" | "dismiss"): void => {
        this.state.set(false);
        this.eventName = eventName;
        this.eventKey = key;
        this.notifyOutputChanged();
        if (eventName === "Confirm") this.context.events.OnConfirm();
        else if (eventName === "Cancel") this.context.events.OnCancel();
        else this.context.events.OnDismiss();
    };

    public updateView(context: ComponentFramework.Context<IInputs>): React.ReactElement {
        this.context = context;
        const p = context.parameters;
        if (this.state.syncInput(p.Open.raw)) this.notifyOutputChanged();
        this.channel.process(p.InputEvent.raw);

        return withSizeReporting(this.size, React.createElement(DialogView, {
            state: this.state,
            modalType: (p.ModalType.raw as DialogViewProps["modalType"] | null) ?? "modal",
            title: p.Title.raw ?? "",
            body: p.Body.raw ?? "",
            confirmLabel: (p.ConfirmLabel.raw ?? "").trim() || "OK",
            showCancel: p.ShowCancel.raw ?? true,
            cancelLabel: (p.CancelLabel.raw ?? "").trim() || "Cancel",
            confirmAppearance: (p.ConfirmAppearance.raw as DialogViewProps["confirmAppearance"] | null) ?? "primary",
            fluidActions: p.FluidActions.raw ?? false,
            onConfirm: () => this.raise("Confirm", "confirm"),
            onCancel: () => this.raise("Cancel", "cancel"),
            onDismiss: () => this.raise("Dismiss", "dismiss"),
        }));
    }

    public getOutputs(): IOutputs {
        return {
            ...this.size.outputs(),
            IsOpen: this.state.open,
            EventName: this.eventName,
            EventKey: this.eventKey,
        };
    }

    public destroy(): void {
        // Add code to cleanup control if necessary
    }
}

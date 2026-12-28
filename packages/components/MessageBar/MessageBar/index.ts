import { IInputs, IOutputs } from "./generated/ManifestTypes";
import * as React from "react";
import { InputEventChannel } from "../../../core/inputEvent";
import { OpenState } from "../../../core/openState";
import { SizeTracker, withSizeReporting } from "../../../core/size";
import { InputEvents } from "./ManifestConstants";
import { MessageBarView } from "./MessageBar";
import type { MessageBarIntent } from "@fluentui/react-components";

const INTENTS: MessageBarIntent[] = ["info", "success", "warning", "error"];

function toIntent(raw: string | null): MessageBarIntent {
    const value = (raw ?? "").toLowerCase();
    return INTENTS.find((i) => i === value) ?? "info";
}

export class MessageBar implements ComponentFramework.ReactControl<IInputs, IOutputs> {
    private notifyOutputChanged: () => void;
    private context: ComponentFramework.Context<IInputs>;
    private readonly size = new SizeTracker(() => this.notifyOutputChanged());
    private readonly state = new OpenState(true);
    private eventName = "";
    private eventValue = "";
    private readonly channel = new InputEventChannel({
        [InputEvents.Show]: () => this.setVisible(true),
        [InputEvents.Hide]: () => this.setVisible(false),
        [InputEvents.Toggle]: () => this.setVisible(!this.state.open),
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

    private setVisible(visible: boolean): void {
        if (this.state.set(visible)) this.notifyOutputChanged();
    }

    public updateView(context: ComponentFramework.Context<IInputs>): React.ReactElement {
        this.context = context;
        const p = context.parameters;
        if (this.state.syncInput(p.Visible.raw)) this.notifyOutputChanged();
        this.channel.process(p.InputEvent.raw);

        const politeness = p.Politeness.raw === "polite" || p.Politeness.raw === "assertive" ? p.Politeness.raw : undefined;
        const href = p.Href.raw ?? "";

        return withSizeReporting(this.size, React.createElement(MessageBarView, {
            state: this.state,
            intent: toIntent(p.Intent.raw),
            title: p.Title.raw ?? "",
            text: p.Text.raw ?? "",
            actionLabel: p.ActionLabel.raw ?? "",
            dismissible: p.Dismissible.raw === true,
            layout: p.Layout.raw === "multiline" || p.Layout.raw === "singleline" ? p.Layout.raw : "auto",
            shape: p.Shape.raw === "square" ? "square" : "rounded",
            politeness,
            dismissLabel: (p.DismissLabel.raw ?? "").trim() || "Dismiss",
            onAction: () => {
                this.eventName = "Select";
                this.eventValue = href;
                this.notifyOutputChanged();
                this.context.events.OnSelect();
            },
            onDismiss: () => {
                this.state.set(false);
                this.eventName = "Dismiss";
                this.eventValue = "";
                this.notifyOutputChanged();
                this.context.events.OnDismiss();
            },
        }));
    }

    public getOutputs(): IOutputs {
        return {
            ...this.size.outputs(),
            IsVisible: this.state.open,
            EventName: this.eventName,
            EventValue: this.eventValue,
        };
    }

    public destroy(): void {
        // Add code to cleanup control if necessary
    }
}

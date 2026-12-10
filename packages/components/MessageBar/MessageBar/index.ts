import { IInputs, IOutputs } from "./generated/ManifestTypes";
import * as React from "react";
import { DatasetItem, readDatasetItems } from "../../../core/dataset";
import { InputEventChannel } from "../../../core/inputEvent";
import { Store } from "../../../core/store";
import { SizeTracker, withSizeReporting } from "../../../core/size";
import { InputEvents } from "./ManifestConstants";
import { MessageBarView, MessageBarViewProps, MessageRow } from "./MessageBar";

function readRows(dataset: ComponentFramework.PropertyTypes.DataSet | undefined): MessageRow[] {
    const items = readDatasetItems(dataset);
    return items.map((item, i) => {
        const record = dataset?.records[dataset.sortedRecordIds[i]];
        const title = record?.getValue("ItemTitle");
        const action = record?.getValue("ItemActionLabel");
        const dismissible = record?.getValue("ItemDismissible");
        return {
            item,
            title: typeof title === "string" && title !== "" ? title : undefined,
            actionLabel: typeof action === "string" && action !== "" ? action : undefined,
            dismissible: dismissible === true || dismissible === 1 || dismissible === "true" || dismissible === "1",
        };
    });
}

export class MessageBar implements ComponentFramework.ReactControl<IInputs, IOutputs> {
    private notifyOutputChanged: () => void;
    private readonly size = new SizeTracker(() => this.notifyOutputChanged());
    private context: ComponentFramework.Context<IInputs>;
    private readonly dismissed = new Store<string[]>([]);
    private eventName = "";
    private eventKey = "";
    private eventValue = "";
    private readonly channel = new InputEventChannel({
        [InputEvents.ResetDismissed]: () => {
            if (this.dismissed.get().length === 0) return;
            this.dismissed.set([]);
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
        this.size.attach(context);
        this.context = context;
    }

    private action = (item: DatasetItem): void => {
        this.eventName = "Select";
        this.eventKey = item.key;
        this.eventValue = item.href ?? "";
        this.notifyOutputChanged();
        this.context.events.OnSelect();
    };

    private dismiss = (item: DatasetItem): void => {
        const current = this.dismissed.get();
        if (!current.includes(item.key)) this.dismissed.set([...current, item.key]);
        this.eventName = "Dismiss";
        this.eventKey = item.key;
        this.eventValue = "";
        this.notifyOutputChanged();
        this.context.events.OnDismiss();
    };

    public updateView(context: ComponentFramework.Context<IInputs>): React.ReactElement {
        this.context = context;
        const p = context.parameters;
        this.channel.process(p.InputEvent.raw);

        const politeness = p.Politeness.raw;
        return withSizeReporting(this.size, React.createElement(MessageBarView, {
            rows: readRows(p.Messages),
            dismissed: this.dismissed,
            layout: (p.Layout.raw as MessageBarViewProps["layout"] | null) ?? "auto",
            shape: p.Shape.raw === "square" ? "square" : "rounded",
            politeness: politeness === "polite" || politeness === "assertive" ? politeness : undefined,
            animate: p.Animate.raw === "both" ? "both" : "exit-only",
            dismissLabel: (p.DismissLabel.raw ?? "").trim() || "Dismiss",
            onAction: this.action,
            onDismiss: this.dismiss,
        }));
    }

    public getOutputs(): IOutputs {
        return {
            ...this.size.outputs(),
            DismissedKeys: this.dismissed.get().join(","),
            EventName: this.eventName,
            EventKey: this.eventKey,
            EventValue: this.eventValue,
        };
    }

    public destroy(): void {
        // Add code to cleanup control if necessary
    }
}

import { IInputs, IOutputs } from "./generated/ManifestTypes";
import * as React from "react";
import { DatasetItem, readDatasetItems } from "../../../core/dataset";
import { Store } from "../../../core/store";
import { ActionItem, ContextMenuListView } from "./ContextMenuList";

type DataSet = ComponentFramework.PropertyTypes.DataSet;

function readActions(dataset: DataSet | undefined): ActionItem[] {
    if (!dataset || dataset.loading || !Array.isArray(dataset.sortedRecordIds)) return [];
    return dataset.sortedRecordIds.map((id) => {
        const r = dataset.records[id];
        return {
            key: (r.getValue("ActionKey") as string | null) ?? id,
            label: (r.getValue("ActionLabel") as string | null) ?? "",
            iconName: (r.getValue("ActionIconName") as string | null) ?? undefined,
            disabled: r.getValue("ActionDisabled") === true,
        };
    });
}

export class ContextMenuList implements ComponentFramework.ReactControl<IInputs, IOutputs> {
    private notifyOutputChanged: () => void;
    private context: ComponentFramework.Context<IInputs>;
    private readonly selected = new Store<string>("");
    private lastSelectedInput: string | null | undefined;
    private actionKey = "";
    private actionItemKey = "";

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
        // The bound SelectedKey is applied only when it changes, so a selection isn't undone by an unchanged binding.
        if (p.SelectedKey.raw !== this.lastSelectedInput) {
            this.lastSelectedInput = p.SelectedKey.raw;
            if (p.SelectedKey.raw !== null && p.SelectedKey.raw !== undefined) this.selected.set(p.SelectedKey.raw);
        }

        return React.createElement(ContextMenuListView, {
            items: readDatasetItems(p.Items),
            actions: readActions(p.Actions),
            selectedKey: this.selected.get(),
            onSelect: (item: DatasetItem) => {
                this.selected.set(item.key);
                this.notifyOutputChanged();
                this.context.events.OnSelect();
            },
            onAction: (item: DatasetItem, action: ActionItem) => {
                this.actionKey = action.key;
                this.actionItemKey = item.key;
                this.notifyOutputChanged();
                this.context.events.OnAction();
            },
        });
    }

    public getOutputs(): IOutputs {
        return {
            SelectedKey: this.selected.get(),
            ActionKey: this.actionKey,
            ActionItemKey: this.actionItemKey,
        };
    }

    public destroy(): void {
        // Add code to cleanup control if necessary
    }
}

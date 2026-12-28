import { IInputs, IOutputs } from "./generated/ManifestTypes";
import * as React from "react";
import { KeyValueListView, Row } from "./KeyValueList";

type DataSet = ComponentFramework.PropertyTypes.DataSet;

function readRows(dataset: DataSet | undefined): Row[] {
    if (!dataset || dataset.loading || !Array.isArray(dataset.sortedRecordIds)) return [];
    return dataset.sortedRecordIds.map((id) => {
        const r = dataset.records[id];
        return {
            key: (r.getValue("RowKey") as string | null) ?? id,
            label: (r.getValue("RowLabel") as string | null) ?? "",
            value: (r.getValue("RowValue") as string | null) ?? "",
        };
    });
}

export class KeyValueList implements ComponentFramework.ReactControl<IInputs, IOutputs> {
    private notifyOutputChanged: () => void;
    private context: ComponentFramework.Context<IInputs>;
    private copiedKey = "";
    private copiedValue = "";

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

        return React.createElement(KeyValueListView, {
            rows: readRows(p.Rows),
            vertical: p.Orientation.raw === "vertical",
            showCopyButtons: p.ShowCopyButtons.raw !== false,
            copyButtonLabel: p.CopyButtonLabel.raw ?? "Copy",
            copiedLabel: p.CopiedLabel.raw ?? "Copied",
            onCopy: (key, value) => {
                this.copiedKey = key;
                this.copiedValue = value;
                this.notifyOutputChanged();
                this.context.events.OnCopy();
            },
        });
    }

    public getOutputs(): IOutputs {
        return {
            CopiedKey: this.copiedKey,
            CopiedValue: this.copiedValue,
        };
    }

    public destroy(): void {
        // Add code to cleanup control if necessary
    }
}

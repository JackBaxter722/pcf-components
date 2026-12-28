import { IInputs, IOutputs } from "./generated/ManifestTypes";
import * as React from "react";
import { readDatasetItems } from "../../../core/dataset";
import { DragReorderListView } from "./DragReorderList";

export class DragReorderList implements ComponentFramework.ReactControl<IInputs, IOutputs> {
    private notifyOutputChanged: () => void;
    private context: ComponentFramework.Context<IInputs>;
    private orderedKeys = "";

    constructor() {
        // Empty
    }

    public init(context: ComponentFramework.Context<IInputs>, notifyOutputChanged: () => void): void {
        this.notifyOutputChanged = notifyOutputChanged;
        this.context = context;
    }

    public updateView(context: ComponentFramework.Context<IInputs>): React.ReactElement {
        this.context = context;
        const items = readDatasetItems(context.parameters.Items);
        if (!this.orderedKeys) this.orderedKeys = items.map((i) => i.key).join(",");

        return React.createElement(DragReorderListView, {
            items,
            onReorder: (orderedKeys: string[]) => {
                this.orderedKeys = orderedKeys.join(",");
                this.notifyOutputChanged();
                this.context.events.OnReorder();
            },
        });
    }

    public getOutputs(): IOutputs {
        return {
            OrderedKeys: this.orderedKeys,
        };
    }

    public destroy(): void {
        // Add code to cleanup control if necessary
    }
}

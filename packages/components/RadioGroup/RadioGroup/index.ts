import { IInputs, IOutputs } from "./generated/ManifestTypes";
import * as React from "react";
import { DatasetItem, readDatasetItems } from "../../../core/dataset";
import { fieldProps } from "../../../core/field";
import { SizeTracker, withSizeReporting } from "../../../core/size";
import { RadioGroupView } from "./RadioGroup";

export class RadioGroup implements ComponentFramework.ReactControl<IInputs, IOutputs> {
    private notifyOutputChanged: () => void;
    private readonly size = new SizeTracker(() => this.notifyOutputChanged());
    private context: ComponentFramework.Context<IInputs>;
    private items: DatasetItem[] = [];
    private selectedKey = "";
    private lastDefaultKey: string | null | undefined;
    private eventName = "";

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

    private select = (key: string): void => {
        if (key === this.selectedKey) return;
        this.selectedKey = key;
        this.eventName = "Select";
        this.notifyOutputChanged();
        this.context.events.OnChange();
    };

    public updateView(context: ComponentFramework.Context<IInputs>): React.ReactElement {
        this.context = context;
        this.items = readDatasetItems(context.parameters.Options);

        const defaultKey = context.parameters.DefaultSelectedKey.raw;
        if (defaultKey !== null && defaultKey !== this.lastDefaultKey) {
            this.lastDefaultKey = defaultKey;
            if (defaultKey !== this.selectedKey) {
                this.selectedKey = defaultKey;
                this.notifyOutputChanged();
            }
        }

        const p = context.parameters;
        const field = fieldProps(p);
        return withSizeReporting(this.size, React.createElement(RadioGroupView, {
            items: this.items,
            selectedKey: this.selectedKey,
            layout: p.Layout.raw ?? "vertical",
            label: field.label,
            hint: field.hint,
            required: field.required,
            validationState: field.validationState,
            validationMessage: field.validationMessage,
            orientation: field.orientation,
            disabled: context.mode.isControlDisabled,
            onSelect: this.select,
        }));
    }

    public getOutputs(): IOutputs {
        const selected = this.items.find((item) => item.key === this.selectedKey);
        return {
            ...this.size.outputs(),
            SelectedKey: this.selectedKey,
            SelectedText: selected?.text ?? "",
            EventName: this.eventName,
        };
    }

    public destroy(): void {
        // Add code to cleanup control if necessary
    }
}

import { IInputs, IOutputs } from "./generated/ManifestTypes";
import * as React from "react";
import { DatasetItem, readDatasetItems } from "../../../core/dataset";
import { fieldProps } from "../../../core/field";
import { SizeTracker, withSizeReporting } from "../../../core/size";
import { Store } from "../../../core/store";
import { FieldControlType, FieldState, FieldView } from "./Field";

const CONTROL_TYPES: FieldControlType[] = ["input", "textarea", "checkbox", "switch", "dropdown", "combobox", "radiogroup"];

function toControlType(raw: string | null): FieldControlType {
    return CONTROL_TYPES.find((t) => t === raw) ?? "input";
}

export class Field implements ComponentFramework.ReactControl<IInputs, IOutputs> {
    private notifyOutputChanged: () => void;
    private context: ComponentFramework.Context<IInputs>;
    private items: DatasetItem[] = [];
    private lastDefaultKey: string | null | undefined;
    private readonly size = new SizeTracker(() => this.notifyOutputChanged());
    private readonly store = new Store<FieldState>({ value: "", checked: false, selectedKey: "", comboQuery: "" });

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

    private commitValue = (value: string): void => {
        if (value === this.store.get().value) return;
        this.store.set({ ...this.store.get(), value });
        this.notifyOutputChanged();
        this.context.events.OnChange();
    };

    private commitChecked = (checked: boolean): void => {
        if (checked === this.store.get().checked) return;
        this.store.set({ ...this.store.get(), checked });
        this.notifyOutputChanged();
        this.context.events.OnChange();
    };

    private commitSelectedKey = (selectedKey: string): void => {
        if (selectedKey === this.store.get().selectedKey) return;
        this.store.set({ ...this.store.get(), selectedKey });
        this.notifyOutputChanged();
        this.context.events.OnChange();
    };

    private setComboQuery = (comboQuery: string): void => {
        this.store.set({ ...this.store.get(), comboQuery });
    };

    public updateView(context: ComponentFramework.Context<IInputs>): React.ReactElement {
        this.context = context;
        const p = context.parameters;
        this.items = readDatasetItems(p.Options);

        const controlType = toControlType(p.ControlType.raw);

        // Value/Checked are bound; like every other bound-value control in this repo (Input,
        // Checkbox, ...), the host's raw is the source of truth each render and is echoed back
        // unconditionally - a user-driven change already round-trips through commitValue/
        // commitChecked -> notifyOutputChanged before the host calls updateView again.
        this.store.set({ ...this.store.get(), value: p.Value.raw ?? "", checked: p.Checked.raw === true });

        const defaultKey = p.DefaultSelectedKey.raw;
        if (defaultKey !== null && defaultKey !== this.lastDefaultKey) {
            this.lastDefaultKey = defaultKey;
            if (defaultKey !== this.store.get().selectedKey) {
                this.store.set({ ...this.store.get(), selectedKey: defaultKey });
                this.notifyOutputChanged();
            }
        }

        const field = fieldProps(p);
        const rawLabel = p.Label.raw ?? "";
        const label = controlType === "checkbox" || controlType === "switch" ? (rawLabel === "" ? undefined : rawLabel) : field.label;

        return withSizeReporting(this.size, React.createElement(FieldView, {
            store: this.store,
            controlType,
            label,
            info: p.Info.raw ?? undefined,
            hint: field.hint,
            required: field.required,
            validationState: field.validationState,
            validationMessage: field.validationMessage,
            orientation: field.orientation,
            size: p.Size.raw ?? "medium",
            appearance: p.Appearance.raw === "underline" || p.Appearance.raw === "filled-darker" || p.Appearance.raw === "filled-lighter" ? p.Appearance.raw : "outline",
            type: p.Type.raw ?? "text",
            placeholder: p.Placeholder.raw ?? undefined,
            disabled: context.mode.isControlDisabled,
            items: this.items,
            onChangeValue: this.commitValue,
            onChangeChecked: this.commitChecked,
            onSelectKey: this.commitSelectedKey,
            onComboType: this.setComboQuery,
        }));
    }

    public getOutputs(): IOutputs {
        const state = this.store.get();
        const selected = this.items.find((item) => item.key === state.selectedKey);
        return {
            ...this.size.outputs(),
            Value: state.value,
            Checked: state.checked,
            SelectedKey: state.selectedKey,
            SelectedText: selected?.text ?? "",
        };
    }

    public destroy(): void {
        // Add code to cleanup control if necessary
    }
}

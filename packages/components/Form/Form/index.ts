import { IInputs, IOutputs } from "./generated/ManifestTypes";
import * as React from "react";
import { FormDef, FormValues, parseFormDef, validateForm } from "../../../core/forms";
import { mergeValues } from "../../../core/useFormState";
import { FormView } from "./Form";

export class Form implements ComponentFramework.ReactControl<IInputs, IOutputs> {
    private notifyOutputChanged: () => void;
    private context: ComponentFramework.Context<IInputs>;
    private outputs: IOutputs = {};
    private defJson: string | null = null;
    private def: FormDef = { sections: [] };
    private seededFrom: string | null | undefined;

    constructor() {
        // Empty
    }

    public init(context: ComponentFramework.Context<IInputs>, notifyOutputChanged: () => void): void {
        this.notifyOutputChanged = notifyOutputChanged;
        this.context = context;
    }

    private refreshOutputs(values: FormValues, changedKey?: string): void {
        const errors = validateForm(this.def, values);
        this.outputs = {
            Values: JSON.stringify(values),
            IsValid: Object.keys(errors).length === 0,
            Errors: JSON.stringify(errors),
            ChangedField: changedKey ?? this.outputs.ChangedField ?? "",
        };
    }

    public updateView(context: ComponentFramework.Context<IInputs>): React.ReactElement {
        this.context = context;
        const p = context.parameters;
        const defJson = p.Definition.raw ?? null;
        if (defJson !== this.defJson) {
            this.defJson = defJson;
            this.def = parseFormDef(defJson);
            this.seededFrom = undefined;
        }
        const valuesJson = p.Values.raw ?? null;
        if (this.seededFrom !== valuesJson) {
            this.seededFrom = valuesJson;
            this.refreshOutputs(mergeValues(this.def, valuesJson));
        }
        const columns = Number(p.Columns.raw ?? "1");

        return React.createElement(FormView, {
            def: this.def,
            valuesJson,
            columns: columns === 2 || columns === 3 ? columns : 1,
            minColumnWidth: p.MinColumnWidth.raw ?? 220,
            size: p.Size.raw ?? "medium",
            orientation: p.LabelOrientation.raw ?? "vertical",
            validateOn: p.ValidateOn.raw ?? "blur",
            readOnly: p.ReadOnly.raw === true,
            disabled: context.mode.isControlDisabled,
            showSubmit: p.ShowSubmit.raw !== false,
            submitLabel: p.SubmitLabel.raw ?? "Submit",
            showReset: p.ShowReset.raw === true,
            resetLabel: p.ResetLabel.raw ?? "Reset",
            onChange: (values, key) => {
                this.refreshOutputs(values, key);
                this.seededFrom = this.outputs.Values;
                this.notifyOutputChanged();
                this.context.events.OnChange();
            },
            onSubmit: () => this.context.events.OnSubmit(),
            onReset: () => this.context.events.OnReset(),
        });
    }

    public getOutputs(): IOutputs {
        return this.outputs;
    }

    public destroy(): void {
        // Add code to cleanup control if necessary
    }
}

import { IInputs, IOutputs } from "./generated/ManifestTypes";
import * as React from "react";
import { Button } from "@fluentui/react-components";
import { FormDef, FormValues, parseFormDef, validateForm, visibleSections } from "../../../core/forms";
import { renderSection } from "../../../core/formView";
import { mergeValues, useFormState, ValidateOn } from "../../../core/useFormState";

interface FormViewProps {
    def: FormDef;
    valuesJson: string | null;
    columns: 1 | 2 | 3;
    minColumnWidth: number;
    size: "small" | "medium" | "large";
    orientation: "vertical" | "horizontal";
    validateOn: ValidateOn;
    readOnly: boolean;
    disabled: boolean;
    showSubmit: boolean;
    submitLabel: string;
    showReset: boolean;
    resetLabel: string;
    onChange: (values: FormValues, changedKey: string | undefined) => void;
    onSubmit: () => void;
    onReset: () => void;
}

function FormView(p: FormViewProps): React.ReactElement {
    const state = useFormState(p.def, p.valuesJson, p.validateOn, p.onChange, p.onReset);
    const options = {
        size: p.size,
        orientation: p.orientation,
        readOnly: p.readOnly,
        disabled: p.disabled,
        values: state.values,
        errors: state.errors,
        onChange: state.setValue,
        onBlur: state.touch,
    };
    const sections = visibleSections(p.def, state.values);

    return React.createElement(
        "form",
        {
            noValidate: true,
            style: { display: "flex", flexDirection: "column", gap: 20 },
            onSubmit: (e: React.FormEvent) => {
                e.preventDefault();
                state.markSubmitted();
                if (Object.keys(state.allErrors).length === 0) p.onSubmit();
            },
        },
        sections.map((s, i) => renderSection(s, p.def.columns ?? p.columns, p.minColumnWidth, options, s.key ?? `section-${i}`)),
        p.showSubmit || p.showReset
            ? React.createElement(
                  "div",
                  { style: { display: "flex", gap: 8 } },
                  p.showSubmit
                      ? React.createElement(Button, { type: "submit", appearance: "primary", disabled: p.disabled || p.readOnly }, p.submitLabel)
                      : null,
                  p.showReset
                      ? React.createElement(Button, { type: "button", disabled: p.disabled || p.readOnly, onClick: state.reset }, p.resetLabel)
                      : null,
              )
            : null,
    );
}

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

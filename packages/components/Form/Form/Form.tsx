import * as React from "react";
import { Button } from "@fluentui/react-components";
import { FormDef, FormValues, visibleSections } from "../../../core/forms";
import { renderSection } from "../../../core/formView";
import { useFormState, ValidateOn } from "../../../core/useFormState";

export interface FormViewProps {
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

export function FormView(p: FormViewProps): React.ReactElement {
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

    return (
        <form
            noValidate
            style={{ display: "flex", flexDirection: "column", gap: 20 }}
            onSubmit={(e: React.FormEvent) => {
                e.preventDefault();
                state.markSubmitted();
                if (Object.keys(state.allErrors).length === 0) p.onSubmit();
            }}
        >
            {sections.map((s, i) => renderSection(s, p.def.columns ?? p.columns, p.minColumnWidth, options, s.key ?? `section-${i}`))}
            {p.showSubmit || p.showReset ? (
                <div style={{ display: "flex", gap: 8 }}>
                    {p.showSubmit ? (
                        <Button type="submit" appearance="primary" disabled={p.disabled || p.readOnly}>
                            {p.submitLabel}
                        </Button>
                    ) : null}
                    {p.showReset ? (
                        <Button type="button" disabled={p.disabled || p.readOnly} onClick={state.reset}>
                            {p.resetLabel}
                        </Button>
                    ) : null}
                </div>
            ) : null}
        </form>
    );
}

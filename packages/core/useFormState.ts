// State hook shared by the Form and Questionnaire views: local values (so the UI stays
// responsive when the host doesn't echo outputs back), touched/submitted tracking, and
// re-sync when the bound JSON changes from outside.
import * as React from "react";
import { FormDef, FormErrors, FormValue, FormValues, defaultValues, parseJson, pruneHidden, validateForm } from "./forms";

export type ValidateOn = "change" | "blur" | "submit";

export function mergeValues(def: FormDef, json: string | null | undefined): FormValues {
    const incoming = parseJson<FormValues>(json, {});
    return { ...defaultValues(def), ...(incoming && typeof incoming === "object" && !Array.isArray(incoming) ? incoming : {}) };
}

export interface FormState {
    values: FormValues;
    errors: FormErrors;
    allErrors: FormErrors;
    submitted: boolean;
    setValue: (key: string, value: FormValue) => void;
    touch: (key: string) => void;
    showErrorsFor: (keys: string[]) => void;
    markSubmitted: () => void;
    reset: () => void;
}

export function useFormState(
    def: FormDef,
    valuesJson: string | null | undefined,
    validateOn: ValidateOn,
    onChange: (values: FormValues, changedKey: string | undefined) => void,
    onReset?: () => void,
): FormState {
    const [values, setValues] = React.useState<FormValues>(() => mergeValues(def, valuesJson));
    const [touched, setTouched] = React.useState<Set<string>>(new Set());
    const [submitted, setSubmitted] = React.useState(false);
    const lastEmitted = React.useRef<string | null>(null);

    React.useEffect(() => {
        if (valuesJson !== lastEmitted.current && valuesJson !== null && valuesJson !== undefined) {
            setValues(mergeValues(def, valuesJson));
        }
        // def intentionally omitted: a definition change must not wipe in-progress answers.
    }, [valuesJson]);

    const emit = React.useCallback(
        (next: FormValues, key: string | undefined) => {
            const pruned = pruneHidden(def, next);
            lastEmitted.current = JSON.stringify(pruned);
            onChange(pruned, key);
        },
        [def, onChange],
    );

    const setValue = React.useCallback(
        (key: string, value: FormValue) => {
            const next = { ...values, [key]: value };
            setValues(next);
            if (validateOn === "change") setTouched((t) => new Set(t).add(key));
            emit(next, key);
        },
        [values, validateOn, emit],
    );

    const allErrors = React.useMemo(() => validateForm(def, values), [def, values]);
    const errors = React.useMemo(() => {
        if (submitted) return allErrors;
        const out: FormErrors = {};
        for (const k of Object.keys(allErrors)) if (touched.has(k)) out[k] = allErrors[k];
        return out;
    }, [allErrors, touched, submitted]);

    return {
        values,
        errors,
        allErrors,
        submitted,
        setValue,
        touch: (key) => {
            if (validateOn !== "submit") setTouched((t) => (t.has(key) ? t : new Set(t).add(key)));
        },
        showErrorsFor: (keys) => setTouched((t) => new Set([...t, ...keys])),
        markSubmitted: () => setSubmitted(true),
        reset: () => {
            const next = mergeValues(def, null);
            setValues(next);
            setTouched(new Set());
            setSubmitted(false);
            emit(next, undefined);
            onReset?.();
        },
    };
}

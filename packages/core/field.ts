// Field-derived properties shared by every field-template control (Input, Textarea, Dropdown,
// Combobox, DatePicker, PeoplePicker). A standalone Field control is intentionally not built
// (docs/adr/0007) — PCF has no children slot, so Field only makes sense composed into these.
export interface FieldParams {
    Label?: { raw: string | null };
    Hint?: { raw: string | null };
    Required?: { raw: boolean | null };
    ValidationState?: { raw: string | null };
    ValidationMessage?: { raw: string | null };
    Orientation?: { raw: string | null };
}

export function fieldProps(p: FieldParams): {
    label?: string;
    hint?: string;
    required: boolean;
    validationState?: "error" | "warning" | "success";
    validationMessage?: string;
    orientation: "vertical" | "horizontal";
} {
    const state = p.ValidationState?.raw;
    return {
        label: p.Label?.raw || undefined,
        hint: p.Hint?.raw || undefined,
        required: p.Required?.raw === true,
        validationState: state === "error" || state === "warning" || state === "success" ? state : undefined,
        validationMessage: p.ValidationMessage?.raw || undefined,
        orientation: p.Orientation?.raw === "horizontal" ? "horizontal" : "vertical",
    };
}

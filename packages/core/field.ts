// Field-derived properties shared by every field-template control (Input, Textarea, Dropdown,
// Combobox, DatePicker, PeoplePicker, Field). docs/adr/0007 records a deliberate decision not to
// build a generic "wrap any control" Field (PCF has no children slot), but the Field control
// itself is real: it is Input's own shape plus Info, the one Field feature (an info button next
// to the label, via InfoLabel) none of these controls exposed yet.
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
    const validationMessage = p.ValidationMessage?.raw || undefined;
    return {
        label: p.Label?.raw || undefined,
        // Fluent's own Field guidance: "Avoid including both a validationMessage and hint text."
        // Field renders both slots whenever both are populated, with no built-in precedence (same
        // gap fixed for Form/Questionnaire in packages/core/formView.ts), so the more urgent
        // validation message takes priority here too.
        hint: validationMessage ? undefined : p.Hint?.raw || undefined,
        required: p.Required?.raw === true,
        validationState: state === "error" || state === "warning" || state === "success" ? state : undefined,
        validationMessage,
        orientation: p.Orientation?.raw === "horizontal" ? "horizontal" : "vertical",
    };
}

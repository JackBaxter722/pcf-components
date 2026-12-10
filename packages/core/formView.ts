// Shared Fluent rendering for the Form and Questionnaire controls. Hand-written createElement
// (no JSX) with explicit props generics, per ADR-0006 finding 4.
import * as React from "react";
import {
    Button,
    Checkbox,
    Combobox,
    Dropdown,
    Field,
    Input,
    Option,
    Radio,
    RadioGroup,
    Slider,
    SpinButton,
    Switch,
    Textarea,
} from "@fluentui/react-components";
import type { CheckboxProps, ComboboxProps, DropdownProps, FieldProps, InputProps, OptionProps, RadioGroupProps, RadioProps, SliderProps, SpinButtonProps, SwitchProps, TextareaProps } from "@fluentui/react-components";
import {
    FieldDef,
    FormErrors,
    FormValue,
    FormValues,
    SectionDef,
    fieldType,
    isFieldDisabled,
    isRequired,
    normalizeOptions,
} from "./forms";

export type FieldSize = "small" | "medium" | "large";

export interface FieldRenderOptions {
    size: FieldSize;
    orientation: "vertical" | "horizontal";
    readOnly: boolean;
    disabled: boolean;
    values: FormValues;
    errors: FormErrors;
    onChange: (key: string, value: FormValue) => void;
    onBlur?: (key: string) => void;
    // Image URL (or data URL) per field key; an existing image is shown as a thumbnail with no remove action.
    attachments?: Record<string, string>;
    onAttach?: (key: string, file: File) => void;
}

const THUMB_SIZE = 64;

function attachmentView(f: FieldDef, disabled: boolean, o: FieldRenderOptions): React.ReactElement | null {
    if (!f.attachment) return null;
    const def = typeof f.attachment === "object" ? f.attachment : {};
    const label = def.label ?? "Add image";
    const src = o.attachments?.[f.key];
    return React.createElement(
        "div",
        { "data-attachment": f.key, style: { marginTop: 8, display: "flex", alignItems: "center", gap: 8 } },
        src
            ? React.createElement("img", {
                  src,
                  alt: `${f.label ?? f.key} attachment`,
                  style: { width: THUMB_SIZE, height: THUMB_SIZE, objectFit: "cover", borderRadius: 4, border: "1px solid rgba(128,128,128,0.4)" },
              })
            : o.readOnly
              ? null
              : React.createElement(
                    "label",
                    { style: { display: "inline-flex" } },
                    React.createElement("input", {
                        type: "file",
                        accept: def.accept ?? "image/*",
                        disabled,
                        "aria-label": `${label}: ${f.label ?? f.key}`,
                        style: { fontSize: 12 },
                        onChange: (e: React.ChangeEvent<HTMLInputElement>) => {
                            const file = e.target.files?.[0];
                            if (file) o.onAttach?.(f.key, file);
                            e.target.value = "";
                        },
                    }),
                ),
    );
}

const INPUT_TYPES: Partial<Record<string, InputProps["type"]>> = {
    text: "text",
    email: "email",
    phone: "tel",
    url: "url",
    password: "password",
    number: "number",
    date: "date",
    time: "time",
    datetime: "datetime-local",
};

const str = (v: FormValue): string => (v === undefined || v === null ? "" : String(v));

function control(f: FieldDef, value: FormValue, o: FieldRenderOptions): React.ReactElement {
    const type = fieldType(f);
    const disabled = o.disabled || isFieldDisabled(f, o.values);
    const set = (v: FormValue): void => o.onChange(f.key, v);
    const blur = (): void => o.onBlur?.(f.key);
    const options = normalizeOptions(f);

    switch (type) {
        case "textarea":
            return React.createElement<TextareaProps>(Textarea, {
                size: o.size,
                rows: f.rows ?? 3,
                value: str(value),
                placeholder: f.placeholder,
                maxLength: f.maxLength,
                disabled,
                readOnly: o.readOnly || f.readOnly,
                resize: "vertical",
                onChange: (_e, d) => set(d.value),
                onBlur: blur,
            });
        case "spin":
            return React.createElement<SpinButtonProps>(SpinButton, {
                size: o.size === "large" ? "medium" : o.size,
                value: typeof value === "number" ? value : value === "" || value == null ? null : Number(value),
                min: f.min,
                max: f.max,
                step: f.step,
                disabled,
                onChange: (_e, d) => set(d.value ?? (d.displayValue === "" ? "" : Number(d.displayValue))),
                onBlur: blur,
            });
        case "slider":
            return React.createElement<SliderProps>(Slider, {
                size: o.size === "large" ? "medium" : o.size,
                value: typeof value === "number" ? value : f.min ?? 0,
                min: f.min ?? 0,
                max: f.max ?? 100,
                step: f.step ?? 1,
                disabled,
                onChange: (_e, d) => set(d.value),
            });
        case "dropdown":
            return React.createElement<DropdownProps>(
                Dropdown,
                {
                    size: o.size,
                    placeholder: f.placeholder,
                    disabled,
                    selectedOptions: isEmptyStr(value) ? [] : [str(value)],
                    value: options.find((x) => x.value === str(value))?.label ?? "",
                    onOptionSelect: (_e, d) => set(d.optionValue ?? ""),
                    onBlur: blur,
                },
                options.map((x) => React.createElement<OptionProps>(Option, { key: x.value, value: x.value, text: x.label ?? x.value, disabled: x.disabled }, x.label)),
            );
        case "combobox":
            return React.createElement<ComboboxProps>(
                Combobox,
                {
                    size: o.size,
                    placeholder: f.placeholder,
                    disabled,
                    freeform: true,
                    value: options.find((x) => x.value === str(value))?.label ?? str(value),
                    selectedOptions: isEmptyStr(value) ? [] : [str(value)],
                    onChange: (e) => set((e.target as HTMLInputElement).value),
                    onOptionSelect: (_e, d) => set(d.optionValue ?? ""),
                    onBlur: blur,
                },
                options.map((x) => React.createElement<OptionProps>(Option, { key: x.value, value: x.value, text: x.label ?? x.value, disabled: x.disabled }, x.label)),
            );
        case "radio":
        case "yesno": {
            const opts = type === "yesno" && options.length === 0 ? [{ value: "yes", label: "Yes" }, { value: "no", label: "No" }] : options;
            return React.createElement<RadioGroupProps>(
                RadioGroup,
                {
                    layout: type === "yesno" || opts.length <= 3 ? "horizontal" : "vertical",
                    value: str(value),
                    disabled,
                    onChange: (_e, d) => set(d.value),
                },
                opts.map((x) => React.createElement<RadioProps>(Radio, { key: x.value, value: x.value, label: x.label, disabled: x.disabled })),
            );
        }
        case "checkboxGroup": {
            const selected = Array.isArray(value) ? value : [];
            return React.createElement(
                "div",
                { role: "group", "aria-label": f.label ?? f.key, style: { display: "flex", flexDirection: "column" } },
                options.map((x) =>
                    React.createElement<CheckboxProps>(Checkbox, {
                        key: x.value,
                        label: x.label,
                        disabled: disabled || x.disabled,
                        checked: selected.includes(x.value),
                        onChange: (_e, d) => set(d.checked ? [...selected, x.value] : selected.filter((s) => s !== x.value)),
                    }),
                ),
            );
        }
        case "checkbox":
            return React.createElement<CheckboxProps>(Checkbox, {
                label: f.placeholder ?? f.label,
                checked: value === true,
                disabled,
                onChange: (_e, d) => set(d.checked === true),
            });
        case "switch":
            return React.createElement<SwitchProps>(Switch, {
                label: f.placeholder ?? f.label,
                checked: value === true,
                disabled,
                onChange: (_e, d) => set(d.checked),
            });
        case "rating": {
            const max = f.max ?? 5;
            const current = typeof value === "number" ? value : Number(value) || 0;
            return React.createElement(
                "div",
                { role: "radiogroup", "aria-label": f.label ?? f.key, style: { display: "flex", gap: 4 } },
                Array.from({ length: max }, (_, i) => i + 1).map((n) =>
                    React.createElement(
                        Button,
                        {
                            key: n,
                            size: o.size,
                            role: "radio",
                            "aria-checked": current === n,
                            appearance: current === n ? "primary" : "outline",
                            disabled,
                            onClick: () => set(n),
                        },
                        String(n),
                    ),
                ),
            );
        }
        default:
            return React.createElement<InputProps>(Input, {
                size: o.size,
                type: INPUT_TYPES[type] ?? "text",
                value: str(value),
                placeholder: f.placeholder,
                min: f.min as number | undefined,
                max: f.max as number | undefined,
                maxLength: f.maxLength,
                step: f.step,
                disabled,
                readOnly: o.readOnly || f.readOnly,
                onChange: (_e, d) => {
                    if (type === "number") set(d.value === "" ? "" : Number(d.value));
                    else set(d.value);
                },
                onBlur: blur,
            } as InputProps);
    }
}

function isEmptyStr(v: FormValue): boolean {
    return v === undefined || v === null || v === "";
}

export function renderField(f: FieldDef, o: FieldRenderOptions): React.ReactElement {
    const type = fieldType(f);
    const error = o.errors[f.key];
    const inline = type === "checkbox" || type === "switch";
    const field = React.createElement<FieldProps>(
        Field,
        {
            key: f.key,
            label: inline ? undefined : f.label,
            hint: f.hint,
            required: isRequired(f, o.values),
            orientation: o.orientation,
            validationState: error ? "error" : undefined,
            validationMessage: error,
        },
        control(f, o.values[f.key], o),
    );
    // Rendered beside the Field, which only accepts a single control child.
    const attachment = attachmentView(f, o.disabled || isFieldDisabled(f, o.values), o);
    return attachment ? React.createElement(React.Fragment, { key: f.key }, field, attachment) : field;
}

export function gridStyle(columns: 1 | 2 | 3, minColumnWidth: number, gap = 16): React.CSSProperties {
    const track = `max(${minColumnWidth}px, calc((100% - ${(columns - 1) * gap}px) / ${columns}))`;
    return {
        display: "grid",
        gridTemplateColumns: `repeat(auto-fit, minmax(min(100%, ${track}), 1fr))`,
        columnGap: gap,
        rowGap: 12,
        alignItems: "start",
    };
}

export function renderSection(s: SectionDef, columns: 1 | 2 | 3, minColumnWidth: number, o: FieldRenderOptions, headingKey: string): React.ReactElement {
    const cols = s.columns ?? columns;
    return React.createElement(
        "section",
        { key: headingKey, style: { display: "flex", flexDirection: "column", gap: 12 } },
        s.title || s.description
            ? React.createElement(
                  "div",
                  null,
                  s.title ? React.createElement("div", { style: { fontWeight: 600, fontSize: 16 }, role: "heading", "aria-level": 2 }, s.title) : null,
                  s.description ? React.createElement("div", { style: { opacity: 0.75, fontSize: 12 } }, s.description) : null,
              )
            : null,
        React.createElement(
            "div",
            { style: gridStyle(cols, minColumnWidth) },
            s.fields.map((f) => {
                const full = f.span === "full" || (typeof f.span === "number" && f.span >= cols);
                const style: React.CSSProperties =
                    full && cols > 1 ? { gridColumn: "1 / -1" } : typeof f.span === "number" && f.span > 1 ? { gridColumn: `span ${f.span}` } : {};
                return React.createElement("div", { key: f.key, style }, renderField(f, o));
            }),
        ),
    );
}

import * as React from "react";
import { Field, FieldProps, Textarea as FluentTextarea, TextareaProps } from "@fluentui/react-components";

export interface TextareaViewProps {
    label: string | undefined;
    hint: string | undefined;
    required: boolean;
    validationState: FieldProps["validationState"];
    validationMessage: string | undefined;
    orientation: FieldProps["orientation"];
    appearance: TextareaProps["appearance"];
    resize: TextareaProps["resize"];
    size: TextareaProps["size"];
    value: string;
    placeholder: string | undefined;
    rows: number | undefined;
    maxLength: number | undefined;
    disabled: boolean;
    onChange: (value: string) => void;
}

export const TextareaView = ({
    label,
    hint,
    required,
    validationState,
    validationMessage,
    orientation,
    appearance,
    resize,
    size,
    value,
    placeholder,
    rows,
    maxLength,
    disabled,
    onChange,
}: TextareaViewProps): React.ReactElement => (
    <Field
        label={label}
        hint={hint}
        required={required}
        validationState={validationState}
        validationMessage={validationMessage}
        orientation={orientation}
    >
        <FluentTextarea
            appearance={appearance}
            resize={resize}
            size={size}
            value={value}
            placeholder={placeholder}
            rows={rows}
            maxLength={maxLength}
            disabled={disabled}
            onChange={(_ev, data) => onChange(data.value)}
        />
    </Field>
);

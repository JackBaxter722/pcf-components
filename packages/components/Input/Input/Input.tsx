import * as React from "react";
import { Input as FluentInput, InputProps, Field, FieldProps } from "@fluentui/react-components";

export interface InputViewProps {
    label: string | undefined;
    hint: string | undefined;
    required: boolean;
    validationState: FieldProps["validationState"];
    validationMessage: string | undefined;
    orientation: FieldProps["orientation"];
    size: InputProps["size"];
    appearance: InputProps["appearance"];
    type: InputProps["type"];
    value: string;
    placeholder: string | undefined;
    disabled: boolean;
    onChange: (value: string) => void;
}

export const InputView = ({
    label,
    hint,
    required,
    validationState,
    validationMessage,
    orientation,
    size,
    appearance,
    type,
    value,
    placeholder,
    disabled,
    onChange,
}: InputViewProps): React.ReactElement => (
    <Field
        label={label}
        hint={hint}
        required={required}
        validationState={validationState}
        validationMessage={validationMessage}
        orientation={orientation}
    >
        <FluentInput
            size={size}
            appearance={appearance}
            type={type}
            value={value}
            placeholder={placeholder}
            disabled={disabled}
            onChange={(_ev, data) => onChange(data.value)}
        />
    </Field>
);

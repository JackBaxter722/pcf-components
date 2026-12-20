import * as React from "react";
import { Input as FluentInput, InputProps, Field, FieldProps } from "@fluentui/react-components";

export interface InputViewProps {
    required: boolean;
    validationState: FieldProps["validationState"];
    validationMessage: string | undefined;
    size: InputProps["size"];
    appearance: InputProps["appearance"];
    type: InputProps["type"];
    value: string;
    placeholder: string | undefined;
    disabled: boolean;
    onChange: (value: string) => void;
}

export const InputView = ({
    required,
    validationState,
    validationMessage,
    size,
    appearance,
    type,
    value,
    placeholder,
    disabled,
    onChange,
}: InputViewProps): React.ReactElement => (
    <Field required={required} validationState={validationState} validationMessage={validationMessage}>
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

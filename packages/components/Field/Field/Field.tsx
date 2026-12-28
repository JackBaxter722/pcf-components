import * as React from "react";
import { Input as FluentInput, InputProps, Field as FluentField, FieldProps, InfoLabel, LabelProps } from "@fluentui/react-components";

export interface FieldViewProps {
    label: string | undefined;
    info: string | undefined;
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

export const FieldView = ({
    label,
    info,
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
}: FieldViewProps): React.ReactElement => {
    // Fluent's own InfoLabel pattern (FieldInfo.stories.tsx): replace Field's label slot with a
    // render function that swaps in InfoLabel, passing through the props Field would have given
    // its own plain Label slot. When Info is blank, Field's default Label slot is used as-is.
    const labelSlot = info
        ? {
              children: (_: unknown, slotProps: LabelProps): React.ReactElement => (
                  <InfoLabel {...slotProps} info={info}>
                      {label}
                  </InfoLabel>
              ),
          }
        : label;

    return (
        <FluentField
            label={labelSlot}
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
        </FluentField>
    );
};

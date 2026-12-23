import * as React from "react";
import { Checkbox as FluentCheckbox, CheckboxProps } from "@fluentui/react-components";

export interface CheckboxViewProps {
    label: string | undefined;
    checked: boolean;
    labelPosition: CheckboxProps["labelPosition"];
    shape: CheckboxProps["shape"];
    size: CheckboxProps["size"];
    disabled: boolean;
    onChange: (checked: boolean) => void;
}

export const CheckboxView = ({
    label,
    checked,
    labelPosition,
    shape,
    size,
    disabled,
    onChange,
}: CheckboxViewProps): React.ReactElement => (
    <FluentCheckbox
        label={label}
        checked={checked}
        labelPosition={labelPosition}
        shape={shape}
        size={size}
        disabled={disabled}
        onChange={(_ev, data) => onChange(data.checked === true)}
    />
);

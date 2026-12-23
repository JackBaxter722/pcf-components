import * as React from "react";
import { Switch as FluentSwitch, SwitchProps } from "@fluentui/react-components";

export interface SwitchViewProps {
    label: string | undefined;
    checked: boolean;
    labelPosition: SwitchProps["labelPosition"];
    size: SwitchProps["size"];
    disabled: boolean;
    disabledFocusable: boolean;
    onChange: (checked: boolean) => void;
}

export const SwitchView = ({
    label,
    checked,
    labelPosition,
    size,
    disabled,
    disabledFocusable,
    onChange,
}: SwitchViewProps): React.ReactElement => (
    <FluentSwitch
        label={label}
        checked={checked}
        labelPosition={labelPosition}
        size={size}
        disabled={disabled}
        disabledFocusable={disabledFocusable}
        onChange={(_ev, data) => onChange(data.checked)}
    />
);

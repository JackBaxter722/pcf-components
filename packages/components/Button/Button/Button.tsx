import * as React from "react";
import { Button as FluentButton, ButtonProps } from "@fluentui/react-components";

export interface ButtonViewProps {
    label: string;
    appearance: ButtonProps["appearance"];
    shape: ButtonProps["shape"];
    size: ButtonProps["size"];
    disabled: boolean;
    disabledFocusable: boolean;
    onClick: () => void;
}

export const ButtonView = ({
    label,
    appearance,
    shape,
    size,
    disabled,
    disabledFocusable,
    onClick,
}: ButtonViewProps): React.ReactElement => (
    <FluentButton
        appearance={appearance}
        shape={shape}
        size={size}
        disabled={disabled}
        disabledFocusable={disabledFocusable}
        onClick={onClick}
    >
        {label}
    </FluentButton>
);

import * as React from "react";
import { Button as FluentButton, ButtonProps } from "@fluentui/react-components";

export interface ButtonViewProps {
    label: string;
    appearance: ButtonProps["appearance"];
    shape: ButtonProps["shape"];
    disabled: boolean;
    onClick: () => void;
}

export const ButtonView = ({ label, appearance, shape, disabled, onClick }: ButtonViewProps): React.ReactElement => (
    <FluentButton appearance={appearance} shape={shape} disabled={disabled} onClick={onClick}>
        {label}
    </FluentButton>
);

import * as React from "react";
import { Badge as FluentBadge, BadgeProps } from "@fluentui/react-components";

export interface BadgeViewProps {
    content: string | undefined;
    appearance: BadgeProps["appearance"];
    color: BadgeProps["color"];
    shape: BadgeProps["shape"];
    size: BadgeProps["size"];
}

export const BadgeView = ({
    content,
    appearance,
    color,
    shape,
    size,
}: BadgeViewProps): React.ReactElement => (
    <FluentBadge appearance={appearance} color={color} shape={shape} size={size}>
        {content}
    </FluentBadge>
);

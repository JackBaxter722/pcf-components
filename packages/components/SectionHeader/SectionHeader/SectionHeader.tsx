import * as React from "react";
import { Badge, Divider, Link, typographyStyles } from "@fluentui/react-components";

const TITLE_STYLE = {
    small: typographyStyles.body1Strong,
    medium: typographyStyles.subtitle2,
    large: typographyStyles.subtitle1,
} as const;

export interface SectionHeaderViewProps {
    title: string;
    size: keyof typeof TITLE_STYLE;
    count: number | null | undefined;
    actionLabel: string | null;
    description: string | null;
    showDivider: boolean;
    disabled: boolean;
    onAction: () => void;
}

export const SectionHeaderView = ({
    title,
    size,
    count,
    actionLabel,
    description,
    showDivider,
    disabled,
    onAction,
}: SectionHeaderViewProps): React.ReactElement => (
    <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, minWidth: 0 }}>
                <div role="heading" aria-level={2} style={TITLE_STYLE[size]}>
                    {title}
                </div>
                {count !== null && count !== undefined ? (
                    <Badge appearance="tint" color="informative" shape="rounded">
                        {String(count)}
                    </Badge>
                ) : null}
            </div>
            {actionLabel ? (
                <Link as="button" disabled={disabled} onClick={onAction}>
                    {actionLabel}
                </Link>
            ) : null}
        </div>
        {description ? <div style={{ ...typographyStyles.caption1, opacity: 0.75 }}>{description}</div> : null}
        {showDivider ? <Divider /> : null}
    </div>
);

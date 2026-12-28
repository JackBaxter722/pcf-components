import * as React from "react";
import { Badge, BadgeProps, Button, Divider, typographyStyles } from "@fluentui/react-components";

export interface MetaItem {
    label?: string;
    value?: string;
}

export interface ActionItem {
    key: string;
    label: string;
    appearance?: "primary" | "secondary" | "outline" | "subtle" | "transparent";
    disabled?: boolean;
}

export interface PageHeaderViewProps {
    showBack: boolean;
    backLabel: string;
    title: string;
    badgeText: string | null;
    badgeColor: BadgeProps["color"];
    badgeAppearance: BadgeProps["appearance"];
    badgeShape: BadgeProps["shape"];
    badgeSize: BadgeProps["size"];
    subtitle: string | null;
    actions: ActionItem[];
    meta: MetaItem[];
    showDivider: boolean;
    disabled: boolean;
    onBack: () => void;
    onAction: (key: string) => void;
}

export const PageHeaderView = ({
    showBack,
    backLabel,
    title,
    badgeText,
    badgeColor,
    badgeAppearance,
    badgeShape,
    badgeSize,
    subtitle,
    actions,
    meta,
    showDivider,
    disabled,
    onBack,
    onAction,
}: PageHeaderViewProps): React.ReactElement => (
    <header style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {showBack ? (
            <div>
                <Button appearance="subtle" size="small" disabled={disabled} onClick={onBack}>
                    {`‹ ${backLabel}`}
                </Button>
            </div>
        ) : null}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
            <div style={{ display: "flex", flexDirection: "column", minWidth: 0 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <h1 style={{ margin: 0, ...typographyStyles.title3 }}>{title}</h1>
                    {badgeText ? (
                        <Badge appearance={badgeAppearance} color={badgeColor} shape={badgeShape} size={badgeSize}>
                            {badgeText}
                        </Badge>
                    ) : null}
                </div>
                {subtitle ? <div style={{ opacity: 0.75 }}>{subtitle}</div> : null}
            </div>
            {actions.length ? (
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                    {actions.map((a) => (
                        <Button
                            key={a.key}
                            appearance={a.appearance ?? "secondary"}
                            disabled={disabled || a.disabled === true}
                            onClick={() => onAction(a.key)}
                        >
                            {a.label}
                        </Button>
                    ))}
                </div>
            ) : null}
        </div>
        {meta.length ? (
            <dl style={{ display: "flex", flexWrap: "wrap", gap: "4px 24px", margin: 0 }}>
                {meta.map((m, i) => (
                    <div key={i} style={{ display: "flex", gap: 4 }}>
                        <dt style={{ ...typographyStyles.caption1, opacity: 0.75 }}>{m.label ? `${m.label}:` : ""}</dt>
                        <dd style={{ margin: 0, ...typographyStyles.caption1Strong }}>{m.value ?? ""}</dd>
                    </div>
                ))}
            </dl>
        ) : null}
        {showDivider ? <Divider /> : null}
    </header>
);

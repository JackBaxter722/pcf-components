import * as React from "react";
import { Button, typographyStyles } from "@fluentui/react-components";
import { resolveIcon } from "../../../core/icons";

const SIZE_PRESETS = {
    small: { icon: 24, title: typographyStyles.body1Strong },
    medium: { icon: 32, title: typographyStyles.subtitle2 },
    large: { icon: 40, title: typographyStyles.subtitle1 },
} as const;

export type EmptyStateSize = keyof typeof SIZE_PRESETS;

export interface EmptyStateViewProps {
    iconName: string | null;
    title: string;
    description: string | null;
    size: EmptyStateSize;
    primaryLabel: string | null;
    primaryDisabled: boolean;
    secondaryLabel: string | null;
    secondaryDisabled: boolean;
    onPrimary: () => void;
    onSecondary: () => void;
}

export const EmptyStateView = ({
    iconName,
    title,
    description,
    size,
    primaryLabel,
    primaryDisabled,
    secondaryLabel,
    secondaryDisabled,
    onPrimary,
    onSecondary,
}: EmptyStateViewProps): React.ReactElement => {
    const preset = SIZE_PRESETS[size];
    const Icon = resolveIcon(iconName ?? undefined) as React.ComponentType<React.SVGAttributes<SVGElement>> | undefined;

    return (
        <div
            style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
                gap: 8,
                padding: 24,
            }}
        >
            {Icon ? (
                <Icon
                    style={{ width: preset.icon, height: preset.icon, color: "var(--colorNeutralForeground3, #616161)" }}
                />
            ) : null}
            <div style={{ ...preset.title, margin: 0 }}>{title}</div>
            {description ? (
                <div style={{ ...typographyStyles.body1, opacity: 0.75, maxWidth: 480 }}>{description}</div>
            ) : null}
            {primaryLabel || secondaryLabel ? (
                <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
                    {primaryLabel ? (
                        <Button appearance="primary" disabled={primaryDisabled} onClick={onPrimary}>
                            {primaryLabel}
                        </Button>
                    ) : null}
                    {secondaryLabel ? (
                        <Button appearance="secondary" disabled={secondaryDisabled} onClick={onSecondary}>
                            {secondaryLabel}
                        </Button>
                    ) : null}
                </div>
            ) : null}
        </div>
    );
};

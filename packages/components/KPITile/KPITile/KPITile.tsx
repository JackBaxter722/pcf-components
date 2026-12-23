import * as React from "react";
import { tokens, typographyStyles } from "@fluentui/react-components";
import { resolveIcon } from "../../../core/icons";

export type KPITileSize = "small" | "medium" | "large";
export type TrendDirection = "up" | "down" | "flat";
export type TrendSentiment = "positive" | "negative" | "neutral";

const VALUE_STYLE: Record<KPITileSize, React.CSSProperties> = {
    small: typographyStyles.title3,
    medium: typographyStyles.title2,
    large: typographyStyles.title1,
};

const TREND_ARROW: Record<TrendDirection, string> = {
    up: "\u25b2",
    down: "\u25bc",
    flat: "\u2014",
};

const TREND_COLOR: Record<TrendSentiment, string> = {
    positive: tokens.colorStatusSuccessForeground1,
    negative: tokens.colorStatusDangerForeground1,
    neutral: tokens.colorNeutralForeground3,
};

export interface KPITileViewProps {
    iconName: string | null;
    label: string;
    value: string;
    description: string | null;
    trendValue: string | null;
    trendDirection: TrendDirection;
    trendSentiment: TrendSentiment;
    size: KPITileSize;
    clickable: boolean;
    onSelect: () => void;
}

export const KPITileView = ({
    iconName,
    label,
    value,
    description,
    trendValue,
    trendDirection,
    trendSentiment,
    size,
    clickable,
    onSelect,
}: KPITileViewProps): React.ReactElement => {
    const Icon = iconName ? (resolveIcon(iconName) as React.ComponentType<React.SVGAttributes<SVGElement>> | undefined) : undefined;

    const content = (
        <div style={{ display: "flex", flexDirection: "column", gap: 4, padding: 12 }}>
            {Icon ? <Icon style={{ width: 20, height: 20, color: tokens.colorNeutralForeground3 }} /> : null}
            <div style={{ ...typographyStyles.caption1, color: tokens.colorNeutralForeground3 }}>{label}</div>
            <div style={VALUE_STYLE[size]}>{value}</div>
            {description ? (
                <div style={{ ...typographyStyles.caption1, color: tokens.colorNeutralForeground3 }}>{description}</div>
            ) : null}
            {trendValue ? (
                <div style={{ ...typographyStyles.caption1Strong, color: TREND_COLOR[trendSentiment] }}>
                    {TREND_ARROW[trendDirection]} {trendValue}
                </div>
            ) : null}
        </div>
    );

    if (!clickable) {
        return content;
    }

    return (
        <button
            type="button"
            onClick={onSelect}
            style={{ all: "unset", cursor: "pointer", display: "block" }}
        >
            {content}
        </button>
    );
};

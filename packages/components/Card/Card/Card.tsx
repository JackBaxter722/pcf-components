import * as React from "react";
import { Badge, BadgeProps, Button, Card, CardProps, typographyStyles } from "@fluentui/react-components";
import { resolveIcon } from "../../../core/icons";

export interface CardViewProps {
    appearance: "filled" | "filled-alternative" | "outline" | "subtle";
    orientation: "vertical" | "horizontal";
    size: "small" | "medium" | "large";
    focusMode: CardProps["focusMode"];
    disabled: boolean;
    iconName: string | null;
    title: string;
    subtitle: string | null;
    body: string | null;
    badgeText: string | null;
    badgeColor: BadgeProps["color"];
    primaryActionLabel: string | null;
    primaryActionDisabled: boolean;
    secondaryActionLabel: string | null;
    secondaryActionDisabled: boolean;
    clickable: boolean;
    onSelect: () => void;
    onPrimaryAction: () => void;
    onSecondaryAction: () => void;
}

export const CardView = ({
    appearance,
    orientation,
    size,
    focusMode,
    disabled,
    iconName,
    title,
    subtitle,
    body,
    badgeText,
    badgeColor,
    primaryActionLabel,
    primaryActionDisabled,
    secondaryActionLabel,
    secondaryActionDisabled,
    clickable,
    onSelect,
    onPrimaryAction,
    onSecondaryAction,
}: CardViewProps): React.ReactElement => {
    const Icon = iconName ? (resolveIcon(iconName) as React.ComponentType<React.SVGAttributes<SVGElement>> | undefined) : undefined;
    const hasActions = Boolean(primaryActionLabel) || Boolean(secondaryActionLabel);
    const interactive = clickable && !disabled;

    // Fluent's own Card docs model a clickable card via a nested Button/Link as the real
    // activation target (focusMode="off"), not role="button" on the Card itself -- but this
    // control's whole-tile-click design predates that guidance and isn't being redesigned here.
    // What was a real bug (confirmed against Card's real root, a plain <div> with no native
    // Enter/Space handling): role="button" with no keyboard activation at all. Fixed with the
    // standard ARIA authoring-practices recipe for a div[role=button], guarded so a key event
    // that bubbled up from a nested action Button doesn't double-activate the card.
    const onCardKeyDown = interactive
        ? (e: React.KeyboardEvent<HTMLDivElement>): void => {
              if (e.target !== e.currentTarget) return;
              if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onSelect();
              }
          }
        : undefined;

    return (
        <Card
            appearance={appearance}
            orientation={orientation}
            size={size}
            focusMode={focusMode}
            disabled={disabled}
            onClick={interactive ? onSelect : undefined}
            onKeyDown={onCardKeyDown}
            style={interactive ? { cursor: "pointer" } : undefined}
            role={interactive ? "button" : undefined}
            tabIndex={interactive ? 0 : undefined}
        >
            <div style={{ display: "flex", alignItems: "flex-start", gap: 8 }}>
                {Icon ? <Icon style={{ width: 20, height: 20, flexShrink: 0 }} /> : null}
                <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 2 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <span style={typographyStyles.body1Strong}>{title}</span>
                        {badgeText ? <Badge color={badgeColor}>{badgeText}</Badge> : null}
                    </div>
                    {subtitle ? <span style={typographyStyles.caption1}>{subtitle}</span> : null}
                </div>
            </div>
            {body ? <div style={{ ...typographyStyles.body1, whiteSpace: "pre-wrap" }}>{body}</div> : null}
            {hasActions ? (
                <div style={{ display: "flex", gap: 8 }}>
                    {primaryActionLabel ? (
                        <Button
                            appearance="primary"
                            disabled={primaryActionDisabled}
                            onClick={(e) => {
                                e.stopPropagation();
                                onPrimaryAction();
                            }}
                        >
                            {primaryActionLabel}
                        </Button>
                    ) : null}
                    {secondaryActionLabel ? (
                        <Button
                            appearance="secondary"
                            disabled={secondaryActionDisabled}
                            onClick={(e) => {
                                e.stopPropagation();
                                onSecondaryAction();
                            }}
                        >
                            {secondaryActionLabel}
                        </Button>
                    ) : null}
                </div>
            ) : null}
        </Card>
    );
};

import * as React from "react";
import { Avatar, AvatarProps, Badge, BadgeProps, Button } from "@fluentui/react-components";
import type { PresenceBadgeStatus } from "@fluentui/react-components";
import { iconElement } from "../../../core/icons";

export interface ActionItem {
    key: string;
    label: string;
    iconName?: string;
    disabled?: boolean;
}

export interface ProfileCardViewProps {
    name: string;
    secondary: string | null;
    imageUrl: string | null;
    color: AvatarProps["color"];
    size: AvatarProps["size"];
    presenceStatus: PresenceBadgeStatus | "none";
    badgeText: string | null;
    badgeColor: BadgeProps["color"];
    badgeAppearance: BadgeProps["appearance"];
    badgeShape: BadgeProps["shape"];
    badgeSize: BadgeProps["size"];
    clickable: boolean;
    actions: ActionItem[];
    onSelect: () => void;
    onAction: (key: string) => void;
}

export const ProfileCardView = ({
    name,
    secondary,
    imageUrl,
    color,
    size,
    presenceStatus,
    badgeText,
    badgeColor,
    badgeAppearance,
    badgeShape,
    badgeSize,
    clickable,
    actions,
    onSelect,
    onAction,
}: ProfileCardViewProps): React.ReactElement => {
    // Same keyboard-accessible div[role=button] recipe already fixed for Card: Card/this
    // root is a plain div with no native Enter/Space handling, so a bare role="button" would be
    // unreachable by keyboard without this. Guarded by e.target === e.currentTarget so a key
    // event bubbling up from an action Button doesn't also fire OnSelect.
    const onCardKeyDown = clickable
        ? (e: React.KeyboardEvent<HTMLDivElement>): void => {
              if (e.target !== e.currentTarget) return;
              if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onSelect();
              }
          }
        : undefined;

    return (
        <div
            onClick={clickable ? onSelect : undefined}
            onKeyDown={onCardKeyDown}
            style={{ display: "flex", flexDirection: "column", gap: 8, cursor: clickable ? "pointer" : undefined }}
            role={clickable ? "button" : undefined}
            tabIndex={clickable ? 0 : undefined}
        >
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <Avatar
                    name={name}
                    image={imageUrl ? { src: imageUrl } : undefined}
                    color={color}
                    size={size}
                    badge={presenceStatus !== "none" ? { status: presenceStatus } : undefined}
                />
                <div style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <span style={{ fontWeight: 600 }}>{name}</span>
                        {badgeText ? (
                            <Badge appearance={badgeAppearance} color={badgeColor} shape={badgeShape} size={badgeSize}>
                                {badgeText}
                            </Badge>
                        ) : null}
                    </div>
                    {secondary ? <span style={{ opacity: 0.75, fontSize: 12 }}>{secondary}</span> : null}
                </div>
            </div>
            {actions.length ? (
                <div style={{ display: "flex", gap: 4 }}>
                    {actions.map((a) => {
                        const icon = iconElement(a.iconName);
                        return (
                            <Button
                                key={a.key}
                                appearance="subtle"
                                disabled={a.disabled}
                                icon={icon}
                                aria-label={icon ? a.label : undefined}
                                onClick={(e) => {
                                    e.stopPropagation();
                                    onAction(a.key);
                                }}
                            >
                                {icon ? undefined : a.label}
                            </Button>
                        );
                    })}
                </div>
            ) : null}
        </div>
    );
};

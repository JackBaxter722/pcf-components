import * as React from "react";
import { Avatar, Badge, Button, Input, typographyStyles } from "@fluentui/react-components";
import { resolveIcon } from "../../../core/icons";

const SearchIcon = resolveIcon("Search") as React.ComponentType<React.SVGAttributes<SVGElement>>;
const AlertIcon = resolveIcon("Alert") as React.ComponentType<React.SVGAttributes<SVGElement>>;

export interface AppHeaderViewProps {
    title: string;
    showMenuButton: boolean;
    showSearch: boolean;
    searchValue: string;
    searchPlaceholder: string;
    showNotifications: boolean;
    notificationCount: number;
    showUser: boolean;
    userDisplayName: string | null;
    onMenuToggle: () => void;
    onSearchChange: (value: string) => void;
    onSearchSubmit: () => void;
    onNotificationsClick: () => void;
    onUserClick: () => void;
}

export const AppHeaderView = ({
    title,
    showMenuButton,
    showSearch,
    searchValue,
    searchPlaceholder,
    showNotifications,
    notificationCount,
    showUser,
    userDisplayName,
    onMenuToggle,
    onSearchChange,
    onSearchSubmit,
    onNotificationsClick,
    onUserClick,
}: AppHeaderViewProps): React.ReactElement => (
    <header style={{ display: "flex", alignItems: "center", gap: 12, padding: "8px 12px" }}>
        {showMenuButton ? (
            <Button appearance="transparent" onClick={onMenuToggle} aria-label="Toggle menu">
                {"\u2630"}
            </Button>
        ) : null}
        <div style={{ ...typographyStyles.subtitle1, whiteSpace: "nowrap" }}>{title}</div>
        {showSearch ? (
            <Input
                contentBefore={<SearchIcon />}
                value={searchValue}
                placeholder={searchPlaceholder}
                style={{ flex: 1, maxWidth: 360 }}
                onChange={(_e, data) => onSearchChange(data.value)}
                onKeyDown={(e) => {
                    if (e.key === "Enter") onSearchSubmit();
                }}
            />
        ) : (
            <div style={{ flex: 1 }} />
        )}
        {showNotifications ? (
            <Button
                appearance="transparent"
                onClick={onNotificationsClick}
                aria-label={notificationCount > 0 ? `Notifications, ${notificationCount} unread` : "Notifications"}
                style={{ position: "relative" }}
            >
                <AlertIcon />
                {notificationCount > 0 ? (
                    <Badge
                        appearance="filled"
                        color="danger"
                        size="small"
                        style={{ position: "absolute", top: 2, right: 2 }}
                    >
                        {notificationCount}
                    </Badge>
                ) : null}
            </Button>
        ) : null}
        {showUser ? (
            <Button appearance="transparent" onClick={onUserClick} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <Avatar name={userDisplayName ?? undefined} size={28} />
                <span>{userDisplayName ?? ""}</span>
            </Button>
        ) : null}
    </header>
);

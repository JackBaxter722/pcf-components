import * as React from "react";
import { Menu, MenuItem, MenuList, MenuPopover, MenuTrigger, typographyStyles } from "@fluentui/react-components";
import { DatasetItem } from "../../../core/dataset";
import { iconElement } from "../../../core/icons";

export interface ActionItem {
    key: string;
    label: string;
    iconName?: string;
    disabled?: boolean;
}

export interface ContextMenuListViewProps {
    items: DatasetItem[];
    actions: ActionItem[];
    selectedKey: string;
    onSelect: (item: DatasetItem) => void;
    onAction: (item: DatasetItem, action: ActionItem) => void;
}

function Row({
    item,
    actions,
    selected,
    onSelect,
    onAction,
}: {
    item: DatasetItem;
    actions: ActionItem[];
    selected: boolean;
    onSelect: (item: DatasetItem) => void;
    onAction: (item: DatasetItem, action: ActionItem) => void;
}): React.ReactElement {
    const icon = iconElement(item.iconName);

    // openOnContext is a real Menu prop (react-menu's useMenu.js): it captures the triggering
    // 'contextmenu' event's coordinates and positions MenuPopover there. The keyboard path needs
    // no separate handling -- the browser itself fires a native 'contextmenu' event at a focused
    // element when the OS context-menu key or Shift+F10 is pressed, which this listens to the
    // same as a real right-click, as long as the row is focusable (tabIndex=0 below).
    return (
        <Menu openOnContext>
            <MenuTrigger disableButtonEnhancement>
                <div
                    role="button"
                    tabIndex={item.disabled ? -1 : 0}
                    aria-disabled={item.disabled || undefined}
                    aria-current={selected || undefined}
                    onClick={() => {
                        if (!item.disabled) onSelect(item);
                    }}
                    onKeyDown={(e) => {
                        if (item.disabled) return;
                        if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            onSelect(item);
                        }
                    }}
                    style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 8,
                        padding: "6px 8px",
                        borderRadius: 4,
                        cursor: item.disabled ? undefined : "pointer",
                        opacity: item.disabled ? 0.5 : 1,
                        background: selected ? "var(--colorNeutralBackground1Selected, rgba(0,0,0,0.06))" : undefined,
                    }}
                >
                    {icon ? <span style={{ display: "flex", flexShrink: 0 }}>{icon}</span> : null}
                    <div style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column" }}>
                        <span style={typographyStyles.body1}>{item.text}</span>
                        {item.secondaryText ? <span style={{ ...typographyStyles.caption1, opacity: 0.75 }}>{item.secondaryText}</span> : null}
                    </div>
                </div>
            </MenuTrigger>
            <MenuPopover>
                <MenuList>
                    {actions.map((a) => (
                        <MenuItem key={a.key} icon={iconElement(a.iconName)} disabled={a.disabled} onClick={() => onAction(item, a)}>
                            {a.label}
                        </MenuItem>
                    ))}
                </MenuList>
            </MenuPopover>
        </Menu>
    );
}

export const ContextMenuListView = ({ items, actions, selectedKey, onSelect, onAction }: ContextMenuListViewProps): React.ReactElement => (
    <div style={{ display: "flex", flexDirection: "column" }}>
        {items.map((item) => (
            <Row key={item.key} item={item} actions={actions} selected={item.key === selectedKey} onSelect={onSelect} onAction={onAction} />
        ))}
    </div>
);

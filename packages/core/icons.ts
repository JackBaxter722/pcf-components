// Curated icon registry (ADR-0003 decision 2): a closed list of named imports, so a control that
// uses ItemIconName pays for exactly these icons and never the whole @fluentui/react-icons
// package. Deliberately NOT re-exported from index.ts — only icon-using controls import it.
import * as React from "react";
import {
    Add20Regular,
    Alert20Regular,
    Building20Regular,
    Calendar20Regular,
    Checkmark20Regular,
    ClipboardTaskListLtr20Regular,
    Copy20Regular,
    Cube20Regular,
    DataBarVertical20Regular,
    Delete20Regular,
    Dismiss20Regular,
    Document20Regular,
    Edit20Regular,
    Folder20Regular,
    Home20Regular,
    Info20Regular,
    Map20Regular,
    MoreHorizontal20Regular,
    PeopleTeam20Regular,
    Person20Regular,
    ReOrderDotsVertical20Regular,
    Search20Regular,
    Settings20Regular,
    Warning20Regular,
    Wrench20Regular,
} from "@fluentui/react-icons";

export type IconComponent = React.ComponentType<{ className?: string }>;

const REGISTRY: Record<string, IconComponent> = {
    Add: Add20Regular,
    Alert: Alert20Regular,
    Building: Building20Regular,
    Calendar: Calendar20Regular,
    Checkmark: Checkmark20Regular,
    Clipboard: ClipboardTaskListLtr20Regular,
    Copy: Copy20Regular,
    Cube: Cube20Regular,
    Chart: DataBarVertical20Regular,
    Delete: Delete20Regular,
    Dismiss: Dismiss20Regular,
    Document: Document20Regular,
    Edit: Edit20Regular,
    Folder: Folder20Regular,
    Home: Home20Regular,
    Info: Info20Regular,
    Map: Map20Regular,
    MoreHorizontal: MoreHorizontal20Regular,
    Team: PeopleTeam20Regular,
    Person: Person20Regular,
    ReorderHandle: ReOrderDotsVertical20Regular,
    Search: Search20Regular,
    Settings: Settings20Regular,
    Warning: Warning20Regular,
    Wrench: Wrench20Regular,
};

export const ICON_NAMES = Object.keys(REGISTRY);

export function resolveIcon(name: string | undefined): IconComponent | undefined {
    return name ? REGISTRY[name] : undefined;
}

/** Element for use in an icon slot, or undefined when the name is unknown/empty. */
export function iconElement(name: string | undefined): React.ReactElement | undefined {
    const Icon = resolveIcon(name);
    return Icon ? React.createElement(Icon) : undefined;
}

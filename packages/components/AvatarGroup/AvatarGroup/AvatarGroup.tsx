import * as React from "react";
import {
    AvatarGroup as FluentAvatarGroup,
    AvatarGroupItem,
    AvatarGroupPopover,
    partitionAvatarGroupItems,
} from "@fluentui/react-components";
import type { AvatarProps, AvatarSize } from "@fluentui/react-components";

export type AvatarColor = NonNullable<AvatarProps["color"]>;

export interface Person {
    key: string;
    name: string;
    secondary?: string;
    imageUrl?: string;
    color: AvatarColor;
}

export interface AvatarGroupViewProps {
    people: Person[];
    layout: "spread" | "stack" | "pie";
    size: AvatarSize;
    maxInlineItems: number | undefined;
    indicator: "count" | "icon" | undefined;
    onSelect: (person: Person) => void;
}

export const AvatarGroupView = ({
    people,
    layout,
    size,
    maxInlineItems,
    indicator,
    onSelect,
}: AvatarGroupViewProps): React.ReactElement => {
    const parts = partitionAvatarGroupItems({ items: people, layout, maxInlineItems });

    const renderItem = (person: Person): React.ReactElement => {
        const activate = (): void => onSelect(person);
        return (
            <AvatarGroupItem
                key={person.key}
                name={person.name}
                color={person.color}
                image={person.imageUrl ? { src: person.imageUrl } : undefined}
                root={{
                    role: "button",
                    title: person.secondary ? `${person.name} — ${person.secondary}` : person.name,
                    tabIndex: 0,
                    onClick: activate,
                    onKeyDown: (e: React.KeyboardEvent) => {
                        if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            activate();
                        }
                    },
                }}
                overflowLabel={person.secondary ? { children: `${person.name}, ${person.secondary}` } : undefined}
            />
        );
    };

    const Group = FluentAvatarGroup as React.ComponentType<React.ComponentProps<typeof FluentAvatarGroup>>;
    const Popover = AvatarGroupPopover as React.ComponentType<React.ComponentProps<typeof AvatarGroupPopover>>;
    return (
        <Group layout={layout} size={size}>
            {parts.inlineItems.map((person) => renderItem(person))}
            {parts.overflowItems ? (
                <Popover indicator={indicator}>{parts.overflowItems.map((person) => renderItem(person))}</Popover>
            ) : undefined}
        </Group>
    );
};

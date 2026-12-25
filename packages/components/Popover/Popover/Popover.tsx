import * as React from "react";
import {
    Button,
    Popover as FluentPopover,
    PopoverSurface,
    PopoverTrigger,
} from "@fluentui/react-components";
import type { PositioningProps } from "@fluentui/react-components";
import { DatasetItem } from "../../../core/dataset";
import { OpenState, useOpenState } from "../../../core/openState";

export type Position = NonNullable<PositioningProps["position"]>;
export type Align = NonNullable<PositioningProps["align"]>;

export interface PopoverViewProps {
    state: OpenState;
    disabled: boolean;
    triggerLabel: string;
    triggerAppearance: "secondary" | "primary" | "outline" | "subtle" | "transparent";
    title: string;
    body: string;
    position: Position;
    align: Align;
    appearance: "brand" | "inverted" | undefined;
    size: "small" | "medium" | "large";
    withArrow: boolean;
    trapFocus: boolean;
    inline: boolean;
    openOnHover: boolean;
    closeOnScroll: boolean;
    items: DatasetItem[];
    onOpenChange: (open: boolean) => void;
    onSelect: (item: DatasetItem) => void;
}

export const PopoverView: React.FC<PopoverViewProps> = (props) => {
    const open = useOpenState(props.state);
    return (
        <FluentPopover
            open={open}
            onOpenChange={(_e: unknown, data: { open: boolean }) => props.onOpenChange(data.open)}
            positioning={{ position: props.position, align: props.align }}
            appearance={props.appearance}
            size={props.size}
            withArrow={props.withArrow}
            trapFocus={props.trapFocus}
            inline={props.inline}
            openOnHover={props.openOnHover}
            closeOnScroll={props.closeOnScroll}
        >
            <PopoverTrigger disableButtonEnhancement>
                <Button appearance={props.triggerAppearance} disabled={props.disabled}>
                    {props.triggerLabel}
                </Button>
            </PopoverTrigger>
            <PopoverSurface
                // Fluent's own PopoverBestPractices.md: "If there are no interactive items in the Popover
                // content, set tabIndex={-1} on the PopoverSurface and give it an accessible name." With no
                // Items, title/body are plain text with nothing to focus or announce a name for otherwise.
                {...(props.items.length === 0
                    ? { tabIndex: -1, "aria-label": props.title || props.body || props.triggerLabel }
                    : undefined)}
            >
                {props.title ? <div key="title" style={{ fontWeight: 600, marginBottom: 4 }}>{props.title}</div> : undefined}
                {props.body ? <div key="body">{props.body}</div> : undefined}
                {props.items.length ? (
                    <div key="items" style={{ display: "flex", flexDirection: "column", alignItems: "stretch", gap: 4, marginTop: 8 }}>
                        {props.items.map((item) => (
                            <Button key={item.key} appearance="subtle" disabled={item.disabled} onClick={() => props.onSelect(item)}>
                                {item.text}
                            </Button>
                        ))}
                    </div>
                ) : undefined}
            </PopoverSurface>
        </FluentPopover>
    );
};

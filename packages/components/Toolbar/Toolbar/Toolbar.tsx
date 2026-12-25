import * as React from "react";
import {
    Toolbar as FluentToolbar,
    ToolbarButton,
    ToolbarDivider,
    ToolbarRadioButton,
    ToolbarRadioGroup,
    ToolbarToggleButton,
} from "@fluentui/react-components";
import { DatasetItem } from "../../../core/dataset";
import { iconElement } from "../../../core/icons";
import { Store, useStore } from "../../../core/store";

export type CheckedValues = Record<string, string[]>;

const DEFAULT_GROUP = "default";

export const groupOf = (item: DatasetItem): string => item.value ?? DEFAULT_GROUP;
export const isChecked = (item: DatasetItem): boolean => item.itemType === "toggle" || item.itemType === "radio";

export interface ToolbarViewProps {
    items: DatasetItem[];
    ariaLabel: string | undefined;
    size: "small" | "medium" | "large";
    vertical: boolean;
    appearance: "subtle" | "transparent" | "primary";
    disabled: boolean;
    checked: Store<CheckedValues>;
    onSelect: (item: DatasetItem) => void;
    onCheckedChange: (name: string, checkedItems: string[]) => void;
}

export function ToolbarView(props: ToolbarViewProps): React.ReactElement {
    const checkedValues = useStore(props.checked);
    const { appearance } = props;

    const children: React.ReactElement[] = [];
    for (let i = 0; i < props.items.length; i++) {
        const item = props.items[i];
        const common = {
            icon: iconElement(item.iconName),
            disabled: item.disabled || props.disabled,
            disabledFocusable: item.disabledFocusable,
            appearance,
        };
        if (item.itemType === "divider") {
            children.push(<ToolbarDivider key={item.key} />);
        } else if (item.itemType === "toggle") {
            children.push(<ToolbarToggleButton key={item.key} {...common} name={groupOf(item)} value={item.key}>{item.text}</ToolbarToggleButton>);
        } else if (item.itemType === "radio") {
            // Consecutive radio items of one group share a ToolbarRadioGroup.
            const group = groupOf(item);
            const run: DatasetItem[] = [item];
            while (i + 1 < props.items.length && props.items[i + 1].itemType === "radio" && groupOf(props.items[i + 1]) === group) {
                run.push(props.items[++i]);
            }
            children.push(
                <ToolbarRadioGroup key={item.key}>
                    {run.map((r) => (
                        <ToolbarRadioButton
                            key={r.key}
                            icon={iconElement(r.iconName)}
                            disabled={r.disabled || props.disabled}
                            disabledFocusable={r.disabledFocusable}
                            appearance={appearance}
                            name={group}
                            value={r.key}
                        >
                            {r.text}
                        </ToolbarRadioButton>
                    ))}
                </ToolbarRadioGroup>,
            );
        } else {
            children.push(<ToolbarButton key={item.key} {...common} onClick={() => props.onSelect(item)}>{item.text}</ToolbarButton>);
        }
    }

    return (
        <FluentToolbar
            aria-label={props.ariaLabel ?? undefined}
            size={props.size}
            vertical={props.vertical}
            checkedValues={checkedValues}
            onCheckedValueChange={(_e, data) => props.onCheckedChange(data.name, data.checkedItems)}
        >
            {children}
        </FluentToolbar>
    );
}

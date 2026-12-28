import * as React from "react";
import {
    Breadcrumb as FluentBreadcrumb,
    BreadcrumbButton,
    BreadcrumbDivider,
    BreadcrumbItem,
    BreadcrumbProps,
    Button,
    Menu,
    MenuItem,
    MenuList,
    MenuPopover,
    MenuTrigger,
    partitionBreadcrumbItems,
} from "@fluentui/react-components";
import { DatasetItem } from "../../../core/dataset";

export interface BreadcrumbViewProps {
    items: DatasetItem[];
    maxDisplayedItems: number;
    overflowIndex: number | undefined;
    size: BreadcrumbProps["size"];
    focusMode: BreadcrumbProps["focusMode"];
    disabled: boolean;
    rootRef: (el: HTMLElement | null) => void;
    onSelect: (item: DatasetItem) => void;
}

export const BreadcrumbView = ({
    items,
    maxDisplayedItems,
    overflowIndex,
    size,
    focusMode,
    disabled,
    rootRef,
    onSelect,
}: BreadcrumbViewProps): React.ReactElement => {
    const parts = partitionBreadcrumbItems({
        items,
        maxDisplayedItems: maxDisplayedItems > 0 ? Math.max(maxDisplayedItems, 2) : items.length,
        overflowIndex,
    });
    const lastKey = items.length ? items[items.length - 1].key : undefined;

    const renderItem = (item: DatasetItem, withDivider: boolean): React.ReactElement[] => {
        const current = item.key === lastKey;
        const els = [
            <BreadcrumbItem key={`item-${item.key}`}>
                <BreadcrumbButton
                    current={current}
                    disabled={item.disabled || disabled}
                    onClick={current ? undefined : () => onSelect(item)}
                >
                    {item.text}
                </BreadcrumbButton>
            </BreadcrumbItem>,
        ];
        if (withDivider) els.push(<BreadcrumbDivider key={`div-${item.key}`} />);
        return els;
    };

    const children: React.ReactElement[] = [];
    parts.startDisplayedItems.forEach((item, i, arr) => {
        const more = i < arr.length - 1 || !!parts.overflowItems?.length || !!parts.endDisplayedItems?.length;
        children.push(...renderItem(item, more));
    });
    if (parts.overflowItems?.length) {
        children.push(
            <BreadcrumbItem key="overflow">
                <Menu>
                    <MenuTrigger disableButtonEnhancement>
                        <Button appearance="subtle" aria-label="More path segments">
                            …
                        </Button>
                    </MenuTrigger>
                    <MenuPopover>
                        <MenuList>
                            {parts.overflowItems.map((item) => (
                                <MenuItem key={item.key} disabled={item.disabled} onClick={() => onSelect(item)}>
                                    {item.text}
                                </MenuItem>
                            ))}
                        </MenuList>
                    </MenuPopover>
                </Menu>
            </BreadcrumbItem>,
        );
        if (parts.endDisplayedItems?.length) children.push(<BreadcrumbDivider key="div-overflow" />);
    }
    (parts.endDisplayedItems ?? []).forEach((item, i, arr) => children.push(...renderItem(item, i < arr.length - 1)));

    return (
        <div ref={rootRef}>
            <FluentBreadcrumb aria-label="Breadcrumb" size={size} focusMode={focusMode}>
                {children}
            </FluentBreadcrumb>
        </div>
    );
};

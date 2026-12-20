import * as React from "react";
import {
    Button,
    Menu as FluentMenu,
    MenuDivider,
    MenuGroup,
    MenuGroupHeader,
    MenuItem,
    MenuItemCheckbox,
    MenuItemRadio,
    MenuList,
    MenuPopover,
    MenuProps,
    MenuTrigger,
} from "@fluentui/react-components";
import type { PositioningProps } from "@fluentui/react-components";

export type Position = NonNullable<PositioningProps["position"]>;
export type Align = NonNullable<PositioningProps["align"]>;
import { DatasetItem, ItemTreeNode, buildItemTree } from "../../../core/dataset";
import { iconElement } from "../../../core/icons";
import { OpenState, useOpenState } from "../../../core/openState";

type CheckedValues = Record<string, string[]>;

const DEFAULT_GROUP = "default";

const groupOf = (item: DatasetItem): string => item.value ?? DEFAULT_GROUP;
const isSelectable = (item: DatasetItem): boolean => item.itemType === "checkbox" || item.itemType === "radio";

/** Checked values live in the control instance so they can be exposed as outputs; a hook mirrors them into React. */
export class CheckedState {
    values: CheckedValues = {};
    private signature: string | undefined;
    private readonly listeners = new Set<() => void>();

    /** Re-seeds from ItemChecked only when keys/types/groups/checked flags changed. */
    reseed(items: DatasetItem[]): void {
        const selectable = items.filter(isSelectable);
        const signature = JSON.stringify(selectable.map((i) => [i.key, i.itemType, groupOf(i), i.checked]));
        if (signature === this.signature) return;
        this.signature = signature;
        const values: CheckedValues = {};
        selectable.forEach((item) => {
            if (!item.checked) return;
            const group = values[groupOf(item)] ?? [];
            if (item.itemType === "radio" && group.length) return;
            values[groupOf(item)] = [...group, item.key];
        });
        this.values = values;
        this.listeners.forEach((l) => l());
    }

    set(name: string, checkedItems: string[]): void {
        this.values = { ...this.values, [name]: checkedItems };
        this.listeners.forEach((l) => l());
    }

    get keys(): string[] {
        return Object.values(this.values).flat();
    }

    subscribe(listener: () => void): () => void {
        this.listeners.add(listener);
        return () => {
            this.listeners.delete(listener);
        };
    }
}

function useChecked(state: CheckedState): CheckedValues {
    const [values, setValues] = React.useState(state.values);
    React.useEffect(() => {
        setValues(state.values);
        return state.subscribe(() => setValues(state.values));
    }, [state]);
    return values;
}

export interface MenuViewProps {
    items: DatasetItem[];
    label: string;
    appearance: "secondary" | "primary" | "outline" | "subtle" | "transparent";
    size: "small" | "medium" | "large";
    openOnHover: boolean;
    persistOnItemClick: boolean;
    position: Position;
    align: Align;
    disabled: boolean;
    openState: OpenState;
    checkedState: CheckedState;
    onOpenChange: (open: boolean) => void;
    onSelect: (item: DatasetItem) => void;
    onCheckedChange: (name: string, checkedItems: string[]) => void;
}

// Descendants beyond the first submenu level are flattened into that submenu's list.
function flatten(nodes: ItemTreeNode[]): DatasetItem[] {
    return nodes.flatMap((n) => [n.item, ...flatten(n.children)]);
}

interface Entry {
    item: DatasetItem;
    sub?: DatasetItem[];
}

export function MenuView(props: MenuViewProps): React.ReactElement {
    const open = useOpenState(props.openState);
    const checkedValues = useChecked(props.checkedState);

    const menuProps = (entries: Entry[]): Omit<MenuProps, "children"> => ({
        checkedValues,
        onCheckedValueChange: (_e: unknown, data: { name: string; checkedItems: string[] }) =>
            props.onCheckedChange(data.name, data.checkedItems),
        hasIcons: entries.some((e) => !!iconElement(e.item.iconName)),
        hasCheckmarks: entries.some((e) => isSelectable(e.item)),
        persistOnItemClick: props.persistOnItemClick,
    });

    const menu = (
        p: Omit<MenuProps, "children"> & { key?: string },
        trigger: React.ReactElement,
        popover: React.ReactElement,
    ): React.ReactElement => // MenuProps requires `children`, which createElement supplies from the trailing arguments.
        React.createElement(FluentMenu, p as MenuProps, trigger, popover);

    const renderItem = ({ item, sub }: Entry): React.ReactElement => {
        const common = {
            key: item.key,
            disabled: item.disabled,
            icon: iconElement(item.iconName),
            secondaryContent: item.secondaryText,
        };
        if (sub) {
            const subEntries = sub.map((i) => ({ item: i }));
            return menu(
                { key: item.key, ...menuProps(subEntries) },
                <MenuTrigger disableButtonEnhancement>
                    <MenuItem {...common}>{item.text}</MenuItem>
                </MenuTrigger>,
                <MenuPopover>
                    <MenuList>{renderList(subEntries)}</MenuList>
                </MenuPopover>,
            );
        }
        // Checkbox/radio items raise OnChange only: a second OnSelect would overwrite EventName/EventValue.
        if (item.itemType === "checkbox" || item.itemType === "radio") {
            const selectable = { ...common, name: groupOf(item), value: item.key };
            const SelectableItem = item.itemType === "checkbox" ? MenuItemCheckbox : MenuItemRadio;
            return <SelectableItem {...selectable}>{item.text}</SelectableItem>;
        }
        return <MenuItem {...common} onClick={() => props.onSelect(item)}>{item.text}</MenuItem>;
    };

    // A header opens a MenuGroup that runs until the next header or divider.
    const renderList = (entries: Entry[]): React.ReactElement[] => {
        const nodes: React.ReactElement[] = [];
        for (let i = 0; i < entries.length; i++) {
            const { item } = entries[i];
            if (item.itemType === "divider") {
                nodes.push(<MenuDivider key={item.key} />);
            } else if (item.itemType === "header") {
                const members: Entry[] = [];
                while (i + 1 < entries.length && !["header", "divider"].includes(entries[i + 1].item.itemType)) {
                    members.push(entries[++i]);
                }
                nodes.push(
                    <MenuGroup key={item.key}>
                        <MenuGroupHeader>{item.text}</MenuGroupHeader>
                        {members.map(renderItem)}
                    </MenuGroup>,
                );
            } else {
                nodes.push(renderItem(entries[i]));
            }
        }
        return nodes;
    };

    // Dividers/headers never own a submenu: their children are promoted to the same level after them.
    const toEntries = (nodes: ItemTreeNode[]): Entry[] =>
        nodes.flatMap((node): Entry[] => {
            if (["divider", "header"].includes(node.item.itemType)) return [{ item: node.item }, ...toEntries(node.children)];
            return [{ item: node.item, sub: node.children.length ? flatten(node.children) : undefined }];
        });
    const rootEntries = toEntries(buildItemTree(props.items));

    return menu(
        {
            open,
            onOpenChange: (_e: unknown, data: { open: boolean }) => props.onOpenChange(data.open),
            openOnHover: props.openOnHover,
            positioning: { position: props.position, align: props.align },
            ...menuProps(rootEntries),
        },
        <MenuTrigger disableButtonEnhancement>
            <Button appearance={props.appearance} size={props.size} disabled={props.disabled}>
                {props.label}
            </Button>
        </MenuTrigger>,
        <MenuPopover>
            <MenuList>{renderList(rootEntries)}</MenuList>
        </MenuPopover>,
    );
}

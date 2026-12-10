import { IInputs, IOutputs } from "./generated/ManifestTypes";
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
import { DatasetItem, ItemTreeNode, buildItemTree, readDatasetItems } from "../../../core/dataset";
import { iconElement } from "../../../core/icons";
import { InputEventChannel } from "../../../core/inputEvent";
import { OpenState, useOpenState } from "../../../core/openState";
import { InputEvents } from "./ManifestConstants";

type CheckedValues = Record<string, string[]>;

const DEFAULT_GROUP = "default";

const groupOf = (item: DatasetItem): string => item.value ?? DEFAULT_GROUP;
const isSelectable = (item: DatasetItem): boolean => item.itemType === "checkbox" || item.itemType === "radio";

/** Checked values live in the control instance so they can be exposed as outputs; a hook mirrors them into React. */
class CheckedState {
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

interface MenuViewProps {
    items: DatasetItem[];
    label: string;
    appearance: "secondary" | "primary" | "outline" | "subtle" | "transparent";
    size: "small" | "medium" | "large";
    openOnHover: boolean;
    persistOnItemClick: boolean;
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

function MenuView(props: MenuViewProps): React.ReactElement {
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
                React.createElement(MenuTrigger, { disableButtonEnhancement: true }, React.createElement(MenuItem, common, item.text)),
                React.createElement(MenuPopover, null, React.createElement(MenuList, null, renderList(subEntries))),
            );
        }
        // Checkbox/radio items raise OnChange only: a second OnSelect would overwrite EventName/EventValue.
        if (item.itemType === "checkbox" || item.itemType === "radio") {
            const selectable = { ...common, name: groupOf(item), value: item.key };
            return React.createElement(item.itemType === "checkbox" ? MenuItemCheckbox : MenuItemRadio, selectable, item.text);
        }
        return React.createElement(MenuItem, { ...common, onClick: () => props.onSelect(item) }, item.text);
    };

    // A header opens a MenuGroup that runs until the next header or divider.
    const renderList = (entries: Entry[]): React.ReactElement[] => {
        const nodes: React.ReactElement[] = [];
        for (let i = 0; i < entries.length; i++) {
            const { item } = entries[i];
            if (item.itemType === "divider") {
                nodes.push(React.createElement(MenuDivider, { key: item.key }));
            } else if (item.itemType === "header") {
                const members: Entry[] = [];
                while (i + 1 < entries.length && !["header", "divider"].includes(entries[i + 1].item.itemType)) {
                    members.push(entries[++i]);
                }
                nodes.push(
                    React.createElement(
                        MenuGroup,
                        { key: item.key },
                        React.createElement(MenuGroupHeader, null, item.text),
                        members.map(renderItem),
                    ),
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
            ...menuProps(rootEntries),
        },
        React.createElement(
            MenuTrigger,
            { disableButtonEnhancement: true },
            React.createElement(Button, { appearance: props.appearance, size: props.size, disabled: props.disabled }, props.label),
        ),
        React.createElement(MenuPopover, null, React.createElement(MenuList, null, renderList(rootEntries))),
    );
}

export class Menu implements ComponentFramework.ReactControl<IInputs, IOutputs> {
    private notifyOutputChanged: () => void;
    private context: ComponentFramework.Context<IInputs>;
    private readonly openState = new OpenState(false);
    private readonly checkedState = new CheckedState();
    private selectedKey = "";
    private eventName = "";
    private eventKey = "";
    private eventValue = "";
    private readonly channel = new InputEventChannel({
        [InputEvents.Open]: () => this.command(true),
        [InputEvents.Close]: () => this.command(false),
        [InputEvents.Toggle]: () => this.command(!this.openState.open),
    });

    constructor() {
        // Empty
    }

    public init(
        context: ComponentFramework.Context<IInputs>,
        notifyOutputChanged: () => void,
    ): void {
        this.notifyOutputChanged = notifyOutputChanged;
        this.context = context;
    }

    private command(open: boolean): void {
        if (this.openState.set(open)) this.notifyOutputChanged();
    }

    private raise(name: string, key: string, value: string, event: () => void): void {
        this.eventName = name;
        this.eventKey = key;
        this.eventValue = value;
        this.notifyOutputChanged();
        event();
    }

    private handleOpenChange = (open: boolean): void => {
        if (!this.openState.set(open)) return;
        this.raise("OpenChange", "", String(open), () => this.context.events.OnOpenChange());
    };

    private handleSelect = (item: DatasetItem): void => {
        this.selectedKey = item.key;
        this.raise("Select", item.key, item.text, () => this.context.events.OnSelect());
    };

    private handleCheckedChange = (name: string, checkedItems: string[]): void => {
        const before = this.checkedState.values[name] ?? [];
        const changed = checkedItems.find((k) => !before.includes(k)) ?? before.find((k) => !checkedItems.includes(k)) ?? "";
        this.checkedState.set(name, checkedItems);
        this.raise("Change", changed, String(checkedItems.includes(changed)), () => this.context.events.OnChange());
    };

    public updateView(context: ComponentFramework.Context<IInputs>): React.ReactElement {
        this.context = context;
        const items = readDatasetItems(context.parameters.Items);
        this.checkedState.reseed(items);
        this.channel.process(context.parameters.InputEvent.raw);
        const p = context.parameters;
        return React.createElement(MenuView, {
            items,
            label: p.Label.raw ?? "",
            appearance: p.Appearance.raw ?? "secondary",
            size: p.Size.raw ?? "medium",
            openOnHover: p.OpenOnHover.raw === true,
            persistOnItemClick: p.PersistOnItemClick.raw === true,
            disabled: context.mode.isControlDisabled,
            openState: this.openState,
            checkedState: this.checkedState,
            onOpenChange: this.handleOpenChange,
            onSelect: this.handleSelect,
            onCheckedChange: this.handleCheckedChange,
        });
    }

    public getOutputs(): IOutputs {
        return {
            IsOpen: this.openState.open,
            SelectedKey: this.selectedKey,
            CheckedKeys: this.checkedState.keys.join(","),
            EventName: this.eventName,
            EventKey: this.eventKey,
            EventValue: this.eventValue,
        };
    }

    public destroy(): void {
        // Add code to cleanup control if necessary
    }
}

import { IInputs, IOutputs } from "./generated/ManifestTypes";
import * as React from "react";
import {
    FluentProvider,
    Hamburger,
    NavCategory,
    NavCategoryItem,
    NavDivider,
    NavDrawer,
    NavDrawerBody,
    NavDrawerHeader,
    NavItem,
    NavSectionHeader,
    NavSubItem,
    NavSubItemGroup,
    webLightTheme,
} from "@fluentui/react-components";
import { DatasetItem, ItemTreeNode, buildItemTree, readDatasetItems } from "../../../core/dataset";
import { iconElement } from "../../../core/icons";
import { InputEventChannel } from "../../../core/inputEvent";
import { OpenState, useOpenState } from "../../../core/openState";
import { Store, useStore } from "../../../core/store";
import { InputEvents } from "./ManifestConstants";

interface NavViewProps {
    items: DatasetItem[];
    density: "small" | "medium";
    multiple: boolean;
    hamburgerLabel: string;
    disabled: boolean;
    openState: OpenState;
    selected: Store<string>;
    onToggle: () => void;
    onSelect: (item: DatasetItem) => void;
}

// Nav supports two levels only: everything below a category is shown as its sub-items.
function flatten(nodes: ItemTreeNode[]): DatasetItem[] {
    return nodes.flatMap((n) => [n.item, ...flatten(n.children)]);
}

function NavView(props: NavViewProps): React.ReactElement {
    const open = useOpenState(props.openState);
    const selectedKey = useStore(props.selected);
    const [openCategories, setOpenCategories] = React.useState<string[]>([]);

    const roots = React.useMemo(() => buildItemTree(props.items), [props.items]);
    const parentOf = React.useMemo(() => {
        const map = new Map<string, string>();
        roots.forEach((r) => {
            if (r.item.itemType !== "header" && r.item.itemType !== "divider") flatten(r.children).forEach((c) => map.set(c.key, r.item.key));
        });
        return map;
    }, [roots]);
    const selectedCategory = parentOf.get(selectedKey) ?? "";

    // A selected sub-item (set by the user or from Power Fx) keeps its category expanded.
    React.useEffect(() => {
        if (selectedCategory) setOpenCategories((cur) => (cur.includes(selectedCategory) ? cur : [...cur, selectedCategory]));
    }, [selectedCategory]);

    const byKey = new Map(props.items.map((i) => [i.key, i]));

    const renderNode = (node: ItemTreeNode): React.ReactElement => {
        const { item } = node;
        if (item.itemType === "header") return React.createElement(NavSectionHeader, { key: item.key }, item.text);
        if (item.itemType === "divider") return React.createElement(NavDivider, { key: item.key });
        const icon = iconElement(item.iconName);
        const disabled = item.disabled || props.disabled;
        if (item.itemType === "category" || node.children.length) {
            return React.createElement(
                NavCategory,
                { key: item.key, value: item.key },
                React.createElement(NavCategoryItem, { icon, disabled }, item.text),
                React.createElement(
                    NavSubItemGroup,
                    null,
                    flatten(node.children).map((sub) =>
                        React.createElement(
                            NavSubItem,
                            { key: sub.key, value: sub.key, disabled: sub.disabled || props.disabled },
                            sub.text,
                        ),
                    ),
                ),
            );
        }
        return React.createElement(NavItem, { key: item.key, value: item.key, icon, disabled }, item.text);
    };

    const hamburger = (): React.ReactElement =>
        React.createElement(Hamburger, { onClick: props.onToggle, "aria-label": props.hamburgerLabel, "aria-expanded": open });

    return React.createElement(
        FluentProvider,
        { theme: webLightTheme, style: { height: "100%", display: "flex" } },
        React.createElement(
            NavDrawer,
            {
                type: "inline",
                open,
                density: props.density,
                multiple: props.multiple,
                selectedValue: selectedKey,
                selectedCategoryValue: selectedCategory,
                openCategories,
                onNavItemSelect: (_e, data) => {
                    const item = byKey.get(data.value);
                    if (item) props.onSelect(item);
                },
                onNavCategoryItemToggle: (_e, data) => {
                    const category = data.categoryValue;
                    if (category === undefined) return;
                    setOpenCategories((cur) => {
                        if (cur.includes(category)) return cur.filter((c) => c !== category);
                        return props.multiple ? [...cur, category] : [category];
                    });
                },
            },
            React.createElement(NavDrawerHeader, null, hamburger()),
            React.createElement(NavDrawerBody, null, roots.map(renderNode)),
        ),
        // A closed inline drawer has zero width and unmounts its content, so the hamburger is rendered
        // outside it (mirroring the NavDrawerHeader inset) to keep the way back open visible.
        !open && React.createElement("div", { style: { padding: "5px 0 0 14px" } }, hamburger()),
    );
}

export class Nav implements ComponentFramework.ReactControl<IInputs, IOutputs> {
    private notifyOutputChanged: () => void;
    private context: ComponentFramework.Context<IInputs>;
    private openState = new OpenState(true);
    private readonly selected = new Store<string>("");
    private lastSelectedInput: string | null | undefined;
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
        this.openState = new OpenState(context.parameters.DefaultOpen.raw !== false);
    }

    private command(open: boolean): void {
        if (this.openState.set(open)) this.notifyOutputChanged();
    }

    private handleToggle = (): void => {
        this.openState.set(!this.openState.open);
        this.eventName = "OpenChange";
        this.eventKey = "";
        this.eventValue = String(this.openState.open);
        this.notifyOutputChanged();
        this.context.events.OnOpenChange();
    };

    private handleSelect = (item: DatasetItem): void => {
        this.selected.set(item.key);
        this.eventName = "Select";
        this.eventKey = item.key;
        this.eventValue = item.text;
        this.notifyOutputChanged();
        this.context.events.OnSelect();
    };

    public updateView(context: ComponentFramework.Context<IInputs>): React.ReactElement {
        this.context = context;
        const p = context.parameters;
        // The bound SelectedKey is applied only when it changes, so a user selection is not undone by an unchanged binding.
        if (p.SelectedKey.raw !== this.lastSelectedInput) {
            this.lastSelectedInput = p.SelectedKey.raw;
            if (p.SelectedKey.raw !== null && p.SelectedKey.raw !== undefined) this.selected.set(p.SelectedKey.raw);
        }
        this.channel.process(p.InputEvent.raw);
        return React.createElement(NavView, {
            items: readDatasetItems(p.Items),
            density: p.Density.raw === "small" ? "small" : "medium",
            multiple: p.Multiple.raw !== false,
            hamburgerLabel: p.HamburgerLabel.raw ?? "Navigation",
            disabled: context.mode.isControlDisabled,
            openState: this.openState,
            selected: this.selected,
            onToggle: this.handleToggle,
            onSelect: this.handleSelect,
        });
    }

    public getOutputs(): IOutputs {
        return {
            SelectedKey: this.selected.get(),
            IsOpen: this.openState.open,
            EventName: this.eventName,
            EventKey: this.eventKey,
            EventValue: this.eventValue,
        };
    }

    public destroy(): void {
        // Add code to cleanup control if necessary
    }
}

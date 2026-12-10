import { IInputs, IOutputs } from "./generated/ManifestTypes";
import * as React from "react";
import { FlatTree, FlatTreeItem, FlatTreeItemProps, TreeItemLayout, tokens, useHeadlessFlatTree_unstable } from "@fluentui/react-components";
import { DatasetItem, ItemTreeNode, buildItemTree, readDatasetItems } from "../../../core/dataset";
import { iconElement } from "../../../core/icons";
import { InputEventChannel } from "../../../core/inputEvent";
import { Store, useStore } from "../../../core/store";
import { InputEvents } from "./ManifestConstants";

interface TreeViewProps {
    items: DatasetItem[];
    size: "small" | "medium";
    appearance: "subtle" | "subtle-alpha" | "transparent";
    disabled: boolean;
    open: Store<ReadonlySet<string>>;
    selected: Store<string>;
    onOpenChange: (key: string, open: boolean, openItems: ReadonlySet<string>) => void;
    onSelect: (item: DatasetItem) => void;
}

// FlatTree expects every parent before its children; buildItemTree also turns orphans and cycles into roots.
function ordered(nodes: ItemTreeNode[], parent: string | undefined, out: { item: DatasetItem; parent?: string; branch: boolean }[]): void {
    nodes.forEach((n) => {
        out.push({ item: n.item, parent, branch: n.children.length > 0 });
        ordered(n.children, n.item.key, out);
    });
}

function TreeView(props: TreeViewProps): React.ReactElement {
    const openItems = useStore(props.open);
    const selectedKey = useStore(props.selected);
    const flat = React.useMemo(() => {
        const out: { item: DatasetItem; parent?: string; branch: boolean }[] = [];
        ordered(buildItemTree(props.items), undefined, out);
        return out;
    }, [props.items]);
    const headlessItems = React.useMemo(
        () => flat.map((f) => ({ value: f.item.key, parentValue: f.parent, itemType: f.branch ? ("branch" as const) : ("leaf" as const) })),
        [flat],
    );
    const tree = useHeadlessFlatTree_unstable(
        headlessItems,
        {
            openItems,
            onOpenChange: (_e, data) => props.onOpenChange(String(data.value), data.open, new Set(Array.from(data.openItems).map(String))),
        },
    );
    const byKey = new Map(flat.map((f) => [f.item.key, f.item]));

    return React.createElement(
        FlatTree,
        { ...tree.getTreeProps(), size: props.size, appearance: props.appearance, "aria-label": "Tree" },
        // items() is a lazy generator of the visible items, not an array.
        Array.from(tree.items()).map((node) => {
            const item = byKey.get(String(node.value))!;
            const disabled = item.disabled || props.disabled;
            const selected = String(node.value) === selectedKey;
            return React.createElement(
                FlatTreeItem,
                {
                    ...(node.getTreeItemProps() as FlatTreeItemProps),
                    key: item.key,
                    "aria-current": selected ? "true" : undefined,
                    "aria-disabled": disabled ? true : undefined,
                    onClick: () => {
                        if (!disabled) props.onSelect(item);
                    },
                },
                React.createElement(
                    TreeItemLayout,
                    {
                        iconBefore: iconElement(item.iconName),
                        style: {
                            backgroundColor: selected ? tokens.colorSubtleBackgroundSelected : undefined,
                            opacity: disabled ? 0.5 : undefined,
                        },
                    },
                    item.text,
                ),
            );
        }),
    );
}

export class Tree implements ComponentFramework.ReactControl<IInputs, IOutputs> {
    private notifyOutputChanged: () => void;
    private context: ComponentFramework.Context<IInputs>;
    private readonly open = new Store<ReadonlySet<string>>(new Set());
    private readonly selected = new Store<string>("");
    private items: DatasetItem[] = [];
    private expandedInitially = false;
    private lastSelectedInput: string | null | undefined;
    private eventName = "";
    private eventKey = "";
    private readonly channel = new InputEventChannel({
        [InputEvents.ExpandAll]: () => this.open.set(this.branchKeys()),
        [InputEvents.CollapseAll]: () => this.open.set(new Set()),
        [InputEvents.Expand]: (key) => this.open.set(new Set(this.open.get()).add(key)),
        [InputEvents.Collapse]: (key) => {
            const next = new Set(this.open.get());
            next.delete(key);
            this.open.set(next);
        },
        [InputEvents.Select]: (key) => this.selected.set(key),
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

    private branchKeys(): Set<string> {
        const out: { item: DatasetItem; parent?: string; branch: boolean }[] = [];
        ordered(buildItemTree(this.items), undefined, out);
        return new Set(out.filter((o) => o.branch).map((o) => o.item.key));
    }

    private handleOpenChange = (key: string, open: boolean, openItems: ReadonlySet<string>): void => {
        this.open.set(openItems);
        this.eventName = open ? "Expand" : "Collapse";
        this.eventKey = key;
        this.notifyOutputChanged();
        this.context.events.OnOpenChange();
    };

    private handleSelect = (item: DatasetItem): void => {
        this.selected.set(item.key);
        this.eventName = "Select";
        this.eventKey = item.key;
        this.notifyOutputChanged();
        this.context.events.OnSelect();
    };

    public updateView(context: ComponentFramework.Context<IInputs>): React.ReactElement {
        this.context = context;
        const p = context.parameters;
        this.items = readDatasetItems(p.Items);
        if (!this.expandedInitially && this.items.length > 0) {
            this.expandedInitially = true;
            if (p.DefaultExpandAll.raw === true) this.open.set(this.branchKeys());
        }
        // The bound SelectedKey is applied only when it changes, so a user selection is not undone by an unchanged binding.
        if (p.SelectedKey.raw !== this.lastSelectedInput) {
            this.lastSelectedInput = p.SelectedKey.raw;
            if (p.SelectedKey.raw !== null && p.SelectedKey.raw !== undefined) this.selected.set(p.SelectedKey.raw);
        }
        if (this.channel.process(p.InputEvent.raw)) this.notifyOutputChanged();
        return React.createElement(TreeView, {
            items: this.items,
            size: p.Size.raw === "small" ? "small" : "medium",
            appearance: p.Appearance.raw === "subtle-alpha" || p.Appearance.raw === "transparent" ? p.Appearance.raw : "subtle",
            disabled: context.mode.isControlDisabled,
            open: this.open,
            selected: this.selected,
            onOpenChange: this.handleOpenChange,
            onSelect: this.handleSelect,
        });
    }

    public getOutputs(): IOutputs {
        return {
            SelectedKey: this.selected.get(),
            ExpandedKeys: Array.from(this.open.get()).join(","),
            EventName: this.eventName,
            EventKey: this.eventKey,
        };
    }

    public destroy(): void {
        // Add code to cleanup control if necessary
    }
}

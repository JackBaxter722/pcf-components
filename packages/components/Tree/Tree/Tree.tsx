import * as React from "react";
import { FlatTree, FlatTreeItem, FlatTreeItemProps, TreeItemLayout, tokens, useHeadlessFlatTree_unstable } from "@fluentui/react-components";
import { DatasetItem, ItemTreeNode, buildItemTree } from "../../../core/dataset";
import { iconElement } from "../../../core/icons";
import { Store, useStore } from "../../../core/store";

export interface TreeViewProps {
    items: DatasetItem[];
    size: "small" | "medium";
    appearance: "subtle" | "subtle-alpha" | "transparent";
    disabled: boolean;
    label: string;
    open: Store<ReadonlySet<string>>;
    selected: Store<string>;
    onOpenChange: (key: string, open: boolean, openItems: ReadonlySet<string>) => void;
    onSelect: (item: DatasetItem) => void;
}

// FlatTree expects every parent before its children; buildItemTree also turns orphans and cycles into roots.
export function ordered(nodes: ItemTreeNode[], parent: string | undefined, out: { item: DatasetItem; parent?: string; branch: boolean }[]): void {
    nodes.forEach((n) => {
        out.push({ item: n.item, parent, branch: n.children.length > 0 });
        ordered(n.children, n.item.key, out);
    });
}

export function TreeView(props: TreeViewProps): React.ReactElement {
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

    return (
        <FlatTree {...tree.getTreeProps()} size={props.size} appearance={props.appearance} aria-label={props.label}>
            {/* items() is a lazy generator of the visible items, not an array. */}
            {Array.from(tree.items()).map((node) => {
                const item = byKey.get(String(node.value))!;
                const disabled = item.disabled || props.disabled;
                const selected = String(node.value) === selectedKey;
                return (
                    <FlatTreeItem
                        {...(node.getTreeItemProps() as FlatTreeItemProps)}
                        key={item.key}
                        aria-current={selected ? "true" : undefined}
                        aria-disabled={disabled ? true : undefined}
                        onClick={() => {
                            if (!disabled) props.onSelect(item);
                        }}
                    >
                        <TreeItemLayout
                            iconBefore={iconElement(item.iconName)}
                            style={{
                                backgroundColor: selected ? tokens.colorSubtleBackgroundSelected : undefined,
                                opacity: disabled ? 0.5 : undefined,
                            }}
                        >
                            {item.text}
                        </TreeItemLayout>
                    </FlatTreeItem>
                );
            })}
        </FlatTree>
    );
}

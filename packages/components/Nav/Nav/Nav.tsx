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
import { DatasetItem, ItemTreeNode, buildItemTree } from "../../../core/dataset";
import { iconElement } from "../../../core/icons";
import { OpenState, useOpenState } from "../../../core/openState";
import { Store, useStore } from "../../../core/store";

export interface NavViewProps {
    items: DatasetItem[];
    density: "small" | "medium";
    multiple: boolean;
    hamburgerLabel: string;
    disabled: boolean;
    openState: OpenState;
    selected: Store<string>;
    expanded: Store<string[]>;
    onToggle: () => void;
    onSelect: (item: DatasetItem) => void;
    onCategoryToggle: (category: string) => void;
}

// Nav supports two levels only: everything below a category is shown as its sub-items.
function flatten(nodes: ItemTreeNode[]): DatasetItem[] {
    return nodes.flatMap((n) => [n.item, ...flatten(n.children)]);
}

export function NavView(props: NavViewProps): React.ReactElement {
    const open = useOpenState(props.openState);
    const selectedKey = useStore(props.selected);
    const openCategories = useStore(props.expanded);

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
    // Written straight into the shared store (not a raised event): matches how a bound
    // SelectedKey assignment itself never raises OnSelect either.
    React.useEffect(() => {
        const expanded = props.expanded;
        if (selectedCategory && !expanded.get().includes(selectedCategory)) expanded.set([...expanded.get(), selectedCategory]);
    }, [selectedCategory, props.expanded]);

    const byKey = new Map(props.items.map((i) => [i.key, i]));

    const renderNode = (node: ItemTreeNode): React.ReactElement => {
        const { item } = node;
        if (item.itemType === "header") return <NavSectionHeader key={item.key}>{item.text}</NavSectionHeader>;
        if (item.itemType === "divider") return <NavDivider key={item.key} />;
        const icon = iconElement(item.iconName);
        const disabled = item.disabled || props.disabled;
        if (item.itemType === "category" || node.children.length) {
            return (
                <NavCategory key={item.key} value={item.key}>
                    <NavCategoryItem icon={icon} disabled={disabled}>{item.text}</NavCategoryItem>
                    <NavSubItemGroup>
                        {flatten(node.children).map((sub) => (
                            <NavSubItem key={sub.key} value={sub.key} disabled={sub.disabled || props.disabled}>
                                {sub.text}
                            </NavSubItem>
                        ))}
                    </NavSubItemGroup>
                </NavCategory>
            );
        }
        return <NavItem key={item.key} value={item.key} icon={icon} disabled={disabled}>{item.text}</NavItem>;
    };

    const hamburger = (): React.ReactElement => (
        <Hamburger onClick={props.onToggle} aria-label={props.hamburgerLabel} aria-expanded={open} />
    );

    return (
        <FluentProvider theme={webLightTheme} style={{ height: "100%", display: "flex" }}>
            <NavDrawer
                type="inline"
                open={open}
                density={props.density}
                multiple={props.multiple}
                selectedValue={selectedKey}
                selectedCategoryValue={selectedCategory}
                openCategories={openCategories}
                onNavItemSelect={(_e, data) => {
                    const item = byKey.get(data.value);
                    if (item) props.onSelect(item);
                }}
                onNavCategoryItemToggle={(_e, data) => {
                    if (data.categoryValue !== undefined) props.onCategoryToggle(data.categoryValue);
                }}
            >
                <NavDrawerHeader>{hamburger()}</NavDrawerHeader>
                <NavDrawerBody>{roots.map(renderNode)}</NavDrawerBody>
            </NavDrawer>
            {/* A closed inline drawer has zero width and unmounts its content, so the hamburger is rendered
                outside it (mirroring the NavDrawerHeader inset) to keep the way back open visible. */}
            {!open && <div style={{ padding: "5px 0 0 14px" }}>{hamburger()}</div>}
        </FluentProvider>
    );
}

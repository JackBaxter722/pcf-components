import { IInputs, IOutputs } from "./generated/ManifestTypes";
import * as React from "react";
import { DatasetItem, buildItemTree, readDatasetItems } from "../../../core/dataset";
import { InputEventChannel } from "../../../core/inputEvent";
import { Store } from "../../../core/store";
import { InputEvents } from "./ManifestConstants";
import { ordered, TreeView } from "./Tree";

export class Tree implements ComponentFramework.ReactControl<IInputs, IOutputs> {
    private notifyOutputChanged: () => void;
    private context: ComponentFramework.Context<IInputs>;
    private readonly open = new Store<ReadonlySet<string>>(new Set());
    private readonly selected = new Store<string>("");
    private readonly checked = new Store<ReadonlySet<string>>(new Set());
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

    private handleCheckedChange = (key: string, checkedItems: ReadonlySet<string>): void => {
        this.checked.set(checkedItems);
        this.eventName = "Check";
        this.eventKey = key;
        this.notifyOutputChanged();
        this.context.events.OnCheckedChange();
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
            selectionType: p.SelectionType.raw === "single" || p.SelectionType.raw === "multiselect" ? p.SelectionType.raw : "none",
            disabled: context.mode.isControlDisabled,
            label: p.Label.raw ?? "Tree",
            open: this.open,
            selected: this.selected,
            checked: this.checked,
            onOpenChange: this.handleOpenChange,
            onSelect: this.handleSelect,
            onCheckedChange: this.handleCheckedChange,
        });
    }

    public getOutputs(): IOutputs {
        return {
            SelectedKey: this.selected.get(),
            ExpandedKeys: Array.from(this.open.get()).join(","),
            CheckedKeys: Array.from(this.checked.get()).join(","),
            EventName: this.eventName,
            EventKey: this.eventKey,
        };
    }

    public destroy(): void {
        // Add code to cleanup control if necessary
    }
}

import { IInputs, IOutputs } from "./generated/ManifestTypes";
import * as React from "react";
import { DatasetItem, readDatasetItems } from "../../../core/dataset";
import { Store } from "../../../core/store";
import { CheckedValues, groupOf, isChecked, ToolbarView } from "./Toolbar";

export class Toolbar implements ComponentFramework.ReactControl<IInputs, IOutputs> {
    private notifyOutputChanged: () => void;
    private context: ComponentFramework.Context<IInputs>;
    private readonly checked = new Store<CheckedValues>({});
    private signature: string | undefined;
    private eventName = "";
    private eventKey = "";
    private eventValue = "";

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

    /** Re-seeds from ItemChecked only when keys/types/groups/checked flags changed, so user changes survive re-renders. */
    private reseed(items: DatasetItem[]): void {
        const checkable = items.filter(isChecked);
        const signature = JSON.stringify(checkable.map((i) => [i.key, i.itemType, groupOf(i), i.checked]));
        if (signature === this.signature) return;
        this.signature = signature;
        const values: CheckedValues = {};
        checkable.forEach((item) => {
            if (!item.checked) return;
            const group = values[groupOf(item)] ?? [];
            if (item.itemType === "radio" && group.length) return;
            values[groupOf(item)] = [...group, item.key];
        });
        this.checked.set(values);
    }

    private raise(name: string, key: string, value: string, event: () => void): void {
        this.eventName = name;
        this.eventKey = key;
        this.eventValue = value;
        this.notifyOutputChanged();
        event();
    }

    private handleSelect = (item: DatasetItem): void => {
        this.raise("Select", item.key, item.text, () => this.context.events.OnSelect());
    };

    private handleCheckedChange = (name: string, checkedItems: string[]): void => {
        const before = this.checked.get()[name] ?? [];
        const changed = checkedItems.find((k) => !before.includes(k)) ?? before.find((k) => !checkedItems.includes(k)) ?? "";
        this.checked.set({ ...this.checked.get(), [name]: checkedItems });
        this.raise("Change", changed, String(checkedItems.includes(changed)), () => this.context.events.OnChange());
    };

    public updateView(context: ComponentFramework.Context<IInputs>): React.ReactElement {
        this.context = context;
        const p = context.parameters;
        const items = readDatasetItems(p.Items);
        this.reseed(items);
        return React.createElement(ToolbarView, {
            items,
            ariaLabel: p.AriaLabel.raw ?? undefined,
            size: p.Size.raw === "small" || p.Size.raw === "large" ? p.Size.raw : "medium",
            vertical: p.Vertical.raw === true,
            appearance: p.Appearance.raw === "transparent" || p.Appearance.raw === "primary" ? p.Appearance.raw : "subtle",
            disabled: context.mode.isControlDisabled,
            checked: this.checked,
            onSelect: this.handleSelect,
            onCheckedChange: this.handleCheckedChange,
        });
    }

    public getOutputs(): IOutputs {
        return {
            CheckedKeys: Object.values(this.checked.get()).flat().join(","),
            EventName: this.eventName,
            EventKey: this.eventKey,
            EventValue: this.eventValue,
        };
    }

    public destroy(): void {
        // Add code to cleanup control if necessary
    }
}

import { IInputs, IOutputs } from "./generated/ManifestTypes";
import * as React from "react";
import { DatasetItem, readDatasetItems } from "../../../core/dataset";
import { InputEventChannel } from "../../../core/inputEvent";
import { OpenState } from "../../../core/openState";
import { Store } from "../../../core/store";
import { InputEvents } from "./ManifestConstants";
import { NavView } from "./Nav";

export class Nav implements ComponentFramework.ReactControl<IInputs, IOutputs> {
    private notifyOutputChanged: () => void;
    private context: ComponentFramework.Context<IInputs>;
    private openState = new OpenState(true);
    private readonly selected = new Store<string>("");
    private readonly expanded = new Store<string[]>([]);
    private lastSelectedInput: string | null | undefined;
    private eventName = "";
    private eventKey = "";
    private eventValue = "";
    private readonly channel = new InputEventChannel({
        [InputEvents.Open]: () => this.command(true),
        [InputEvents.Close]: () => this.command(false),
        [InputEvents.Toggle]: () => this.command(!this.openState.open),
        [InputEvents.SetExpanded]: (arg) => {
            const keys = arg.split(",").map((k) => k.trim()).filter(Boolean);
            this.expanded.set(this.multiple() ? keys : keys.slice(-1));
            this.notifyOutputChanged();
        },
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

    private multiple(): boolean {
        return this.context.parameters.Multiple.raw !== false;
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

    private handleCategoryToggle = (category: string): void => {
        const cur = this.expanded.get();
        const isOpen = cur.includes(category);
        this.expanded.set(isOpen ? cur.filter((c) => c !== category) : this.multiple() ? [...cur, category] : [category]);
        this.eventName = "CategoryToggle";
        this.eventKey = category;
        this.eventValue = String(!isOpen);
        this.notifyOutputChanged();
        this.context.events.OnCategoryToggle();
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
            expanded: this.expanded,
            onToggle: this.handleToggle,
            onSelect: this.handleSelect,
            onCategoryToggle: this.handleCategoryToggle,
        });
    }

    public getOutputs(): IOutputs {
        return {
            SelectedKey: this.selected.get(),
            IsOpen: this.openState.open,
            ExpandedKeys: this.expanded.get().join(","),
            EventName: this.eventName,
            EventKey: this.eventKey,
            EventValue: this.eventValue,
        };
    }

    public destroy(): void {
        // Add code to cleanup control if necessary
    }
}

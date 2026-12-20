import { IInputs, IOutputs } from "./generated/ManifestTypes";
import * as React from "react";
import { DatasetItem, readDatasetItems } from "../../../core/dataset";
import { InputEventChannel } from "../../../core/inputEvent";
import { OpenState } from "../../../core/openState";
import { InputEvents } from "./ManifestConstants";
import { Align, CheckedState, MenuView, Position } from "./Menu";

function toAlign(position: Position, align: string | null): Align {
    const vertical = position === "before" || position === "after";
    if (align === "end") return vertical ? "bottom" : "end";
    if (align === "center") return "center";
    return vertical ? "top" : "start";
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
        const position = (p.Position.raw as Position | null) ?? "below";
        return React.createElement(MenuView, {
            items,
            label: p.Label.raw ?? "",
            appearance: p.Appearance.raw ?? "secondary",
            size: p.Size.raw ?? "medium",
            openOnHover: p.OpenOnHover.raw === true,
            persistOnItemClick: p.PersistOnItemClick.raw === true,
            position,
            align: toAlign(position, p.Align.raw),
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

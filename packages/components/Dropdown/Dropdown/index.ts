import { IInputs, IOutputs } from "./generated/ManifestTypes";
import * as React from "react";
import { DatasetItem, readDatasetItems } from "../../../core/dataset";
import { fieldProps } from "../../../core/field";
import { InputEventChannel } from "../../../core/inputEvent";
import { Store } from "../../../core/store";
import { SizeTracker, withSizeReporting } from "../../../core/size";
import { joinKeys, normaliseSelection, parseKeys, textsForKeys } from "../../../core/options";
import { InputEvents } from "./ManifestConstants";
import { DropdownState, DropdownView } from "./Dropdown";

export class Dropdown implements ComponentFramework.ReactControl<IInputs, IOutputs> {
    private notifyOutputChanged: () => void;
    private readonly size = new SizeTracker(() => this.notifyOutputChanged());
    private context: ComponentFramework.Context<IInputs>;
    private readonly store = new Store<DropdownState>({ selected: [], open: false });
    private items: DatasetItem[] = [];
    private lastDefaultKeys: string | null | undefined;
    private eventName = "";
    private eventKey = "";
    private eventValue = "";
    private readonly channel = new InputEventChannel({
        [InputEvents.Open]: () => this.setOpen(true),
        [InputEvents.Close]: () => this.setOpen(false),
        [InputEvents.Clear]: () => this.commitSelection([], "", "Clear"),
        [InputEvents.SetSelection]: (arg) => this.commitSelection(parseKeys(arg), "", "Select"),
    });

    constructor() {
        // Empty
    }

    public init(
        context: ComponentFramework.Context<IInputs>,
        notifyOutputChanged: () => void,
    ): void {
        this.notifyOutputChanged = notifyOutputChanged;
        this.size.attach(context);
        this.context = context;
    }

    private get multiselect(): boolean {
        return this.context.parameters.Multiselect.raw === true;
    }

    private commitSelection(keys: string[], key: string, name: string): void {
        const selected = normaliseSelection(keys, this.multiselect);
        const previous = this.store.get().selected;
        if (joinKeys(previous) === joinKeys(selected)) return;
        this.store.set({ ...this.store.get(), selected });
        this.eventName = name;
        this.eventKey = key;
        this.eventValue = textsForKeys(selected, this.items).join(", ");
        this.notifyOutputChanged();
        this.context.events.OnChange();
    }

    private setOpen(open: boolean): void {
        if (this.store.get().open === open) return;
        this.store.set({ ...this.store.get(), open });
        this.eventName = "OpenChange";
        this.eventKey = "";
        this.eventValue = String(open);
        this.notifyOutputChanged();
        this.context.events.OnOpenChange();
    }

    public updateView(context: ComponentFramework.Context<IInputs>): React.ReactElement {
        this.context = context;
        this.items = readDatasetItems(context.parameters.Options);

        const defaults = context.parameters.DefaultSelectedKeys.raw;
        if (defaults !== null && defaults !== this.lastDefaultKeys) {
            this.lastDefaultKeys = defaults;
            const selected = normaliseSelection(parseKeys(defaults), this.multiselect);
            if (joinKeys(selected) !== joinKeys(this.store.get().selected)) {
                this.store.set({ ...this.store.get(), selected });
                this.notifyOutputChanged();
            }
        }
        this.channel.process(context.parameters.InputEvent.raw);

        const p = context.parameters;
        const field = fieldProps(p);
        return withSizeReporting(this.size, React.createElement(DropdownView, {
            store: this.store,
            items: this.items,
            label: field.label,
            hint: field.hint,
            required: field.required,
            validationState: field.validationState,
            validationMessage: field.validationMessage,
            orientation: field.orientation,
            appearance: p.Appearance.raw ?? "outline",
            size: p.Size.raw ?? "medium",
            multiselect: p.Multiselect.raw === true,
            clearable: p.Clearable.raw === true,
            inlinePopup: p.InlinePopup.raw === true,
            placeholder: p.Placeholder.raw ?? undefined,
            positioning: p.Positioning.raw ?? "below",
            disabled: context.mode.isControlDisabled,
            onSelect: (keys, key, name) => this.commitSelection(keys, key, name),
            onOpen: (open) => this.setOpen(open),
        }));
    }

    public getOutputs(): IOutputs {
        const { selected, open } = this.store.get();
        const keys = normaliseSelection(selected, this.multiselect);
        return {
            ...this.size.outputs(),
            SelectedKey: keys[0] ?? "",
            SelectedKeys: joinKeys(keys),
            SelectedText: textsForKeys(keys, this.items).join(", "),
            IsOpen: open,
            EventName: this.eventName,
            EventKey: this.eventKey,
            EventValue: this.eventValue,
        };
    }

    public destroy(): void {
        // Add code to cleanup control if necessary
    }
}

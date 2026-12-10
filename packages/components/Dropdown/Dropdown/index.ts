import { IInputs, IOutputs } from "./generated/ManifestTypes";
import * as React from "react";
import { Dropdown as FluentDropdown, Field, DropdownProps } from "@fluentui/react-components";
import { DatasetItem, readDatasetItems } from "../../../core/dataset";
import { fieldProps } from "../../../core/field";
import { InputEventChannel } from "../../../core/inputEvent";
import { Store, useStore } from "../../../core/store";
import { SizeTracker, withSizeReporting } from "../../../core/size";
import { joinKeys, normaliseSelection, parseKeys, renderOptions, textsForKeys } from "../../../core/options";
import { InputEvents } from "./ManifestConstants";

interface DropdownState {
    selected: string[];
    open: boolean;
}

interface ViewProps {
    store: Store<DropdownState>;
    inputs: IInputs;
    items: DatasetItem[];
    disabled: boolean;
    onSelect: (keys: string[], key: string, name: string) => void;
    onOpen: (open: boolean) => void;
}

const View = (props: ViewProps): React.ReactElement => {
    const state = useStore(props.store);
    const p = props.inputs;
    const field = fieldProps(p);
    const multiselect = p.Multiselect.raw === true;
    const selected = normaliseSelection(state.selected, multiselect);

    return React.createElement(
        Field,
        {
            label: field.label,
            hint: field.hint,
            required: field.required,
            validationState: field.validationState,
            validationMessage: field.validationMessage,
            orientation: field.orientation,
        },
        React.createElement<DropdownProps>(
            FluentDropdown,
            {
                appearance: p.Appearance.raw ?? "outline",
                size: p.Size.raw ?? "medium",
                multiselect,
                clearable: p.Clearable.raw === true,
                inlinePopup: p.InlinePopup.raw === true,
                placeholder: p.Placeholder.raw ?? undefined,
                positioning: p.Positioning.raw ?? "below",
                disabled: props.disabled,
                selectedOptions: selected,
                // Options are only mounted while the list is open, so Fluent cannot derive the trigger text itself.
                value: textsForKeys(selected, props.items).join(", "),
                open: state.open,
                onOptionSelect: (_ev, data) => {
                    const cleared = data.optionValue === undefined;
                    props.onSelect(data.selectedOptions, data.optionValue ?? "", cleared ? "Clear" : "Select");
                },
                onOpenChange: (_ev, data) => props.onOpen(data.open),
            },
            renderOptions(props.items),
        ),
    );
};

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

        return withSizeReporting(this.size, React.createElement(View, {
            store: this.store,
            inputs: context.parameters,
            items: this.items,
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

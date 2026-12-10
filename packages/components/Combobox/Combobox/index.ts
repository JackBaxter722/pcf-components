import { IInputs, IOutputs } from "./generated/ManifestTypes";
import * as React from "react";
import { Combobox as FluentCombobox, ComboboxProps, Field } from "@fluentui/react-components";
import { DatasetItem, readDatasetItems } from "../../../core/dataset";
import { fieldProps } from "../../../core/field";
import { InputEventChannel } from "../../../core/inputEvent";
import { Store, useStore } from "../../../core/store";
import { SizeTracker, withSizeReporting } from "../../../core/size";
import { joinKeys, normaliseSelection, parseKeys, renderOptions, textsForKeys } from "../../../core/options";
import { InputEvents } from "./ManifestConstants";

interface ComboboxState {
    selected: string[];
    open: boolean;
    // Text typed by the user (or set through Value); undefined means "show the selection text".
    typed: string | undefined;
}

type EventKind = "OnSelect" | "OnChange";

interface ViewProps {
    store: Store<ComboboxState>;
    inputs: IInputs;
    items: DatasetItem[];
    disabled: boolean;
    displayText: (state: ComboboxState) => string;
    onType: (ev: React.ChangeEvent<HTMLInputElement>) => void;
    onSelect: (keys: string[], key: string, cleared: boolean, ev: Event) => void;
    onOpen: (open: boolean) => void;
    onBlur: () => void;
}

function matchesQuery(item: DatasetItem, query: string): boolean {
    const q = query.trim().toLowerCase();
    return item.text.toLowerCase().includes(q) || (item.secondaryText ?? "").toLowerCase().includes(q);
}

const View = (props: ViewProps): React.ReactElement => {
    const state = useStore(props.store);
    const p = props.inputs;
    const field = fieldProps(p);
    const multiselect = p.Multiselect.raw === true;
    const query = state.typed?.trim() ?? "";
    const visible = query === "" ? props.items : props.items.filter((i) => i.itemType !== "header" && i.itemType !== "divider" && matchesQuery(i, query));
    const options =
        visible.length > 0
            ? renderOptions(visible)
            : [React.createElement("div", { key: "no-results", role: "presentation", style: { padding: "6px 12px" } }, "No results")];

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
        React.createElement<ComboboxProps>(
            FluentCombobox,
            {
                appearance: p.Appearance.raw ?? "outline",
                size: p.Size.raw ?? "medium",
                multiselect,
                freeform: p.Freeform.raw === true,
                clearable: p.Clearable.raw === true,
                inlinePopup: p.InlinePopup.raw === true,
                placeholder: p.Placeholder.raw ?? undefined,
                positioning: p.Positioning.raw ?? "below",
                disabled: props.disabled,
                selectedOptions: normaliseSelection(state.selected, multiselect),
                value: props.displayText(state),
                open: state.open,
                onChange: props.onType,
                onBlur: props.onBlur,
                onOptionSelect: (ev, data) => props.onSelect(data.selectedOptions, data.optionValue ?? "", data.optionValue === undefined, ev.nativeEvent),
                onOpenChange: (_ev, data) => props.onOpen(data.open),
            },
            options,
        ),
    );
};

export class Combobox implements ComponentFramework.ReactControl<IInputs, IOutputs> {
    private notifyOutputChanged: () => void;
    private readonly size = new SizeTracker(() => this.notifyOutputChanged());
    private context: ComponentFramework.Context<IInputs>;
    private readonly store = new Store<ComboboxState>({ selected: [], open: false, typed: undefined });
    private items: DatasetItem[] = [];
    private lastDefaultKeys: string | null | undefined;
    private lastValueInput: string | null | undefined;
    private lastEmittedValue: string | undefined;
    private typingEvent: Event | undefined;
    private eventName = "";
    private eventKey = "";
    private eventValue = "";
    private readonly channel = new InputEventChannel({
        [InputEvents.Open]: () => this.setOpen(true),
        [InputEvents.Close]: () => this.setOpen(false),
        [InputEvents.Clear]: () => this.setSelection([], "", "Clear"),
        [InputEvents.SetSelection]: (arg) => this.setSelection(parseKeys(arg), "", "Select"),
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

    private displayText = (state: ComboboxState): string => {
        if (state.typed !== undefined) return state.typed;
        const texts = textsForKeys(normaliseSelection(state.selected, this.multiselect), this.items);
        return texts.join(", ");
    };

    private emit(name: string, key: string, events: EventKind[]): void {
        this.eventName = name;
        this.eventKey = key;
        this.eventValue = this.displayText(this.store.get());
        this.notifyOutputChanged();
        events.forEach((e) => this.context.events[e]());
    }

    private setSelection(keys: string[], key: string, name: "Select" | "Clear"): void {
        const state = this.store.get();
        const selected = normaliseSelection(keys, this.multiselect);
        if (joinKeys(state.selected) === joinKeys(selected) && state.typed === undefined) return;
        this.store.set({ ...state, selected, typed: undefined });
        this.emit(name, key, ["OnSelect", "OnChange"]);
    }

    private type = (ev: React.ChangeEvent<HTMLInputElement>): void => {
        const state = this.store.get();
        const text = ev.target.value;
        const lower = text.trim().toLowerCase();
        // Mirrors Fluent: single-select drops the selection once the text no longer prefixes any option.
        const dropsSelection =
            !this.multiselect &&
            state.selected.length === 1 &&
            (text.length < 1 || !this.items.some((i) => i.itemType !== "header" && i.itemType !== "divider" && i.text.toLowerCase().startsWith(lower)));
        this.typingEvent = ev.nativeEvent;
        this.store.set({ ...state, typed: text, selected: dropsSelection ? [] : state.selected });
        this.emit("Change", "", dropsSelection ? ["OnSelect", "OnChange"] : ["OnChange"]);
    };

    private select = (keys: string[], key: string, cleared: boolean, ev: Event): void => {
        const state = this.store.get();
        const selected = normaliseSelection(keys, this.multiselect);
        // The selection clear Fluent raises while typing was already applied in type().
        if (ev === this.typingEvent && joinKeys(state.selected) === joinKeys(selected)) return;
        this.store.set({ ...state, selected, typed: undefined });
        this.emit(cleared ? "Clear" : "Select", key, ["OnSelect", "OnChange"]);
    };

    private blur = (): void => {
        const state = this.store.get();
        if (this.context.parameters.Freeform.raw === true || state.open || state.typed === undefined) return;
        const typed = state.typed.trim().toLowerCase();
        const match = this.items.find((i) => i.itemType !== "header" && i.itemType !== "divider" && !i.disabled && i.text.toLowerCase() === typed);
        if (match && typed !== "") {
            this.select(this.multiselect ? [...state.selected.filter((k) => k !== match.key), match.key] : [match.key], match.key, false, new Event("blur"));
            return;
        }
        this.store.set({ ...state, typed: undefined });
        this.emit("Change", "", ["OnChange"]);
    };

    private setOpen(open: boolean): void {
        const state = this.store.get();
        if (state.open === open) return;
        this.store.set({ ...state, open });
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
            const state = this.store.get();
            if (joinKeys(selected) !== joinKeys(state.selected)) {
                this.store.set({ ...state, selected, typed: undefined });
                this.notifyOutputChanged();
            }
        }

        // A Value written by Power Fx (not just our own output echoed back) replaces the text.
        const valueInput = context.parameters.Value.raw;
        if (valueInput !== this.lastValueInput) {
            this.lastValueInput = valueInput;
            const state = this.store.get();
            if (valueInput !== null && valueInput !== this.lastEmittedValue && valueInput !== this.displayText(state)) {
                this.store.set({ ...state, typed: valueInput });
                this.notifyOutputChanged();
            }
        }
        this.channel.process(context.parameters.InputEvent.raw);

        return withSizeReporting(this.size, React.createElement(View, {
            store: this.store,
            inputs: context.parameters,
            items: this.items,
            disabled: context.mode.isControlDisabled,
            displayText: this.displayText,
            onType: this.type,
            onSelect: this.select,
            onOpen: (open) => this.setOpen(open),
            onBlur: this.blur,
        }));
    }

    public getOutputs(): IOutputs {
        const state = this.store.get();
        const keys = normaliseSelection(state.selected, this.multiselect);
        this.lastEmittedValue = this.displayText(state);
        return {
            ...this.size.outputs(),
            Value: this.lastEmittedValue,
            SelectedKey: keys[0] ?? "",
            SelectedKeys: joinKeys(keys),
            SelectedText: textsForKeys(keys, this.items).join(", "),
            IsOpen: state.open,
            EventName: this.eventName,
            EventKey: this.eventKey,
            EventValue: this.eventValue,
        };
    }

    public destroy(): void {
        // Add code to cleanup control if necessary
    }
}

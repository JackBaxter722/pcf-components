import { IInputs, IOutputs } from "./generated/ManifestTypes";
import * as React from "react";
import {
    Avatar,
    Field,
    FluentProvider,
    Tag,
    TagPicker,
    TagPickerControl,
    TagPickerGroup,
    TagPickerInput,
    TagPickerList,
    TagPickerOption,
    webLightTheme,
} from "@fluentui/react-components";
import { DatasetItem, readDatasetItems } from "../../../core/dataset";
import { fieldProps } from "../../../core/field";
import { InputEventChannel } from "../../../core/inputEvent";
import { Store, useStore } from "../../../core/store";
import { SizeTracker, withSizeReporting } from "../../../core/size";
import { InputEvents } from "./ManifestConstants";

interface PickerState {
    selected: string[];
    open: boolean;
    query: string;
}

interface ViewProps {
    store: Store<PickerState>;
    inputs: IInputs;
    people: DatasetItem[];
    images: Map<string, string>;
    disabled: boolean;
    onSelect: (value: string, selectedOptions: string[]) => void;
    onOpen: (open: boolean) => void;
    onQuery: (query: string) => void;
}

function parseKeys(raw: string | null | undefined): string[] {
    const keys = (raw ?? "")
        .split(",")
        .map((k) => k.trim())
        .filter((k) => k !== "");
    return keys.filter((k, i) => keys.indexOf(k) === i);
}

function readImages(dataset: ComponentFramework.PropertyTypes.DataSet | undefined): Map<string, string> {
    const images = new Map<string, string>();
    if (!dataset || dataset.loading) return images;
    dataset.sortedRecordIds.forEach((id) => {
        const record = dataset.records[id];
        const url = record.getValue("ItemImageUrl");
        if (typeof url === "string" && url !== "") {
            const key = record.getValue("ItemKey");
            images.set(typeof key === "string" && key !== "" ? key : id, url);
        }
    });
    return images;
}

function avatar(person: { text: string; key: string }, images: Map<string, string>): React.ReactElement {
    const src = images.get(person.key);
    return React.createElement(Avatar, {
        shape: "circular",
        "aria-hidden": true,
        name: person.text,
        color: "colorful",
        image: src ? { src } : undefined,
    });
}

const View = (props: ViewProps): React.ReactElement => {
    const state = useStore(props.store);
    const p = props.inputs;
    const field = fieldProps(p);
    const query = state.query.trim().toLowerCase();
    const byKey = new Map(props.people.map((person) => [person.key, person]));

    const suggestions = props.people.filter(
        (person) =>
            !person.disabled &&
            !state.selected.includes(person.key) &&
            (query === "" || person.text.toLowerCase().includes(query) || (person.secondaryText ?? "").toLowerCase().includes(query)),
    );

    const control = React.createElement(
        TagPickerControl,
        { key: "control" },
        React.createElement(
            TagPickerGroup,
            { "aria-label": "Selected people" },
            state.selected.map((key) => {
                const person = byKey.get(key);
                const text = person?.text ?? key;
                return React.createElement(
                    Tag,
                    {
                        key,
                        value: key,
                        shape: "rounded",
                        dismissible: true,
                        media: avatar({ text, key }, props.images),
                        secondaryText: person?.secondaryText,
                    },
                    text,
                );
            }),
        ),
        React.createElement(TagPickerInput, {
            "aria-label": field.label ?? "Search people",
            placeholder: p.Placeholder.raw ?? undefined,
            value: state.query,
            onChange: (ev: React.ChangeEvent<HTMLInputElement>) => props.onQuery(ev.target.value),
        }),
    );

    const list = React.createElement(
        TagPickerList,
        { key: "list" },
        suggestions.length > 0
            ? suggestions.map((person) =>
                  React.createElement(
                      TagPickerOption,
                      {
                          key: person.key,
                          value: person.key,
                          text: person.text,
                          media: avatar(person, props.images),
                          secondaryContent: person.secondaryText,
                      },
                      person.text,
                  ),
              )
            : React.createElement("div", { key: "no-matches", role: "presentation", style: { padding: "6px 12px" } }, "No matches"),
    );

    // TagPicker types children as a [trigger, popover] tuple, which variadic createElement cannot satisfy
    // eslint-disable-next-line react/no-children-prop
    const picker = React.createElement(TagPicker, {
        appearance: p.Appearance.raw ?? "outline",
        size: p.Size.raw ?? "medium",
        inline: p.Inline.raw === true,
        disabled: props.disabled,
        selectedOptions: state.selected,
        open: state.open,
        onOptionSelect: (_ev, data) => props.onSelect(data.value, data.selectedOptions),
        onOpenChange: (_ev, data) => props.onOpen(data.open),
        children: [control, list],
    });

    return React.createElement(
        FluentProvider,
        { theme: webLightTheme },
        React.createElement(
            Field,
            {
                label: field.label,
                hint: field.hint,
                required: field.required,
                validationState: field.validationState,
                validationMessage: field.validationMessage,
                orientation: field.orientation,
            },
            picker,
        ),
    );
};

export class PeoplePicker implements ComponentFramework.ReactControl<IInputs, IOutputs> {
    private notifyOutputChanged: () => void;
    private readonly size = new SizeTracker(() => this.notifyOutputChanged());
    private context: ComponentFramework.Context<IInputs>;
    private readonly store = new Store<PickerState>({ selected: [], open: false, query: "" });
    private people: DatasetItem[] = [];
    private lastDefaultKeys: string | null | undefined;
    private eventName = "";
    private eventKey = "";
    private eventValue = "";
    private readonly channel = new InputEventChannel({
        [InputEvents.Open]: () => this.setOpen(true),
        [InputEvents.Close]: () => this.setOpen(false),
        [InputEvents.Clear]: () => this.setSelection([], "Clear", ""),
        [InputEvents.SetSelection]: (arg) => this.setSelection(parseKeys(arg), "Select", ""),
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
        return this.context.parameters.Multiselect.raw !== false;
    }

    private nameOf(key: string): string {
        return this.people.find((p) => p.key === key)?.text ?? key;
    }

    private setSelection(keys: string[], name: string, key: string): void {
        const selected = this.multiselect ? keys : keys.slice(0, 1);
        const state = this.store.get();
        if (selected.join(",") === state.selected.join(",")) return;
        this.store.set({ ...state, selected, query: "" });
        this.eventName = name;
        this.eventKey = key;
        this.eventValue = key ? this.nameOf(key) : "";
        this.notifyOutputChanged();
        this.context.events.OnSelect();
    }

    private pick = (value: string, selectedOptions: string[]): void => {
        const wasSelected = this.store.get().selected.includes(value);
        const next = !wasSelected && !this.multiselect ? [value] : selectedOptions;
        this.setSelection(next, wasSelected ? "Remove" : "Select", value);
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
        this.people = readDatasetItems(context.parameters.People);

        const defaults = context.parameters.DefaultSelectedKeys.raw;
        if (defaults !== null && defaults !== this.lastDefaultKeys) {
            this.lastDefaultKeys = defaults;
            const parsed = parseKeys(defaults);
            const selected = this.multiselect ? parsed : parsed.slice(0, 1);
            const state = this.store.get();
            if (selected.join(",") !== state.selected.join(",")) {
                this.store.set({ ...state, selected });
                this.notifyOutputChanged();
            }
        }
        this.channel.process(context.parameters.InputEvent.raw);

        return withSizeReporting(this.size, React.createElement(View, {
            store: this.store,
            inputs: context.parameters,
            people: this.people,
            images: readImages(context.parameters.People),
            disabled: context.mode.isControlDisabled,
            onSelect: this.pick,
            onOpen: (open) => this.setOpen(open),
            onQuery: (query) => this.store.set({ ...this.store.get(), query }),
        }));
    }

    public getOutputs(): IOutputs {
        const { selected, open } = this.store.get();
        return {
            ...this.size.outputs(),
            SelectedKeys: selected.join(","),
            SelectedKey: selected[0] ?? "",
            SelectedText: selected.map((k) => this.nameOf(k)).join(", "),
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

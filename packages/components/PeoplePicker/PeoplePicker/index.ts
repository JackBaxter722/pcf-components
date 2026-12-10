import { IInputs, IOutputs } from "./generated/ManifestTypes";
import * as React from "react";
import { DatasetItem, readDatasetItems } from "../../../core/dataset";
import { InputEventChannel } from "../../../core/inputEvent";
import { Store } from "../../../core/store";
import { SizeTracker, withSizeReporting } from "../../../core/size";
import { InputEvents } from "./ManifestConstants";
import { PeoplePickerView, PickerState } from "./PeoplePicker";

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

        return withSizeReporting(this.size, React.createElement(PeoplePickerView, {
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

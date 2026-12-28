import { IInputs, IOutputs } from "./generated/ManifestTypes";
import * as React from "react";
import { SizeTracker, withSizeReporting } from "../../../core/size";
import { DatasetItem, readDatasetItems } from "../../../core/dataset";
import { InputEventChannel } from "../../../core/inputEvent";
import { InputEvents } from "./ManifestConstants";
import { BreadcrumbView } from "./Breadcrumb";

export class Breadcrumb implements ComponentFramework.ReactControl<IInputs, IOutputs> {
    private notifyOutputChanged: () => void;
    private context: ComponentFramework.Context<IInputs>;
    private root: HTMLElement | undefined;
    private selectedKey = "";
    private eventName = "";
    private eventKey = "";
    private eventValue = "";
    private readonly channel = new InputEventChannel({
        [InputEvents.SetFocus]: () => {
            this.root?.querySelector<HTMLElement>("button, a")?.focus();
        },
    });

    private readonly size = new SizeTracker(() => this.notifyOutputChanged());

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

    private select(item: DatasetItem): void {
        this.selectedKey = item.key;
        this.eventName = "Select";
        this.eventKey = item.key;
        this.eventValue = item.href ?? item.text;
        this.notifyOutputChanged();
        this.context.events.OnSelect();
    }

    public updateView(context: ComponentFramework.Context<IInputs>): React.ReactElement {
        this.context = context;
        this.channel.process(context.parameters.InputEvent.raw);

        return withSizeReporting(this.size, React.createElement(BreadcrumbView, {
            items: readDatasetItems(context.parameters.Items),
            maxDisplayedItems: context.parameters.MaxDisplayedItems.raw ?? 0,
            overflowIndex: context.parameters.OverflowIndex.raw != null && context.parameters.OverflowIndex.raw >= 0
                ? context.parameters.OverflowIndex.raw
                : undefined,
            size: context.parameters.Size.raw ?? "medium",
            focusMode: context.parameters.FocusMode.raw ?? "tab",
            disabled: context.mode.isControlDisabled,
            rootRef: (el) => {
                this.root = el ?? undefined;
            },
            onSelect: (item) => this.select(item),
        }));
    }

    public getOutputs(): IOutputs {
        return {
            SelectedKey: this.selectedKey,
            EventName: this.eventName,
            EventKey: this.eventKey,
            EventValue: this.eventValue,
            ...this.size.outputs(),
        };
    }

    public destroy(): void {
        // Add code to cleanup control if necessary
    }
}

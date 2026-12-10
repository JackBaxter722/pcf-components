import { IInputs, IOutputs } from "./generated/ManifestTypes";
import * as React from "react";
import { SizeTracker, withSizeReporting } from "../../../core/size";
import {
    Breadcrumb as FluentBreadcrumb,
    BreadcrumbButton,
    BreadcrumbDivider,
    BreadcrumbItem,
    Button,
    Menu,
    MenuItem,
    MenuList,
    MenuPopover,
    MenuTrigger,
    partitionBreadcrumbItems,
} from "@fluentui/react-components";
import { DatasetItem, readDatasetItems } from "../../../core/dataset";
import { InputEventChannel } from "../../../core/inputEvent";
import { InputEvents } from "./ManifestConstants";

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

        const items = readDatasetItems(context.parameters.Items);
        const max = context.parameters.MaxDisplayedItems.raw ?? 0;
        const parts = partitionBreadcrumbItems({
            items,
            maxDisplayedItems: max > 0 ? Math.max(max, 2) : items.length,
        });
        const lastKey = items.length ? items[items.length - 1].key : undefined;
        const disabledAll = context.mode.isControlDisabled;

        const renderItem = (item: DatasetItem, withDivider: boolean): React.ReactElement[] => {
            const current = item.key === lastKey;
            const els = [
                React.createElement(
                    BreadcrumbItem,
                    { key: `item-${item.key}` },
                    React.createElement(
                        BreadcrumbButton,
                        {
                            current,
                            disabled: item.disabled || disabledAll,
                            onClick: current ? undefined : () => this.select(item),
                        },
                        item.text,
                    ),
                ),
            ];
            if (withDivider) els.push(React.createElement(BreadcrumbDivider, { key: `div-${item.key}` }));
            return els;
        };

        const children: React.ReactElement[] = [];
        parts.startDisplayedItems.forEach((item, i, arr) => {
            const more = i < arr.length - 1 || !!parts.overflowItems?.length || !!parts.endDisplayedItems?.length;
            children.push(...renderItem(item, more));
        });
        if (parts.overflowItems?.length) {
            children.push(
                React.createElement(
                    BreadcrumbItem,
                    { key: "overflow" },
                    React.createElement(
                        Menu,
                        null,
                        React.createElement(
                            MenuTrigger,
                            { disableButtonEnhancement: true },
                            React.createElement(Button, { appearance: "subtle", "aria-label": "More path segments" }, "…"),
                        ),
                        React.createElement(
                            MenuPopover,
                            null,
                            React.createElement(
                                MenuList,
                                null,
                                parts.overflowItems.map((item) =>
                                    React.createElement(
                                        MenuItem,
                                        { key: item.key, disabled: item.disabled, onClick: () => this.select(item) },
                                        item.text,
                                    ),
                                ),
                            ),
                        ),
                    ),
                ),
            );
            if (parts.endDisplayedItems?.length) children.push(React.createElement(BreadcrumbDivider, { key: "div-overflow" }));
        }
        (parts.endDisplayedItems ?? []).forEach((item, i, arr) => children.push(...renderItem(item, i < arr.length - 1)));

        return withSizeReporting(this.size, React.createElement(
            "div",
            {
                ref: (el: HTMLElement | null) => {
                    this.root = el ?? undefined;
                },
            },
            React.createElement(
                FluentBreadcrumb,
                {
                    "aria-label": "Breadcrumb",
                    size: context.parameters.Size.raw ?? "medium",
                    focusMode: context.parameters.FocusMode.raw ?? "tab",
                },
                children,
            ),
        ));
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

import { IInputs, IOutputs } from "./generated/ManifestTypes";
import * as React from "react";
import {
    Button,
    Popover as FluentPopover,
    PopoverSurface,
    PopoverTrigger,
} from "@fluentui/react-components";
import type { PositioningProps } from "@fluentui/react-components";
import { DatasetItem, readDatasetItems } from "../../../core/dataset";
import { InputEventChannel } from "../../../core/inputEvent";
import { OpenState, useOpenState } from "../../../core/openState";
import { InputEvents } from "./ManifestConstants";
import { SizeTracker, withSizeReporting } from "../../../core/size";

type Position = NonNullable<PositioningProps["position"]>;
type Align = NonNullable<PositioningProps["align"]>;

interface PopoverViewProps {
    state: OpenState;
    disabled: boolean;
    triggerLabel: string;
    triggerAppearance: "secondary" | "primary" | "outline" | "subtle" | "transparent";
    title: string;
    body: string;
    position: Position;
    align: Align;
    appearance: "brand" | "inverted" | undefined;
    size: "small" | "medium" | "large";
    withArrow: boolean;
    trapFocus: boolean;
    inline: boolean;
    openOnHover: boolean;
    closeOnScroll: boolean;
    items: DatasetItem[];
    onOpenChange: (open: boolean) => void;
    onSelect: (item: DatasetItem) => void;
}

const PopoverView: React.FC<PopoverViewProps> = (props) => {
    const open = useOpenState(props.state);
    return React.createElement(
        FluentPopover,
        {
            open,
            onOpenChange: (_e: unknown, data: { open: boolean }) => props.onOpenChange(data.open),
            positioning: { position: props.position, align: props.align },
            appearance: props.appearance,
            size: props.size,
            withArrow: props.withArrow,
            trapFocus: props.trapFocus,
            inline: props.inline,
            openOnHover: props.openOnHover,
            closeOnScroll: props.closeOnScroll,
            // children are passed as createElement arguments, which the props type does not model
        } as React.ComponentProps<typeof FluentPopover>,
        React.createElement(
            PopoverTrigger,
            { disableButtonEnhancement: true },
            React.createElement(
                Button,
                { appearance: props.triggerAppearance, disabled: props.disabled },
                props.triggerLabel,
            ),
        ),
        React.createElement(
            PopoverSurface,
            null,
            props.title ? React.createElement("div", { key: "title", style: { fontWeight: 600, marginBottom: 4 } }, props.title) : undefined,
            props.body ? React.createElement("div", { key: "body" }, props.body) : undefined,
            props.items.length
                ? React.createElement(
                      "div",
                      { key: "items", style: { display: "flex", flexDirection: "column", alignItems: "stretch", gap: 4, marginTop: 8 } },
                      props.items.map((item) =>
                          React.createElement(
                              Button,
                              {
                                  key: item.key,
                                  appearance: "subtle",
                                  disabled: item.disabled,
                                  onClick: () => props.onSelect(item),
                              },
                              item.text,
                          ),
                      ),
                  )
                : undefined,
        ),
    );
};

function toAlign(position: Position, align: string | null): Align {
    const vertical = position === "before" || position === "after";
    if (align === "start") return vertical ? "top" : "start";
    if (align === "end") return vertical ? "bottom" : "end";
    return "center";
}

export class Popover implements ComponentFramework.ReactControl<IInputs, IOutputs> {
    private notifyOutputChanged: () => void;
    private readonly size = new SizeTracker(() => this.notifyOutputChanged());
    private context: ComponentFramework.Context<IInputs>;
    private readonly state = new OpenState();
    private eventName = "";
    private eventKey = "";
    private eventValue = "";
    private readonly channel = new InputEventChannel({
        [InputEvents.Open]: () => this.setOpen(true),
        [InputEvents.Close]: () => this.setOpen(false),
        [InputEvents.Toggle]: () => this.setOpen(!this.state.open),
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

    private setOpen(open: boolean): void {
        if (this.state.set(open)) this.notifyOutputChanged();
    }

    private openChanged = (open: boolean): void => {
        if (!this.state.set(open)) return;
        this.eventName = "OpenChange";
        this.eventKey = "";
        this.eventValue = String(open);
        this.notifyOutputChanged();
        this.context.events.OnOpenChange();
    };

    private select = (item: DatasetItem): void => {
        this.state.set(false);
        this.eventName = "Select";
        this.eventKey = item.key;
        this.eventValue = item.text;
        this.notifyOutputChanged();
        this.context.events.OnSelect();
    };

    public updateView(context: ComponentFramework.Context<IInputs>): React.ReactElement {
        this.context = context;
        const p = context.parameters;
        if (this.state.syncInput(p.Open.raw)) this.notifyOutputChanged();
        this.channel.process(p.InputEvent.raw);

        const position = (p.Position.raw as Position | null) ?? "below";
        const appearance = p.Appearance.raw;
        return withSizeReporting(this.size, React.createElement(PopoverView, {
            state: this.state,
            disabled: context.mode.isControlDisabled,
            triggerLabel: p.TriggerLabel.raw ?? "",
            triggerAppearance: (p.TriggerAppearance.raw as PopoverViewProps["triggerAppearance"] | null) ?? "secondary",
            title: p.Title.raw ?? "",
            body: p.Body.raw ?? "",
            position,
            align: toAlign(position, p.Align.raw),
            appearance: appearance === "brand" || appearance === "inverted" ? appearance : undefined,
            size: (p.Size.raw as PopoverViewProps["size"] | null) ?? "medium",
            withArrow: p.WithArrow.raw ?? false,
            trapFocus: p.TrapFocus.raw ?? false,
            inline: p.Inline.raw ?? false,
            openOnHover: p.OpenOnHover.raw ?? false,
            closeOnScroll: p.CloseOnScroll.raw ?? false,
            items: readDatasetItems(p.Items),
            onOpenChange: this.openChanged,
            onSelect: this.select,
        }));
    }

    public getOutputs(): IOutputs {
        return {
            ...this.size.outputs(),
            IsOpen: this.state.open,
            EventName: this.eventName,
            EventKey: this.eventKey,
            EventValue: this.eventValue,
        };
    }

    public destroy(): void {
        // Add code to cleanup control if necessary
    }
}

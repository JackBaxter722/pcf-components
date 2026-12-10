import { IInputs, IOutputs } from "./generated/ManifestTypes";
import * as React from "react";
import {
    Button,
    DrawerBody,
    DrawerHeader,
    DrawerHeaderTitle,
    InlineDrawer,
} from "@fluentui/react-components";
import { DatasetItem, readDatasetItems } from "../../../core/dataset";
import { InputEventChannel } from "../../../core/inputEvent";
import { OpenState, useOpenState } from "../../../core/openState";
import { InputEvents } from "./ManifestConstants";
import { SizeTracker, withSizeReporting } from "../../../core/size";

interface DrawerViewProps {
    state: OpenState;
    position: "start" | "end";
    size: "small" | "medium" | "large" | "full";
    customSize: number;
    separator: boolean;
    showClose: boolean;
    closeLabel: string;
    title: string;
    body: string;
    unmountOnClose: boolean;
    items: DatasetItem[];
    onDismiss: () => void;
}

const DrawerView: React.FC<DrawerViewProps> = (props) => {
    const open = useOpenState(props.state);
    const closeButton = props.showClose
        ? React.createElement(
              Button,
              { appearance: "subtle", "aria-label": props.closeLabel, onClick: props.onDismiss },
              "✕",
          )
        : undefined;
    return React.createElement(
        InlineDrawer,
        {
            open,
            position: props.position,
            size: props.size,
            separator: props.separator,
            unmountOnClose: props.unmountOnClose,
            style: props.customSize > 0 ? ({ "--fui-Drawer--size": `${props.customSize}px` } as React.CSSProperties) : undefined,
        },
        React.createElement(
            DrawerHeader,
            null,
            React.createElement(DrawerHeaderTitle, { action: closeButton }, props.title),
        ),
        React.createElement(
            DrawerBody,
            null,
            props.body ? React.createElement("p", { key: "body" }, props.body) : undefined,
            props.items.length
                ? React.createElement(
                      "ul",
                      { key: "items", style: { listStyle: "none", margin: 0, padding: 0 } },
                      props.items.map((item) =>
                          React.createElement(
                              "li",
                              { key: item.key, style: { padding: "4px 0" } },
                              React.createElement("div", null, item.text),
                              item.secondaryText
                                  ? React.createElement("div", { style: { opacity: 0.7, fontSize: 12 } }, item.secondaryText)
                                  : undefined,
                          ),
                      ),
                  )
                : undefined,
        ),
    );
};

export class Drawer implements ComponentFramework.ReactControl<IInputs, IOutputs> {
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

    private dismiss = (): void => {
        this.state.set(false);
        this.eventName = "Dismiss";
        this.eventKey = "";
        this.eventValue = "";
        this.notifyOutputChanged();
        this.context.events.OnDismiss();
    };

    public updateView(context: ComponentFramework.Context<IInputs>): React.ReactElement {
        this.context = context;
        const p = context.parameters;
        if (this.state.syncInput(p.Open.raw)) this.notifyOutputChanged();
        this.channel.process(p.InputEvent.raw);

        return withSizeReporting(this.size, React.createElement(DrawerView, {
            state: this.state,
            position: p.Position.raw === "end" ? "end" : "start",
            size: (p.Size.raw as DrawerViewProps["size"] | null) ?? "small",
            customSize: p.CustomSize.raw ?? 0,
            separator: p.Separator.raw ?? false,
            showClose: p.ShowCloseButton.raw ?? true,
            closeLabel: (p.CloseLabel.raw ?? "").trim() || "Close",
            title: p.Title.raw ?? "",
            body: p.Body.raw ?? "",
            unmountOnClose: p.UnmountOnClose.raw ?? false,
            items: readDatasetItems(p.Items),
            onDismiss: this.dismiss,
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

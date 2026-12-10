import { IInputs, IOutputs } from "./generated/ManifestTypes";
import * as React from "react";
import { Link as FluentLink, LinkProps } from "@fluentui/react-components";

export class Link implements ComponentFramework.ReactControl<IInputs, IOutputs> {
    private context: ComponentFramework.Context<IInputs>;

    constructor() {
        // Empty
    }

    public init(context: ComponentFramework.Context<IInputs>, notifyOutputChanged: () => void): void {
        this.context = context;
    }

    public updateView(context: ComponentFramework.Context<IInputs>): React.ReactElement {
        this.context = context;
        return React.createElement<LinkProps & { href?: string; target?: string }>(
            FluentLink,
            {
                href: context.parameters.Href.raw ?? undefined,
                target: context.parameters.Target.raw ?? undefined,
                appearance: context.parameters.Appearance.raw ?? "default",
                inline: context.parameters.Inline.raw === true,
                disabled: context.parameters.Disabled.raw === true || context.mode.isControlDisabled,
                disabledFocusable: context.parameters.DisabledFocusable.raw === true,
                onClick: () => this.context.events.OnSelect(),
            },
            context.parameters.Content.raw ?? "",
        );
    }

    public getOutputs(): IOutputs {
        return {};
    }

    public destroy(): void {
        // Add code to cleanup control if necessary
    }
}

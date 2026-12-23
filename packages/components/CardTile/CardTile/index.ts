import { IInputs, IOutputs } from "./generated/ManifestTypes";
import * as React from "react";
import { BadgeProps } from "@fluentui/react-components";
import { SizeTracker, withSizeReporting } from "../../../core/size";
import { CardTileView } from "./CardTile";

export class CardTile implements ComponentFramework.ReactControl<IInputs, IOutputs> {
    private notifyOutputChanged: () => void;
    private context: ComponentFramework.Context<IInputs>;
    private readonly size = new SizeTracker(() => this.notifyOutputChanged());

    constructor() {
        // Empty
    }

    public init(context: ComponentFramework.Context<IInputs>, notifyOutputChanged: () => void): void {
        this.notifyOutputChanged = notifyOutputChanged;
        this.context = context;
        this.size.attach(context);
    }

    public updateView(context: ComponentFramework.Context<IInputs>): React.ReactElement {
        this.context = context;
        const p = context.parameters;
        const badgeColor: BadgeProps["color"] = p.BadgeColor.raw ?? "informative";

        return withSizeReporting(
            this.size,
            React.createElement(CardTileView, {
                iconName: p.IconName.raw,
                title: p.Title.raw ?? "",
                subtitle: p.Subtitle.raw,
                body: p.Body.raw,
                badgeText: p.BadgeText.raw,
                badgeColor,
                primaryActionLabel: p.PrimaryActionLabel.raw,
                primaryActionDisabled: p.PrimaryActionDisabled.raw === true,
                secondaryActionLabel: p.SecondaryActionLabel.raw,
                secondaryActionDisabled: p.SecondaryActionDisabled.raw === true,
                clickable: p.Clickable.raw === true,
                onSelect: () => this.context.events.OnSelect(),
                onPrimaryAction: () => this.context.events.OnPrimaryAction(),
                onSecondaryAction: () => this.context.events.OnSecondaryAction(),
            }),
        );
    }

    public getOutputs(): IOutputs {
        return {
            ...this.size.outputs(),
        };
    }

    public destroy(): void {
        // Add code to cleanup control if necessary
    }
}

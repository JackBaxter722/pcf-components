import { IInputs, IOutputs } from "./generated/ManifestTypes";
import * as React from "react";
import { parseJson } from "../../../core/forms";
import { ActionItem, MetaItem, PageHeaderView } from "./PageHeader";

export class PageHeader implements ComponentFramework.ReactControl<IInputs, IOutputs> {
    private notifyOutputChanged: () => void;
    private context: ComponentFramework.Context<IInputs>;
    private actionKey = "";

    constructor() {
        // Empty
    }

    public init(context: ComponentFramework.Context<IInputs>, notifyOutputChanged: () => void): void {
        this.notifyOutputChanged = notifyOutputChanged;
        this.context = context;
    }

    public updateView(context: ComponentFramework.Context<IInputs>): React.ReactElement {
        this.context = context;
        const p = context.parameters;
        const meta = parseJson<MetaItem[]>(p.Meta.raw, []);
        const actions = parseJson<ActionItem[]>(p.Actions.raw, []);
        const disabled = context.mode.isControlDisabled;

        return React.createElement(PageHeaderView, {
            showBack: p.ShowBack.raw === true,
            backLabel: p.BackLabel.raw ?? "Back",
            title: p.Title.raw ?? "",
            badgeText: p.BadgeText.raw,
            badgeColor: p.BadgeColor.raw ?? "informative",
            subtitle: p.Subtitle.raw,
            actions,
            meta,
            showDivider: p.ShowDivider.raw !== false,
            disabled,
            onBack: () => this.context.events.OnBack(),
            onAction: (key) => {
                this.actionKey = key;
                this.notifyOutputChanged();
                this.context.events.OnAction();
            },
        });
    }

    public getOutputs(): IOutputs {
        return { ActionKey: this.actionKey };
    }

    public destroy(): void {
        // Add code to cleanup control if necessary
    }
}

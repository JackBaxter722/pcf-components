import { IInputs, IOutputs } from "./generated/ManifestTypes";
import * as React from "react";
import { ActionItem, MetaItem, PageHeaderView } from "./PageHeader";

type DataSet = ComponentFramework.PropertyTypes.DataSet;

function readMeta(dataset: DataSet | undefined): MetaItem[] {
    if (!dataset || dataset.loading) return [];
    return dataset.sortedRecordIds.map((id) => {
        const r = dataset.records[id];
        return {
            label: (r.getValue("MetaLabel") as string | null) ?? undefined,
            value: (r.getValue("MetaValue") as string | null) ?? undefined,
        };
    });
}

function readActions(dataset: DataSet | undefined): ActionItem[] {
    if (!dataset || dataset.loading) return [];
    return dataset.sortedRecordIds.map((id) => {
        const r = dataset.records[id];
        const appearance = r.getValue("ActionAppearance") as ActionItem["appearance"] | null;
        return {
            key: (r.getValue("ActionKey") as string | null) ?? id,
            label: (r.getValue("ActionLabel") as string | null) ?? "",
            appearance: appearance ?? undefined,
            disabled: r.getValue("ActionDisabled") === true,
        };
    });
}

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
        const meta = readMeta(p.Meta);
        const actions = readActions(p.Actions);
        const disabled = context.mode.isControlDisabled;

        return React.createElement(PageHeaderView, {
            showBack: p.ShowBack.raw === true,
            backLabel: p.BackLabel.raw ?? "Back",
            title: p.Title.raw ?? "",
            badgeText: p.BadgeText.raw,
            badgeColor: p.BadgeColor.raw ?? "informative",
            badgeAppearance: p.BadgeAppearance.raw ?? "filled",
            badgeShape: p.BadgeShape.raw ?? "circular",
            badgeSize: p.BadgeSize.raw ?? "medium",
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

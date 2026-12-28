import { IInputs, IOutputs } from "./generated/ManifestTypes";
import * as React from "react";
import type { AvatarProps, AvatarSize, BadgeProps } from "@fluentui/react-components";
import type { PresenceBadgeStatus } from "@fluentui/react-components";
import { SizeTracker, withSizeReporting } from "../../../core/size";
import { ActionItem, ProfileCardView } from "./ProfileCard";

type DataSet = ComponentFramework.PropertyTypes.DataSet;
type AvatarColor = NonNullable<AvatarProps["color"]>;

// Exhaustive on purpose: adding or removing a color/size in a Fluent upgrade breaks the compile
// here. Same validation already used for AvatarGroup's own Color/Size properties.
const COLORS: Record<AvatarColor, true> = {
    neutral: true, brand: true, colorful: true, "dark-red": true, cranberry: true, red: true, pumpkin: true,
    peach: true, marigold: true, gold: true, brass: true, brown: true, forest: true, seafoam: true,
    "dark-green": true, "light-teal": true, teal: true, steel: true, blue: true, "royal-blue": true,
    cornflower: true, navy: true, lavender: true, purple: true, grape: true, lilac: true, pink: true,
    magenta: true, plum: true, beige: true, mink: true, platinum: true, anchor: true,
};

const SIZES: Record<AvatarSize, true> = {
    16: true, 20: true, 24: true, 28: true, 32: true, 36: true, 40: true, 48: true, 56: true,
    64: true, 72: true, 96: true, 120: true, 128: true,
};

function toColor(raw: unknown): AvatarColor {
    return typeof raw === "string" && Object.prototype.hasOwnProperty.call(COLORS, raw) ? (raw as AvatarColor) : "colorful";
}

function toSize(raw: number | null): AvatarSize {
    return raw !== null && Object.prototype.hasOwnProperty.call(SIZES, raw) ? (raw as AvatarSize) : 48;
}

const PRESENCE_STATUSES: Record<PresenceBadgeStatus | "none", true> = {
    none: true, available: true, busy: true, away: true, offline: true,
    "do-not-disturb": true, "out-of-office": true, unknown: true, blocked: true,
};

function toPresenceStatus(raw: unknown): PresenceBadgeStatus | "none" {
    return typeof raw === "string" && Object.prototype.hasOwnProperty.call(PRESENCE_STATUSES, raw)
        ? (raw as PresenceBadgeStatus | "none")
        : "none";
}

function readActions(dataset: DataSet | undefined): ActionItem[] {
    if (!dataset || dataset.loading || !Array.isArray(dataset.sortedRecordIds)) return [];
    return dataset.sortedRecordIds.map((id) => {
        const r = dataset.records[id];
        return {
            key: (r.getValue("ActionKey") as string | null) ?? id,
            label: (r.getValue("ActionLabel") as string | null) ?? "",
            iconName: (r.getValue("ActionIconName") as string | null) ?? undefined,
            disabled: r.getValue("ActionDisabled") === true,
        };
    });
}

export class ProfileCard implements ComponentFramework.ReactControl<IInputs, IOutputs> {
    private notifyOutputChanged: () => void;
    private context: ComponentFramework.Context<IInputs>;
    private readonly size = new SizeTracker(() => this.notifyOutputChanged());
    private actionKey = "";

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
        const color = toColor(p.Color.raw);
        const size = toSize(p.Size.raw);
        const presenceStatus = toPresenceStatus(p.PresenceStatus.raw);
        const badgeColor: BadgeProps["color"] = p.BadgeColor.raw ?? "informative";
        const badgeAppearance: BadgeProps["appearance"] = p.BadgeAppearance.raw ?? "filled";
        const badgeShape: BadgeProps["shape"] = p.BadgeShape.raw ?? "circular";
        const badgeSize: BadgeProps["size"] = p.BadgeSize.raw ?? "medium";
        const actions = readActions(p.Actions);

        return withSizeReporting(
            this.size,
            React.createElement(ProfileCardView, {
                name: p.Name.raw ?? "",
                secondary: p.Secondary.raw,
                imageUrl: p.ImageUrl.raw,
                color,
                size,
                presenceStatus,
                badgeText: p.BadgeText.raw,
                badgeColor,
                badgeAppearance,
                badgeShape,
                badgeSize,
                clickable: p.Clickable.raw === true,
                actions,
                onSelect: () => this.context.events.OnSelect(),
                onAction: (key) => {
                    this.actionKey = key;
                    this.notifyOutputChanged();
                    this.context.events.OnAction();
                },
            }),
        );
    }

    public getOutputs(): IOutputs {
        return {
            ActionKey: this.actionKey,
            ...this.size.outputs(),
        };
    }

    public destroy(): void {
        // Add code to cleanup control if necessary
    }
}

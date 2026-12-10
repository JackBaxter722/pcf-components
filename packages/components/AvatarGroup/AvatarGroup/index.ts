import { IInputs, IOutputs } from "./generated/ManifestTypes";
import * as React from "react";
import {
    AvatarGroup as FluentAvatarGroup,
    AvatarGroupItem,
    AvatarGroupPopover,
    partitionAvatarGroupItems,
} from "@fluentui/react-components";
import type { AvatarProps, AvatarSize } from "@fluentui/react-components";
import { readDatasetItems } from "../../../core/dataset";
import { SizeTracker, withSizeReporting } from "../../../core/size";

type AvatarColor = NonNullable<AvatarProps["color"]>;

// Exhaustive on purpose: adding or removing a color in a Fluent upgrade breaks the compile here.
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

function toColor(raw: unknown, fallback: AvatarColor): AvatarColor {
    return typeof raw === "string" && Object.prototype.hasOwnProperty.call(COLORS, raw) ? (raw as AvatarColor) : fallback;
}

function toSize(raw: number | null): AvatarSize {
    return raw !== null && Object.prototype.hasOwnProperty.call(SIZES, raw) ? (raw as AvatarSize) : 32;
}

interface Person {
    key: string;
    name: string;
    secondary?: string;
    imageUrl?: string;
    color: AvatarColor;
}

export class AvatarGroup implements ComponentFramework.ReactControl<IInputs, IOutputs> {
    private notifyOutputChanged: () => void;
    private readonly size = new SizeTracker(() => this.notifyOutputChanged());
    private context: ComponentFramework.Context<IInputs>;
    private eventName = "";
    private eventKey = "";
    private eventValue = "";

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

    private select(person: Person): void {
        this.eventName = "Select";
        this.eventKey = person.key;
        this.eventValue = person.name;
        this.notifyOutputChanged();
        this.context.events.OnSelect();
    }

    private readPeople(defaultColor: AvatarColor): Person[] {
        const dataset = this.context.parameters.People;
        return readDatasetItems(dataset).map((item, i) => {
            const record = dataset.records[dataset.sortedRecordIds[i]];
            const image = record.getValue("ItemImageUrl");
            return {
                key: item.key,
                name: item.text,
                secondary: item.secondaryText,
                imageUrl: typeof image === "string" && image !== "" ? image : undefined,
                color: toColor(record.getValue("ItemColor"), defaultColor),
            };
        });
    }

    private renderItem(person: Person): React.ReactElement {
        const activate = (): void => this.select(person);
        return React.createElement(AvatarGroupItem, {
            key: person.key,
            name: person.name,
            color: person.color,
            image: person.imageUrl ? { src: person.imageUrl } : undefined,
            root: {
                title: person.secondary ? `${person.name} — ${person.secondary}` : person.name,
                tabIndex: 0,
                onClick: activate,
                onKeyDown: (e: React.KeyboardEvent) => {
                    if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        activate();
                    }
                },
            },
            overflowLabel: person.secondary ? { children: `${person.name}, ${person.secondary}` } : undefined,
        });
    }

    public updateView(context: ComponentFramework.Context<IInputs>): React.ReactElement {
        this.context = context;
        const p = context.parameters;
        const layout = (p.Layout.raw as "spread" | "stack" | "pie" | null) ?? "spread";
        const people = this.readPeople(toColor(p.Color.raw, "colorful"));
        const max = p.MaxInlineItems.raw;
        const parts = partitionAvatarGroupItems({
            items: people,
            layout,
            maxInlineItems: max !== null && max > 0 ? max : undefined,
        });
        const indicator = p.OverflowIndicator.raw;

        return withSizeReporting(this.size, React.createElement(
            FluentAvatarGroup as React.ComponentType<React.ComponentProps<typeof FluentAvatarGroup>>,
            { layout, size: toSize(p.Size.raw) },
            parts.inlineItems.map((person) => this.renderItem(person)),
            parts.overflowItems
                ? React.createElement(
                      AvatarGroupPopover as React.ComponentType<React.ComponentProps<typeof AvatarGroupPopover>>,
                      { indicator: indicator === "count" || indicator === "icon" ? indicator : undefined } as React.ComponentProps<typeof AvatarGroupPopover>,
                      parts.overflowItems.map((person) => this.renderItem(person)),
                  )
                : undefined,
        ));
    }

    public getOutputs(): IOutputs {
        return {
            ...this.size.outputs(),
            EventName: this.eventName,
            EventKey: this.eventKey,
            EventValue: this.eventValue,
        };
    }

    public destroy(): void {
        // Add code to cleanup control if necessary
    }
}

import { IInputs, IOutputs } from "./generated/ManifestTypes";
import * as React from "react";
import { Text as FluentText, TextProps } from "@fluentui/react-components";

const VALID_SIZES = [100, 200, 300, 400, 500, 600, 700, 800, 900, 1000] as const;
type TextSize = (typeof VALID_SIZES)[number];

function parseSize(raw: string | null): TextSize {
    const n = Number(raw ?? "300");
    return (VALID_SIZES as readonly number[]).includes(n) ? (n as TextSize) : 300;
}

export class Text implements ComponentFramework.ReactControl<IInputs, IOutputs> {
    constructor() {
        // Empty
    }

    public init(context: ComponentFramework.Context<IInputs>, notifyOutputChanged: () => void): void {
        // Empty
    }

    public updateView(context: ComponentFramework.Context<IInputs>): React.ReactElement {
        return React.createElement<TextProps>(
            FluentText,
            {
                align: context.parameters.Align.raw ?? "start",
                size: parseSize(context.parameters.Size.raw),
                weight: context.parameters.Weight.raw ?? "regular",
                font: context.parameters.Font.raw ?? "base",
                italic: context.parameters.Italic.raw === true,
                underline: context.parameters.Underline.raw === true,
                strikethrough: context.parameters.Strikethrough.raw === true,
                block: context.parameters.Block.raw === true,
                truncate: context.parameters.Truncate.raw === true,
                wrap: context.parameters.Wrap.raw !== false,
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

import { IInputs, IOutputs } from "./generated/ManifestTypes";
import * as React from "react";
import { SizeTracker, withSizeReporting } from "../../../core/size";
import { Field, Textarea as FluentTextarea, TextareaProps } from "@fluentui/react-components";
import { fieldProps } from "../../../core/field";

export class Textarea implements ComponentFramework.ReactControl<IInputs, IOutputs> {
    private notifyOutputChanged: () => void;
    private context: ComponentFramework.Context<IInputs>;
    private value: string;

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
        this.value = context.parameters.Value.raw ?? "";
    }

    public updateView(context: ComponentFramework.Context<IInputs>): React.ReactElement {
        this.context = context;
        this.value = context.parameters.Value.raw ?? "";
        const p = context.parameters;
        const field = fieldProps(p);

        return withSizeReporting(this.size, React.createElement(
            Field,
            {
                label: field.label,
                hint: field.hint,
                required: field.required,
                validationState: field.validationState,
                validationMessage: field.validationMessage,
                orientation: field.orientation,
            },
            React.createElement<TextareaProps>(FluentTextarea, {
                appearance: p.Appearance.raw ?? "outline",
                resize: p.Resize.raw ?? "none",
                size: p.Size.raw ?? "medium",
                value: this.value,
                placeholder: p.Placeholder.raw ?? undefined,
                rows: p.Rows.raw ?? undefined,
                maxLength: p.MaxLength.raw ?? undefined,
                disabled: context.mode.isControlDisabled,
                onChange: (_ev, data) => {
                    this.value = data.value;
                    this.notifyOutputChanged();
                    this.context.events.OnChange();
                },
            }),
        ));
    }

    public getOutputs(): IOutputs {
        return { Value: this.value, ...this.size.outputs() };
    }

    public destroy(): void {
        // Add code to cleanup control if necessary
    }
}

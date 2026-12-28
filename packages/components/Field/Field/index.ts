import { IInputs, IOutputs } from "./generated/ManifestTypes";
import * as React from "react";
import { SizeTracker, withSizeReporting } from "../../../core/size";
import { FieldView } from "./Field";
import { fieldProps } from "../../../core/field";

export class Field implements ComponentFramework.ReactControl<IInputs, IOutputs> {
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
        const size = context.parameters.Size.raw ?? "medium";
        const appearance = context.parameters.Appearance.raw ?? "outline";
        const type = context.parameters.Type.raw ?? "text";
        const field = fieldProps(context.parameters);

        return withSizeReporting(this.size, React.createElement(FieldView, {
            label: field.label,
            info: context.parameters.Info.raw ?? undefined,
            hint: field.hint,
            required: field.required,
            validationState: field.validationState,
            validationMessage: field.validationMessage,
            orientation: field.orientation,
            size,
            appearance,
            type,
            value: this.value,
            placeholder: context.parameters.Placeholder.raw ?? undefined,
            disabled: context.mode.isControlDisabled,
            onChange: (value) => {
                this.value = value;
                this.notifyOutputChanged();
                this.context.events.OnChange();
            },
        }));
    }

    public getOutputs(): IOutputs {
        return {
            Value: this.value,
            ...this.size.outputs(),
        };
    }

    public destroy(): void {
        // Add code to cleanup control if necessary
    }
}

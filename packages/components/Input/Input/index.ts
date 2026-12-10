import { IInputs, IOutputs } from "./generated/ManifestTypes";
import * as React from "react";
import { SizeTracker, withSizeReporting } from "../../../core/size";
import { Input as FluentInput, InputProps, Field } from "@fluentui/react-components";

export class Input implements ComponentFramework.ReactControl<IInputs, IOutputs> {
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
        const validationState = context.parameters.ValidationState.raw ?? "none";
        const validationMessage = context.parameters.ValidationMessage.raw ?? undefined;

        return withSizeReporting(this.size, React.createElement(
            Field,
            {
                required: context.parameters.Required.raw === true,
                validationState: validationState === "none" ? undefined : validationState,
                validationMessage,
            },
            React.createElement<InputProps>(FluentInput, {
                size,
                value: this.value,
                placeholder: context.parameters.Placeholder.raw ?? undefined,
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
        return {
            Value: this.value,
            ...this.size.outputs(),
        };
    }

    public destroy(): void {
        // Add code to cleanup control if necessary
    }
}

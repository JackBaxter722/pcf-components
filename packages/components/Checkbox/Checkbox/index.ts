import { IInputs, IOutputs } from "./generated/ManifestTypes";
import * as React from "react";
import { SizeTracker, withSizeReporting } from "../../../core/size";
import { CheckboxView } from "./Checkbox";

export class Checkbox implements ComponentFramework.ReactControl<IInputs, IOutputs> {
    private notifyOutputChanged: () => void;
    private context: ComponentFramework.Context<IInputs>;
    private checked: boolean;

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
        this.checked = context.parameters.Checked.raw === true;
    }

    public updateView(context: ComponentFramework.Context<IInputs>): React.ReactElement {
        this.context = context;
        this.checked = context.parameters.Checked.raw === true;
        const labelPosition = context.parameters.LabelPosition.raw ?? "after";
        const shape = context.parameters.Shape.raw ?? "square";
        const size = context.parameters.Size.raw ?? "medium";

        return withSizeReporting(this.size, React.createElement(CheckboxView, {
            label: context.parameters.Label.raw ?? undefined,
            checked: this.checked,
            labelPosition,
            shape,
            size,
            disabled: context.parameters.Disabled.raw === true || context.mode.isControlDisabled,
            onChange: (checked) => {
                this.checked = checked;
                this.notifyOutputChanged();
                this.context.events.OnChange();
            },
        }));
    }

    public getOutputs(): IOutputs {
        return {
            Checked: this.checked,
            ...this.size.outputs(),
        };
    }

    public destroy(): void {
        // Add code to cleanup control if necessary
    }
}

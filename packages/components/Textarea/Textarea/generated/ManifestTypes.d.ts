/*
*This is auto generated from the ControlManifest.Input.xml file
*/

// Define IInputs and IOutputs Type. They should match with ControlManifest.
export interface IInputs {
    Value: ComponentFramework.PropertyTypes.StringProperty;
    Label: ComponentFramework.PropertyTypes.StringProperty;
    Hint: ComponentFramework.PropertyTypes.StringProperty;
    Required: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    ValidationState: ComponentFramework.PropertyTypes.EnumProperty<"none" | "error" | "warning" | "success">;
    ValidationMessage: ComponentFramework.PropertyTypes.StringProperty;
    Orientation: ComponentFramework.PropertyTypes.EnumProperty<"vertical" | "horizontal">;
    Placeholder: ComponentFramework.PropertyTypes.StringProperty;
    Appearance: ComponentFramework.PropertyTypes.EnumProperty<"outline" | "filled-darker" | "filled-lighter" | "filled-darker-shadow" | "filled-lighter-shadow">;
    Resize: ComponentFramework.PropertyTypes.EnumProperty<"none" | "horizontal" | "vertical" | "both">;
    Size: ComponentFramework.PropertyTypes.EnumProperty<"small" | "medium" | "large">;
    Rows: ComponentFramework.PropertyTypes.WholeNumberProperty;
    MaxLength: ComponentFramework.PropertyTypes.WholeNumberProperty;
}
export interface IOutputs {
    Value?: string;
    AutoWidth?: number;
    AutoHeight?: number;
}

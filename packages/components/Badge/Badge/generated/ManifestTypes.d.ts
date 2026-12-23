/*
*This is auto generated from the ControlManifest.Input.xml file
*/

// Define IInputs and IOutputs Type. They should match with ControlManifest.
export interface IInputs {
    Content: ComponentFramework.PropertyTypes.StringProperty;
    Appearance: ComponentFramework.PropertyTypes.EnumProperty<"filled" | "ghost" | "outline" | "tint">;
    Color: ComponentFramework.PropertyTypes.EnumProperty<"brand" | "danger" | "important" | "informative" | "severe" | "subtle" | "success" | "warning">;
    Shape: ComponentFramework.PropertyTypes.EnumProperty<"circular" | "rounded" | "square">;
    Size: ComponentFramework.PropertyTypes.EnumProperty<"tiny" | "extra-small" | "small" | "medium" | "large" | "extra-large">;
}
export interface IOutputs {
    AutoWidth?: number;
    AutoHeight?: number;
}

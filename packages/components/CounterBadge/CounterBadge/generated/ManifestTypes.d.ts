/*
*This is auto generated from the ControlManifest.Input.xml file
*/

// Define IInputs and IOutputs Type. They should match with ControlManifest.
export interface IInputs {
    Count: ComponentFramework.PropertyTypes.WholeNumberProperty;
    Appearance: ComponentFramework.PropertyTypes.EnumProperty<"filled" | "ghost">;
    Color: ComponentFramework.PropertyTypes.EnumProperty<"brand" | "danger" | "important" | "informative">;
    Shape: ComponentFramework.PropertyTypes.EnumProperty<"circular" | "rounded">;
    Size: ComponentFramework.PropertyTypes.EnumProperty<"tiny" | "extra-small" | "small" | "medium" | "large" | "extra-large">;
    Dot: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    ShowZero: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    OverflowCount: ComponentFramework.PropertyTypes.WholeNumberProperty;
}
export interface IOutputs {
}

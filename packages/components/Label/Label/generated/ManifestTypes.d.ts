/*
*This is auto generated from the ControlManifest.Input.xml file
*/

// Define IInputs and IOutputs Type. They should match with ControlManifest.
export interface IInputs {
    Content: ComponentFramework.PropertyTypes.StringProperty;
    Size: ComponentFramework.PropertyTypes.EnumProperty<"small" | "medium" | "large">;
    Weight: ComponentFramework.PropertyTypes.EnumProperty<"regular" | "semibold">;
    Disabled: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    Required: ComponentFramework.PropertyTypes.TwoOptionsProperty;
}
export interface IOutputs {
}

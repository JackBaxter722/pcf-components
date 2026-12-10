/*
*This is auto generated from the ControlManifest.Input.xml file
*/

// Define IInputs and IOutputs Type. They should match with ControlManifest.
export interface IInputs {
    Label: ComponentFramework.PropertyTypes.StringProperty;
    SecondaryContent: ComponentFramework.PropertyTypes.StringProperty;
    Appearance: ComponentFramework.PropertyTypes.EnumProperty<"secondary" | "primary" | "outline" | "subtle" | "transparent">;
    Shape: ComponentFramework.PropertyTypes.EnumProperty<"rounded" | "circular" | "square">;
    Size: ComponentFramework.PropertyTypes.EnumProperty<"small" | "medium" | "large">;
    Disabled: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    DisabledFocusable: ComponentFramework.PropertyTypes.TwoOptionsProperty;
}
export interface IOutputs {
}

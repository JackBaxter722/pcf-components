/*
*This is auto generated from the ControlManifest.Input.xml file
*/

// Define IInputs and IOutputs Type. They should match with ControlManifest.
export interface IInputs {
    Label: ComponentFramework.PropertyTypes.StringProperty;
    Checked: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    Appearance: ComponentFramework.PropertyTypes.EnumProperty<"secondary" | "primary" | "outline" | "subtle" | "transparent">;
    Shape: ComponentFramework.PropertyTypes.EnumProperty<"rounded" | "circular" | "square">;
    Size: ComponentFramework.PropertyTypes.EnumProperty<"small" | "medium" | "large">;
    IsAccessible: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    Disabled: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    DisabledFocusable: ComponentFramework.PropertyTypes.TwoOptionsProperty;
}
export interface IOutputs {
    Checked?: boolean;
}

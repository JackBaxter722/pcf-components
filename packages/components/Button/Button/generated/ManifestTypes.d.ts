/*
*This is auto generated from the ControlManifest.Input.xml file
*/

// Define IInputs and IOutputs Type. They should match with ControlManifest.
export interface IInputs {
    Label: ComponentFramework.PropertyTypes.StringProperty;
    Appearance: ComponentFramework.PropertyTypes.EnumProperty<"secondary" | "primary" | "outline" | "subtle" | "transparent">;
    Shape: ComponentFramework.PropertyTypes.EnumProperty<"rounded" | "circular" | "square">;
    Disabled: ComponentFramework.PropertyTypes.TwoOptionsProperty;
}
export interface IOutputs {
    AutoWidth?: number;
    AutoHeight?: number;
}

/*
*This is auto generated from the ControlManifest.Input.xml file
*/

// Define IInputs and IOutputs Type. They should match with ControlManifest.
export interface IInputs {
    Title: ComponentFramework.PropertyTypes.StringProperty;
    Description: ComponentFramework.PropertyTypes.StringProperty;
    Size: ComponentFramework.PropertyTypes.EnumProperty<"small" | "medium" | "large">;
    Count: ComponentFramework.PropertyTypes.WholeNumberProperty;
    ActionLabel: ComponentFramework.PropertyTypes.StringProperty;
    ShowDivider: ComponentFramework.PropertyTypes.TwoOptionsProperty;
}
export interface IOutputs {
    AutoWidth?: number;
    AutoHeight?: number;
}

/*
*This is auto generated from the ControlManifest.Input.xml file
*/

// Define IInputs and IOutputs Type. They should match with ControlManifest.
export interface IInputs {
    IconName: ComponentFramework.PropertyTypes.StringProperty;
    Title: ComponentFramework.PropertyTypes.StringProperty;
    Description: ComponentFramework.PropertyTypes.StringProperty;
    Size: ComponentFramework.PropertyTypes.EnumProperty<"small" | "medium" | "large">;
    PrimaryActionLabel: ComponentFramework.PropertyTypes.StringProperty;
    PrimaryActionDisabled: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    SecondaryActionLabel: ComponentFramework.PropertyTypes.StringProperty;
    SecondaryActionDisabled: ComponentFramework.PropertyTypes.TwoOptionsProperty;
}
export interface IOutputs {
}

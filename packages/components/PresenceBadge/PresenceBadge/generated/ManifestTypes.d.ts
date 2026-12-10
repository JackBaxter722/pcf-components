/*
*This is auto generated from the ControlManifest.Input.xml file
*/

// Define IInputs and IOutputs Type. They should match with ControlManifest.
export interface IInputs {
    Status: ComponentFramework.PropertyTypes.EnumProperty<"available" | "away" | "busy" | "do-not-disturb" | "offline" | "out-of-office" | "blocked" | "unknown">;
    OutOfOffice: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    Size: ComponentFramework.PropertyTypes.EnumProperty<"tiny" | "extra-small" | "small" | "medium" | "large" | "extra-large">;
}
export interface IOutputs {
}

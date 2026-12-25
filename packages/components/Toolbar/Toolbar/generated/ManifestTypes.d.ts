/*
*This is auto generated from the ControlManifest.Input.xml file
*/

// Define IInputs and IOutputs Type. They should match with ControlManifest.
export interface IInputs {
    Size: ComponentFramework.PropertyTypes.EnumProperty<"small" | "medium" | "large">;
    Vertical: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    AriaLabel: ComponentFramework.PropertyTypes.StringProperty;
    Appearance: ComponentFramework.PropertyTypes.EnumProperty<"subtle" | "transparent" | "primary">;
    Items: ComponentFramework.PropertyTypes.DataSet;
}
export interface IOutputs {
    CheckedKeys?: string;
    EventName?: string;
    EventKey?: string;
    EventValue?: string;
    AutoWidth?: number;
    AutoHeight?: number;
}

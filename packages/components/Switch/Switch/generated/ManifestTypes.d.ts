/*
*This is auto generated from the ControlManifest.Input.xml file
*/

// Define IInputs and IOutputs Type. They should match with ControlManifest.
export interface IInputs {
    Label: ComponentFramework.PropertyTypes.StringProperty;
    Checked: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    LabelPosition: ComponentFramework.PropertyTypes.EnumProperty<"before" | "after" | "above">;
    Size: ComponentFramework.PropertyTypes.EnumProperty<"small" | "medium">;
    Disabled: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    DisabledFocusable: ComponentFramework.PropertyTypes.TwoOptionsProperty;
}
export interface IOutputs {
    Checked?: boolean;
    AutoWidth?: number;
    AutoHeight?: number;
}

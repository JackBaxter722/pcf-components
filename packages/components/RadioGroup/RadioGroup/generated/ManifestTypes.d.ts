/*
*This is auto generated from the ControlManifest.Input.xml file
*/

// Define IInputs and IOutputs Type. They should match with ControlManifest.
export interface IInputs {
    DefaultSelectedKey: ComponentFramework.PropertyTypes.StringProperty;
    Layout: ComponentFramework.PropertyTypes.EnumProperty<"vertical" | "horizontal" | "horizontal-stacked">;
    Label: ComponentFramework.PropertyTypes.StringProperty;
    Hint: ComponentFramework.PropertyTypes.StringProperty;
    Required: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    ValidationState: ComponentFramework.PropertyTypes.EnumProperty<"none" | "error" | "warning" | "success">;
    ValidationMessage: ComponentFramework.PropertyTypes.StringProperty;
    Orientation: ComponentFramework.PropertyTypes.EnumProperty<"vertical" | "horizontal">;
    Options: ComponentFramework.PropertyTypes.DataSet;
}
export interface IOutputs {
    SelectedKey?: string;
    SelectedText?: string;
    EventName?: string;
    AutoWidth?: number;
    AutoHeight?: number;
}

/*
*This is auto generated from the ControlManifest.Input.xml file
*/

// Define IInputs and IOutputs Type. They should match with ControlManifest.
export interface IInputs {
    InputEvent: ComponentFramework.PropertyTypes.StringProperty;
    Label: ComponentFramework.PropertyTypes.StringProperty;
    SelectedKey: ComponentFramework.PropertyTypes.StringProperty;
    DefaultExpandAll: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    Size: ComponentFramework.PropertyTypes.EnumProperty<"medium" | "small">;
    Appearance: ComponentFramework.PropertyTypes.EnumProperty<"subtle" | "subtle-alpha" | "transparent">;
    SelectionType: ComponentFramework.PropertyTypes.EnumProperty<"none" | "single" | "multiselect">;
    Items: ComponentFramework.PropertyTypes.DataSet;
}
export interface IOutputs {
    SelectedKey?: string;
    ExpandedKeys?: string;
    CheckedKeys?: string;
    EventName?: string;
    EventKey?: string;
    AutoWidth?: number;
    AutoHeight?: number;
}

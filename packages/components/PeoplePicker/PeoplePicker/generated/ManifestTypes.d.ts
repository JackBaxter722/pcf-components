/*
*This is auto generated from the ControlManifest.Input.xml file
*/

// Define IInputs and IOutputs Type. They should match with ControlManifest.
export interface IInputs {
    InputEvent: ComponentFramework.PropertyTypes.StringProperty;
    DefaultSelectedKeys: ComponentFramework.PropertyTypes.StringProperty;
    Placeholder: ComponentFramework.PropertyTypes.StringProperty;
    Appearance: ComponentFramework.PropertyTypes.EnumProperty<"outline" | "filled-darker" | "filled-lighter" | "underline">;
    Size: ComponentFramework.PropertyTypes.EnumProperty<"medium" | "large" | "extra-large">;
    Multiselect: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    Inline: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    Label: ComponentFramework.PropertyTypes.StringProperty;
    Hint: ComponentFramework.PropertyTypes.StringProperty;
    Required: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    ValidationState: ComponentFramework.PropertyTypes.EnumProperty<"none" | "error" | "warning" | "success">;
    ValidationMessage: ComponentFramework.PropertyTypes.StringProperty;
    Orientation: ComponentFramework.PropertyTypes.EnumProperty<"vertical" | "horizontal">;
    People: ComponentFramework.PropertyTypes.DataSet;
}
export interface IOutputs {
    SelectedKeys?: string;
    SelectedKey?: string;
    SelectedText?: string;
    IsOpen?: boolean;
    EventName?: string;
    EventKey?: string;
    EventValue?: string;
    AutoWidth?: number;
    AutoHeight?: number;
}

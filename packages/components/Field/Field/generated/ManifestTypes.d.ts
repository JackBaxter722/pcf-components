/*
*This is auto generated from the ControlManifest.Input.xml file
*/

// Define IInputs and IOutputs Type. They should match with ControlManifest.
export interface IInputs {
    ControlType: ComponentFramework.PropertyTypes.EnumProperty<"input" | "textarea" | "checkbox" | "switch" | "dropdown" | "combobox" | "radiogroup">;
    Value: ComponentFramework.PropertyTypes.StringProperty;
    Checked: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    DefaultSelectedKey: ComponentFramework.PropertyTypes.StringProperty;
    Placeholder: ComponentFramework.PropertyTypes.StringProperty;
    Size: ComponentFramework.PropertyTypes.EnumProperty<"small" | "medium" | "large">;
    Label: ComponentFramework.PropertyTypes.StringProperty;
    Info: ComponentFramework.PropertyTypes.StringProperty;
    Hint: ComponentFramework.PropertyTypes.StringProperty;
    Required: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    ValidationMessage: ComponentFramework.PropertyTypes.StringProperty;
    ValidationState: ComponentFramework.PropertyTypes.EnumProperty<"none" | "error" | "warning" | "success">;
    Appearance: ComponentFramework.PropertyTypes.EnumProperty<"outline" | "underline" | "filled-darker" | "filled-lighter">;
    Type: ComponentFramework.PropertyTypes.EnumProperty<"text" | "email" | "password" | "search" | "tel" | "url" | "number" | "date" | "datetime-local" | "month" | "time" | "week">;
    Orientation: ComponentFramework.PropertyTypes.EnumProperty<"vertical" | "horizontal">;
    Options: ComponentFramework.PropertyTypes.DataSet;
}
export interface IOutputs {
    Value?: string;
    Checked?: boolean;
    SelectedKey?: string;
    SelectedText?: string;
    AutoWidth?: number;
    AutoHeight?: number;
}

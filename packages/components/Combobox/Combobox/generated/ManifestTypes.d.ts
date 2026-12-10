/*
*This is auto generated from the ControlManifest.Input.xml file
*/

// Define IInputs and IOutputs Type. They should match with ControlManifest.
export interface IInputs {
    Value: ComponentFramework.PropertyTypes.StringProperty;
    Freeform: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    InputEvent: ComponentFramework.PropertyTypes.StringProperty;
    DefaultSelectedKeys: ComponentFramework.PropertyTypes.StringProperty;
    Placeholder: ComponentFramework.PropertyTypes.StringProperty;
    Appearance: ComponentFramework.PropertyTypes.EnumProperty<"outline" | "filled-darker" | "filled-lighter" | "underline">;
    Size: ComponentFramework.PropertyTypes.EnumProperty<"small" | "medium" | "large">;
    Multiselect: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    Clearable: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    InlinePopup: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    Positioning: ComponentFramework.PropertyTypes.EnumProperty<"below" | "below-start" | "below-end" | "above" | "above-start" | "above-end" | "before" | "after">;
    Label: ComponentFramework.PropertyTypes.StringProperty;
    Hint: ComponentFramework.PropertyTypes.StringProperty;
    Required: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    ValidationState: ComponentFramework.PropertyTypes.EnumProperty<"none" | "error" | "warning" | "success">;
    ValidationMessage: ComponentFramework.PropertyTypes.StringProperty;
    Orientation: ComponentFramework.PropertyTypes.EnumProperty<"vertical" | "horizontal">;
    Options: ComponentFramework.PropertyTypes.DataSet;
}
export interface IOutputs {
    Value?: string;
    SelectedKey?: string;
    SelectedKeys?: string;
    SelectedText?: string;
    IsOpen?: boolean;
    EventName?: string;
    EventKey?: string;
    EventValue?: string;
    AutoWidth?: number;
    AutoHeight?: number;
}
